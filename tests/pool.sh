# Shared by tests/run.sh and tests/longterm.sh (A-108): runs tests side by side and prints them in test-number order.
# POSIX sh, sourced (". tests/pool.sh") from the repo root. The caller defines one(): one <n> runs test n, prints what
# belongs on stdout – the last line is the result line "PASS tNN name" / "FAIL tNN name – reason" – and returns 0 on PASS.
#
#   pool_jobs [n]          how many tests at once, into POOL_J (POOL_WHY says why): n (from -jN), else $JOBS, else
#                          min(CPU cores, free memory / 2 GB); always 1 … 6. One heavy test takes up to ~2 GB (A-091).
#   pool_list normal|longrun   test numbers, sorted: "// @longrun" in line 2 = longrun, every other test = normal
#   pool_run "<ids>" "<solo ids>" <jobs>
#                          runs every id; the longest first (last measured time in .build/test-times, else POOL_HEAVY),
#                          the solo ids alone after the others (t61 rebuilds the files every test reads); with 1 job
#                          every id in number order, one after another, as before A-108. Each test gets its own TMPDIR.
#                          Output: each test's lines in number order, whatever order the tests finish in; the result line
#                          ends with its run time " · <s> s"; then "<n> passed, <m> failed (<m>)" and the exit code.

# Expected seconds of the long tests (A-108 measurement, one after another) for the first run without .build/test-times.
POOL_HEAVY="93:134 48:60 4:57 72:56 69:55 92:52 87:52 49:300 99:210 100:100"
POOL_TIMES=.build/test-times

pool_id() { printf 't%02d' "$1"; }

pool_jobs() {
  j=${1:-${JOBS:-}}; POOL_WHY="set"
  if [ -z "$j" ]; then
    c=$(getconf _NPROCESSORS_ONLN 2>/dev/null || nproc 2>/dev/null || echo 1)
    m=$(awk '/^MemAvailable:/{print int($2/2097152)}' /proc/meminfo 2>/dev/null)
    # macOS has no /proc/meminfo: count half of the memory as free
    [ -n "$m" ] || m=$(sysctl -n hw.memsize 2>/dev/null | awk '{print int($1/4294967296)}')
    [ -n "$m" ] || m=1
    j=$c; [ "$m" -lt "$j" ] && j=$m
    POOL_WHY="auto: $c cores, $((m*2)) GB free"
  fi
  case $j in ''|*[!0-9]*) j=1 ;; esac
  [ "$j" -lt 1 ] && j=1
  [ "$j" -gt 6 ] && j=6
  POOL_J=$j
}

pool_list() {
  for f in tests/t*.js; do
    n=${f#tests/t}; n=${n%.js}
    case $n in ''|*[!0-9]*) continue ;; esac
    if sed -n '2p' "$f" | grep -q '^// @longrun'; then k=longrun; else k=normal; fi
    [ "$k" = "$1" ] && echo "$n"
  done | sort -n
}

# launch order: longest expected time first, unknown tests after them in number order
pool_order() {
  for n in $1; do
    s=$(awk -v n="$n" '$1==n{print $2; exit}' "$POOL_TIMES" 2>/dev/null)
    [ -n "$s" ] || s=$(echo "$POOL_HEAVY" | tr ' ' '\n' | awk -F: -v n="$n" '$1==n{print $2; exit}')
    echo "${s:-0} $n"
  done | sort -k1,1nr -k2,2n | awk '{print $2}'
}

# one test in a subshell: own TMPDIR, time on the result line, status written last (the printer waits for it)
pool_one() (
  d="$W/tmp.$1"; mkdir -p "$d"; export TMPDIR="$d"
  s0=$(date +%s)
  one "$1" > "$W/$1.o"; rc=$?
  s=$(( $(date +%s) - s0 ))
  sed '$s/$/ · '"$s"' s/' "$W/$1.o" > "$W/$1.out"
  echo "$1 $s" > "$W/$1.time"
  rm -rf "$d"
  if [ $rc -eq 0 ]; then echo PASS > "$W/$1.t"; else echo FAIL > "$W/$1.t"; fi
  mv "$W/$1.t" "$W/$1.st"
)

pool_run() {
  ids=$1; solo=$2; jobs=$3
  W=$(mktemp -d "${TMPDIR:-/tmp}/kz-pool.XXXXXX") || exit 2
  trap 'rm -rf "$W"' EXIT
  trap 'rm -rf "$W"; exit 130' INT TERM
  t0=$(date +%s)
  if [ "$jobs" -le 1 ]; then ord=$ids; solo=""
  else par=""; for n in $ids; do case " $solo " in *" $n "*) ;; *) par="$par $n" ;; esac; done; ord=$(pool_order "$par"); fi
  (
    mkfifo "$W/q" && exec 3<>"$W/q" && rm -f "$W/q"
    i=0; while [ $i -lt "$jobs" ]; do echo >&3; i=$((i+1)); done
    for n in $ord; do read -r _ <&3; ( pool_one "$n"; echo >&3 ) & done
    wait
    for n in $ids; do case " $solo " in *" $n "*) pool_one "$n" ;; esac; done
    : > "$W/done"
  ) &
  pass=0; fail=0
  for n in $ids; do
    while [ ! -f "$W/$n.st" ]; do
      if [ -f "$W/done" ] && [ ! -f "$W/$n.st" ]; then
        echo "FAIL $(pool_id "$n") – no result" > "$W/$n.out"; echo FAIL > "$W/$n.st"; break
      fi
      sleep 1
    done
    cat "$W/$n.out"
    if [ "$(cat "$W/$n.st")" = PASS ]; then pass=$((pass+1)); else fail=$((fail+1)); fi
  done
  wait
  if [ -d .build ]; then
    { cat "$W"/*.time 2>/dev/null; cat "$POOL_TIMES" 2>/dev/null; } | awk 'NF==2 && !s[$1]++' | sort -n > "$POOL_TIMES.new" && mv "$POOL_TIMES.new" "$POOL_TIMES"
  fi
  echo "time $(( $(date +%s) - t0 )) s · JOBS $jobs" >&2
  echo "$pass passed, $fail failed ($fail)"
  [ $fail -eq 0 ]
}
