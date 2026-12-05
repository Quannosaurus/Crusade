#!/bin/sh
# Long runs (A-030b): tests marked "// @longrun" in line 2, not part of tests/run.sh because of their duration.
# A-108: every @longrun test – t49 longterm (104 weeks × 5 profiles × 2 courses), t99 snapdiff-tool, t100 clickdiff-tool; A-114: t103 weekly-sets-proof.
# Arguments go to every test, e.g. "sh tests/longterm.sh Runner" or "sh tests/longterm.sh --weeks=52" (no spaces inside one).
# Tests run side by side with the rule of tests/run.sh: JOBS or "-jN", else min(CPU cores, free memory / 2 GB), 1 … 6.
# Output and exit code like tests/run.sh, in test-number order: each test's report lines, its line
# "PASS tNN name · <s> s", then "<n> passed, <m> failed (<m>)". No time limit per test here.
cd "$(dirname "$0")/.." || exit 2
J=""
case ${1:-} in
  -j) J=$2; shift 2 ;;
  -j*) J=${1#-j}; shift ;;
esac
. tests/pool.sh
# every test with "// @longrun" in line 2 (t49, t99, t100, t103), in number order ("--list" prints them and stops)
for t in $(pool_list longrun); do ids="${ids:-}${ids:+ }$t"; done
[ "${1:-}" = --list ] && { printf '%s\n' $ids; exit 0; }
ARGS="$*"
python3 tools/build.py >/dev/null || { echo "FAIL build – tools/build.py failed"; echo "0 passed, 1 failed (1)"; exit 1; }
# I-44: one fixed Chromium (pinned by the exact Playwright version), else the installed Chrome with a clear note
export NODE_OPTIONS="--require $(pwd)/tests/browser.js${NODE_OPTIONS:+ $NODE_OPTIONS}"
node -e "require('./tests/browser.js').report()"
pool_jobs "$J"; J=$POOL_J; echo "JOBS $J ($POOL_WHY)" >&2

one() {
  f="tests/t$1.js"; id=$(pool_id "$1")
  name=$(sed -n '1s/^\/\/ @name \([a-z0-9-]*\).*$/\1/p' "$f")
  # shellcheck disable=SC2086 – the arguments are split on purpose
  out=$(node "$f" $ARGS 2>&1); rc=$?
  printf '%s\n' "$out" | grep -vE '^=== AUFF'
  bad=$(printf '%s\n' "$out" | grep -E '(AUFF|ISSUES)[^(]*\([0-9]+\)' | grep -vE '\(0\)' | head -1)
  if [ $rc -ne 0 ] || [ -n "$bad" ]; then echo "FAIL $id $name – ${bad:-exit $rc}"; return 1; fi
  echo "PASS $id $name"
}

pool_run "$ids" "" "$J"
