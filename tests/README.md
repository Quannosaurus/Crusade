# Tests

`sh tests/run.sh` runs the fast suite, `sh tests/longterm.sh` the long runs. Setup once: `npm install && npx playwright install chromium`.

## Output format

One line per test in test-number order, each ending with its run time, then a summary line. The exit code is non-zero as soon as one test fails.

```
PASS t03 weekly-plan · 9 s
FAIL t11 records-honours – 1 issue(s): Erste Ehrung fehlt · 4 s
13 passed, 1 failed (1)
```

A test passes when it exits with 0 and every result line (`=== AUFFÄLLIGKEITEN (n) ===` etc.) shows `(0)`.
Tests marked as **report** pass if they run without crashing; read their output manually (`node tests/t13.js`).

## Parallel run

`tests/run.sh` and `tests/longterm.sh` run tests side by side through `tests/pool.sh` (POSIX sh, no npm package):

- **How many at once:** `JOBS` from the environment or `-jN`; without it min(CPU cores, free memory / 2 GB), always 1 … 6. stderr names the number, the browser and the total time.
- **One after another:** `sh tests/run.sh -j1` or `JOBS=1`.
- **Order:** the longest tests start first (`.build/test-times`, else `POOL_HEAVY` in `tests/pool.sh`); the output is always in test-number order.
- **Files:** every test gets its own `TMPDIR`. Files written by fixed name have one owner each (`.build/t15e.html`, `.build/t20.html`, `.build/t21frame.html`, `.build/t29.html`, the screenshots). **t61** builds into the repo root and `.build/index.html`, so it runs alone after the others.
- **Time limit:** 300 s per test in `run.sh` (never raised; try `-j1`); `longterm.sh` has no limit.
- `--list` prints the test numbers a script would run (t67 reads it).

## Conventions

- Every JSDOM test boots through `tests/boot.js`: `TB.html()`, `TB.window(html,TD,{url,siv,ls})`, `TB.run(w,html)`, `TB.open(html,TD)`, `await TB.page(browser,TD,errs)` (Playwright 390×844), `TB.mutate(src,from,to)` for text mutations of the build.
- A test that reads the source text takes it from `tests/appsrc.js` (`files()`, `text()`), never from a fixed path.
- Every Playwright test calls `tests/netguard.js`: any request that leaves the machine fails the test.
- A test with a fixed test day runs on `tests/clock.js` (`k.today(TD)` and the window's `Date` together); no test depends on the real calendar (t91).
- Tests check properties (rules with a source), never frozen single values; every stone has a mutation that turns it red.
- Line 1 of every test file: `// @name <kebab-case-name>` (English, short, unique). `// @report` in line 2 marks a manual report, `// @longrun` a long run (t49, t99, t100, t103: only `longterm.sh`).
- Numbers are stable. A new test takes the number the control station assigned, else the next free one; retired gaps are never refilled.
- Every test is listed in the table below (t19).

## Tests

| Test | Name | File | Checks |
|---|---|---|---|
| t03 | weekly-plan | t3.js | Weekly plan, schedule, progression targets, coverage; a regular plan has ≥ 4 hard runs in 12 weeks |
| t04 | ui-flow | t4.js | UI flow (JSDOM): tabs, training, home screen |
| t06 | focus-sims | t6.js | Focus simulations (balanced, strength, run), deselected skills |
| t07 | front-lever | t7.js | Front lever progression, skill logging, stall hint |
| t08 | morning-cooldown | t8.js | Morning routine modules, cool-down |
| t09 | import-security | t9.js | Backup import security (`cleanImport`) |
| t11 | records-honours | t11.js | Records, honours, themes |
| t12 | welcome-restore | t12.js | Welcome and restore, one-tap set entry |
| t13 | persona-report | t13.js | 10 personas over 8 weeks: a recommendation every day, no session 3 days in a row, ≥ 5 doable exercises and no empty block per unit |
| t14 | entry-edit | t14.js | Edit entries, how-to, hold timer |
| t15 | love-lock | t15.js | Love theme lock: no code hash shipped, verifier unlock, minimum length, forged key, backup without key (Playwright, 390×844) |
| t16 | emphasis-favs | t16.js | Emphasis block and Always include in sessions (Playwright) |
| t18 | emphasis-matrix | t18.js | All emphases × gym/home, Always include page (Playwright, 390×844); an emphasis block stays out only when Always include took its sets |
| t19 | suite-naming | t19.js | Meta: every test has a name, is listed here, every gap is retired or reserved |
| t20 | love-crypto | t20.js | Encrypted daily love note: Python encrypt ↔ app decrypt, wrong code, daily pick, backup (Playwright, 390×844) |
| t21 | hardening | t21.js | Hardening: no external URLs, off-site links stripped, frame-buster, net guard self-check (Playwright) |
| t22 | leg-frequency-anchor | t22.js | Legs ≥ 2 sessions per week, a fixed anchor per session that progresses, Always include, old backups (3 profiles × 6 weeks) |
| t23 | duration-warmup | t23.js | Duration estimate ≤ 90 min, warm-up first and cool-down last, leg warm-up on leg days, warm-up sets outside volume and records |
| t24 | naming-doctrine | t24.js | Naming doctrine: banned programme/brand/author terms, glossary in CLAUDE.md, own names in every view |
| t25 | session-design | t25.js | Sessions built from the week's sets: frame and anchor in place, nothing more past about 90 min; a needed leg block stays out only when Always include fills the time |
| t26 | backup-watch | t26.js | Backup reminder rules, one-tap file, text round trip into fresh storage |
| t27 | week-preview | t27.js | Week preview: today equals the recommendation, kickboxing day-before rule, legs visible, forecast comes true, no state change (Playwright) |
| t28 | minimal-kit | t28.js | Field kit: 6 kits × 3 profiles cover every muscle group of the gym session with the chosen gear |
| t29 | love-finish | t29.js | Love finish sentence after a finished workout: one per day, only with the unlocked theme |
| t30 | goals-basic | t30.js | Goals basics: onboarding and More set a complete goal, skill goals switch the skill on, old backups without a goal |
| t31 | goals-plan | t31.js | Plan properties without a goal (4 profiles × 42 days with Never and pain: band per training week or covered, Always include, anchor, frame, nothing twice, Never, pain) and goals: skill contacts, goal anchor, run goals, taper, trend, hints |
| t32 | skill-trial | t32.js | Skill Trial content and slot: test items for goal and skills, lower-body test with lower/glutes, values into tv and profile, week preview shows it |
| t33 | load-extras | t33.js | Minutes on every log, weekly load with the 4-week average |
| t34 | run-steering | t34.js | Run steering: hard runs ≤ 1 of 3, a long run per week with run goal or focus, week ≤ 130 %, taper before a goal date |
| t35 | progression-volume | t35.js | Progression: weight steps ≈ 5 %, stall reset, next variation; rounds read the training week's sets; past-day entries feed no band |
| t36 | pause-injury | t36.js | Pause mode and comeback: no recommendation while paused, streaks bridged, light first sessions afterwards |
| t37 | daily-form | t37.js | Tired chip: one set less per exercise (floor 2), anchors keep theirs, loads stay, a due Skill Trial waits |
| t38 | add-exercise | t38.js | Additions: in ≤ 3 taps, own block before the cool-down, only the pain filter changes them, kept beyond 90 min |
| t39 | import-keys | t39.js | Variant choices (`D.vr`) survive file and text round trips; crafted keys refused |
| t40 | never-suggest-backlog | t40.js | Never suggest: excluded form gone everywhere, stand-in of the same muscle group |
| t41 | trial-rhythm | t41.js | Skill Trial rhythm: due from 14 days, on an upper-body slot, never Legs & full body, week preview shows it |
| t42 | volume-sets | t42.js | Weekly set band in 48-week simulations: anchor in every emphasis block, ≥ 2 sets per pattern exercise, ≥ 2 leg sessions; units of the budget and the reading of logs |
| t43 | import-hardening | t43.js | Import hardening: every lookup field refuses prototype names; a restore that cannot be rendered is rolled back |
| t44 | pain-matrix | t44.js | Pain filter everywhere before the design: 7 regions × 9 units × 3 profiles |
| t45 | pattern-table | t45.js | Fixed doctrine table of pattern and replacement group per key and variant; logs are read as logged |
| t46 | plan-logic | t46.js | Plan logic: plateau checks, Today follows the week preview, anchor right after the warm-up |
| t47 | trial-content | t47.js | Skill Trial blocks 2–4 by skills and level, the same content on every day, no trial the day after a hard other activity |
| t48 | ux-polish | t48.js | UX polish: goal card under More, focus and theme words |
| t49 | longterm | t49.js | Long run: 104 weeks × 5 profiles × 2 courses (progress, standstill), progression and plan stones (`sh tests/longterm.sh`) |
| t51 | longterm-tech | t51.js | Import cap of 20,000 entries with preview, cached history scans |
| t52 | ladder | t52.js | Step ladder after the last variation: rungs, one tap, start at the bottom of the range |
| t53 | next-goal | t53.js | Next goal suggestions and the reached-goal card |
| t55 | blocks | t55.js | Accent blocks of 6 training weeks: base, strength, volume, skill; deload and taper without accent |
| t56 | rotation | t56.js | Rotation of 15 secondary exercises per block, each with doctrine row and catalogue name |
| t57 | run-seasons | t57.js | Run plan: easy run 25 % of the 4-week mean, long run +10 % after an easy run up to 110 % of the longest run of 30 days, week ≤ 130 % |
| t58 | hold | t58.js | Hold mode: strength, running and skills with less work, same load |
| t59 | longterm-views | t59.js | Long-term views: period chips, monthly charts, year review |
| t60 | set-log | t60.js | Every set into the log (`l.exs`), last-sets line |
| t61 | build-repro | t61.js | Reproducible build: byte-identical output, sorted globs, service worker file list |
| t62 | planned-absence | t62.js | Pause steps only for a real break of the movement pattern |
| t63 | action-names | t63.js | Every data-a name has exactly one handler in the click table |
| t64 | run-transition | t64.js | Run distance after hold: × 0.9 for the week after |
| t65 | ui-polish | t65.js | Status tile hard run follows the week preview, stats period in `D.per` |
| t66 | content-round | t66.js | Handstand ladder past stage 3, run-goal plateau, content round |
| t67 | test-net | t67.js | One fixed Chromium for the tests, fallback only without the pinned build |
| t68 | band-design | t68.js | No exercise or function twice: every extra asks `sesHas`; hinge sums of the goal and glute profiles reported over 48 weeks (t103 proves the band) |
| t69 | plan-duplicates | t69.js | No exercise, function or form twice in a session out of the base plan (`planDedup`) |
| t70 | rest-points | t70.js | Lower-body trial series per weight store, merged test slots |
| t71 | visible-names | t71.js | Visible names: no letter labels, picker order, own names in every view |
| t72 | train-together | t72.js | Train together: code round trip, the partner's phone fills its own doses and filters |
| t73 | muscle-function | t73.js | Muscle function: knee flexion counts for hinge, adductors their own group |
| t74 | own-workout | t74.js | Own workout: capture, log entry with vs and lg, counts like a planned session |
| t75 | trial-variant-series | t75.js | Lower-body trial: one series per variant |
| t76 | gym-catalogue | t76.js | Gym forms of the catalogue: once in the picker, pattern, logging |
| t77 | own-workout-templates | t77.js | Own workout templates: save, reuse, replace |
| t78 | harder-form | t78.js | Harder form: muscle-up drill ladder, "I can do this already" |
| t79 | bar-weight | t79.js | Bar lifts: Bar kg + Added kg store the total |
| t80 | numbers-explained | t80.js | Numbers explained: tempo spelled out, terms explained |
| t81 | getting-started | t81.js | Getting started: Plain for new installs, guide sections, onboarding end |
| t82 | pace-reference | t82.js | Pace reference from real efforts only |
| t83 | bar-alone | t83.js | Bar alone: bar, added or both give the right total |
| t84 | text-and-theme-fixes | t84.js | Text and theme fixes: "N × M" explained, theme fallback |
| t85 | run-time-min-sec | t85.js | Run time in minutes and seconds, stored as decimal minutes |
| t86 | fit-decoder | t86.js | Own FIT decoder and ZIP reader on synthetic files |
| t87 | activity-import | t87.js | Activity import in the browser: preview first, duplicates refused, values display only (Playwright) |
| t88 | express-session | t88.js | Express: 27–33 min, warm-up first, 5 min cool-down last, nothing twice, 2–3 sets, in every situation |
| t89 | activity-import-kickboxing | t89.js | Combat-sport recording attaches to the day's kickboxing session |
| t90 | catalogue-gap-closure | t90.js | Catalogue forms: once per picker group, plan keys unchanged, own how-to |
| t91 | test-clock-guard | t91.js | Test clock guard: no test depends on the real calendar |
| t92 | gym-profiles | t92.js | Gym profiles: plan unchanged without missing gear, replacements of the same group, tests without gear left out |
| t93 | focus-choice | t93.js | Focus choice at the gym: Recommended unchanged, Legs and Upper body patterns, a due Skill Trial on the Upper day, warnings as hints |
| t94 | catalogue-3 | t94.js | Catalogue 3: forms once per group, older names keep their item |
| t95 | per-set-weight | t95.js | Weight per set only through "kg per set" |
| t97 | key-lists | t97.js | One key, one list of names in the progress store |
| t98 | storage-robust | t98.js | Storage full or damaged: note on every page, damaged text never overwritten |
| t99 | snapdiff-tool | t99.js | Long run: `tools/snapdiff.js` measures what it claims (`sh tests/longterm.sh`) |
| t100 | clickdiff-tool | t100.js | Long run: `tools/clickdiff.js` measures what it claims (`sh tests/longterm.sh`) |
| t101 | week-preview-no-minutes | t101.js | Week preview names the kind of session only, no minutes |
| t102 | never-preview-header | t102.js | Never list holds for every stand-in; preview and header |
| t103 | weekly-sets-proof | t103.js | Long run: proof of the budget build, 48 weeks × 5 profiles – band per training week or covered, ≥ 2 leg sessions, Always include (`sh tests/longterm.sh`) |
| t104 | trial-gap-pause-steps | t104.js | Skill Trial gaps 14–16 days (also with the focus choice Upper body); pause steps after ≥ 14 and > 28 days |
| t106 | budget-build | t106.js | Budget build at plan time: frame, Always include with own sets, ≥ 2 sets per exercise, budget work ≤ today's share |
| t107 | run-budget | t107.js | Run plan from the own history: week ≤ 130 %, long run ≤ 110 % of the longest run of 30 days, easy run 25 %, at most 1 of 3 hard |
| t108 | week-budget | t108.js | Budget per training week: last week leaves the rest untouched, this week's sets lower it, the first day has the whole band |
| t110 | own-workout-focus | t110.js | Own workout: + Set, − Set, kg per set and Remove keep the active exercise and the scroll position; a tap on a card makes it active |
| t111 | load-minutes-trial-due | t111.js | Load with measured watch minutes (effort × minutes, week, month, backup); Skill Trial due from one constant for every focus, gaps follow it |
| t112 | skill-forms | t112.js | Skill forms in the Own workout (every form of the skill blocks, 22 new ones with pattern, group, gear, pain, note; never by themselves in a plan), holds in seconds through saving, edit, template, Chronicle and backup, skill values never lowered or raised by an assisted form, one search for every list, skill sessions with fewer sets in the deload week, Skill Trial also before kickboxing |
| t113 | run-start-long-run | t113.js | Running start (km per week, longest run, "I don't run yet") only until 2 weeks with runs are logged; long run ≤ 110 % of the longest run of the last 30 days and never shorter than the easy run (3 new runners × 12 weeks × 3 ratings); the day before a run goal without leg work or hard run; sentence on the goal card when the time is short; old backups |

## Retired numbers

These numbers are not used and must not be reused.

| Number | Note |
|---|---|
| t01 | Retired before the repo was created; purpose not recorded |
| t02 | Retired before the repo was created; purpose not recorded |
| t05 | Data migration, retired with the paths for states and backups from before 04.12.2026; `cleanImport` is the import boundary |
| t10 | Retired before the repo was created; purpose not recorded |
| t17 | Dropped before the repo was created; purpose not recorded |
| t50 | Pause rule by rhythm, retired with that rule; the fixed 14/28-day rule is in t104 |
| t54 | Second level axis, retired; `lvl()` 0–2 stays |
| t96 | Duration limits, retired with the budget build (t106, t103) |
| t105 | Floors over the limit, retired with the cut |
| t109 | Reserved for A-117 (Skill Trial, run), which needed no new test; never used |

## Reserved numbers

Assigned by the control station to planned orders. A reserved number may stay a gap until its test exists; the row goes when the test is added (checked by t19).

| Number | Order |
|---|---|
