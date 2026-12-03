#!/bin/sh
# Runs the whole test suite against the single-file build.
# Needs: node, npm install (playwright, jsdom), npx playwright install chromium
#
# Output: one line per test in test-number order, then a summary line.
#   PASS tNN name · <s> s
#   FAIL tNN name – reason · <s> s
#   <n> passed, <m> failed (<m>)
# Exit code is non-zero as soon as one test fails.
#
# A-108: tests run side by side. JOBS from the environment or "-jN" sets how many at once; without it
# min(CPU cores, free memory / 2 GB), always 1 … 6. "sh tests/run.sh -j1" (or JOBS=1) runs one after another as before.
# "--list" prints the test numbers it would run. The run time at the end of each line; stderr names the browser, the JOBS number and the total time (tests/pool.sh).
#
# A test file declares its name in line 1 ("// @name <kebab-name>").
# "// @report" marks a manual report: it passes if it runs without crashing.
# "// @longrun" (line 2) marks a long run: skipped here, run by tests/longterm.sh.
# A test passes when it exits 0 and every result line ("... (n)") shows (0).
# Each test may run 300 s; a test that only runs longer under load fails as "timeout 300 s" (try -j1), it is never raised.
cd "$(dirname "$0")/.." || exit 2
J=""; LIST=""
while [ $# -gt 0 ]; do
  case $1 in
    -j) J=$2; shift 2 ;;
    -j*) J=${1#-j}; shift ;;
    --list) LIST=1; shift ;;
    *) echo "usage: sh tests/run.sh [-jN] [--list]" >&2; exit 2 ;;
  esac
done
. tests/pool.sh
# every test without "// @longrun" in line 2, in number order ("--list" prints them and stops)
for t in $(pool_list normal); do ids="${ids:-}${ids:+ }$t"; done
[ -n "$LIST" ] && { printf '%s\n' $ids; exit 0; }
python3 tools/build.py >/dev/null || { echo "FAIL build – tools/build.py failed"; echo "0 passed, 1 failed (1)"; exit 1; }
# I-44: one fixed Chromium (pinned by the exact Playwright version), else the installed Chrome with a clear note
export NODE_OPTIONS="--require $(pwd)/tests/browser.js${NODE_OPTIONS:+ $NODE_OPTIONS}"
node -e "require('./tests/browser.js').report()"
pool_jobs "$J"; J=$POOL_J; echo "JOBS $J ($POOL_WHY)" >&2

one() {
  f="tests/t$1.js"; id=$(pool_id "$1")
  name=$(sed -n '1s/^\/\/ @name \([a-z0-9-]*\).*$/\1/p' "$f"); [ -n "$name" ] || name="(unnamed)"
  out=$(timeout 300 node "$f" 2>&1); rc=$?
  reason=""
  if [ $rc -eq 124 ]; then
    reason="exit 124: timeout 300 s"
  elif [ $rc -ne 0 ]; then
    reason="exit $rc: $(printf '%s\n' "$out" | grep -v '^\s*$' | grep -E 'Error|error' | head -1 | cut -c1-120)"
  elif grep -q '^// @report' "$f"; then
    [ -n "$out" ] || reason="no output"
  else
    res=$(printf '%s\n' "$out" | grep -E '(AUFF|FOKUS|ISSUES)[^(]*\([0-9]+\)')
    if [ -z "$res" ]; then
      reason="no result line"
    else
      bad=$(printf '%s\n' "$res" | grep -vE '\(0\)' | head -1)
      if [ -n "$bad" ]; then
        n=$(printf '%s' "$bad" | sed 's/^[^(]*(\([0-9]*\)).*$/\1/')
        first=$(printf '%s\n' "$out" | grep -E '^ - ' | head -1 | sed 's/^ - //' | cut -c1-120)
        reason="$n issue(s)${first:+: $first}"
      fi
    fi
  fi
  if [ -z "$reason" ]; then echo "PASS $id $name"; else echo "FAIL $id $name – $reason"; return 1; fi
}

# t61 rebuilds the build every test reads, so it runs alone, after the others
pool_run "$ids" "61" "$J"
