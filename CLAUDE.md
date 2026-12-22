# CLAUDE.md – Crusade Training Book

For Claude Code sessions that carry out **orders (Aufträge)** from the control station (Leitstand) of the claude.ai
project "Gym - Kreuzzug". Talk to the user in **German**, in the Black Templars persona ("Bruder-Captain").
**Code, UI texts and commits are in English.**

## What this is
A personal training app (calisthenics, gym, running, mobility, kickboxing days) for the Captain and a partner profile.
**Purpose:** the app records the training and proposes the best next session for the current goal, with a focus on
request; Express (30 min) when time is short. Every idea is measured against this sentence.
- Live: https://quannosaurus.github.io/Crusade/ (GitHub Pages, branch `main`, repo root).
- Vanilla HTML/CSS/JS single-page PWA, no framework, no backend, no tracking. All data lives in `localStorage`
  (key `kz_app_v3`). Offline via `sw.js` (network first).

## Working rules
The lessons of the slimming rounds (`claude/lessons-learned.md` in the project). Every session follows them.
- **Rule or guide value.** Every number is a **rule** (must hold, has a source in `docs/` or a decision of the Captain) or a
  **guide value** (may deviate). Tests check rules only. A number without a source is a guide value or goes.
- **No repair rules.** Before a new rule: which fault appears without it, and can its cause be removed? A second repair
  of the same spot means: stop and question the design.
- **Tests check properties** (weekly sets inside the band), never frozen single values. Every stone has a mutation that
  turns it red; a mutation that stays green proves nothing and goes.
- **Few, clear rules.** What the user sets (Always include, additions, Never, focus, Express) stands above the app's rules.
- **No dead remains.** A removed rule takes its code, switch, text, test and tool line with it.
- **Every report carries the line "Einfacher möglich?"** – what the session noticed about the design.
- **Use first, then build.** New orders come from real training, not from simulations alone.

## Layout
| Path | Contents |
|---|---|
| `src/head.html` | HTML head, all CSS (theme variables per `body[data-theme]`), header/nav markup |
| `src/pics.js` | Pose pictograms (SVG), `picFor(name)` |
| `src/app/NN-name.js` | The app logic in 23 parts (map below). `tools/build.py` joins them in sorted order into one script; one function wrapper spans all parts (`00-storage.js` opens it, `63-boot.js` closes it) |
| `src/icons/`, `src/fonts/` | App icons, self-hosted fonts (OFL) |
| `tools/build.py` | Builds the PWA into the **repo root** and `.build/index.html` (single file for tests); byte-identical on macOS and Linux (`t61`) |
| `tools/snapdiff.js`, `clickdiff.js`, `savediff.js`, `impdiff.js` | Proofs against a base commit, see **Proofs** |
| `tools/encrypt_love.py` | Encrypts the love notes (run by the Captain only) |
| `tests/` | `tests/run.sh` (fast suite), `tests/longterm.sh` (long runs), `tests/README.md` lists every test |
| `docs/` | Concepts and the source list `[Qnn]` (`longterm-concept.md`, `personalisation-concept.md`, `training-audit.md`) |
| Repo root | **Generated** – never edit by hand, only via `tools/build.py` |

### Map of `src/app/`
| Part | Contents |
|---|---|
| `00-storage.js` | wrapper start, dates, `fresh`, `load`, `cleanImport` (`ciBasics`, `ciLogs`, `ciLog`, `ciStores`, `ciGyms`, `ciLists`), backup, restore |
| `10-catalogue.js` | building blocks `P`/`F`/`I`/`T`, equipment, Field kit, gym profiles, catalogue (`favCatalog`), Always include block |
| `20-sessions.js` | names, load estimate, `postBlocks`, `S()`/`S1()` – the session pipeline |
| `21-express.js` · `22-together.js` | Express · Train together |
| `23-replace.js` | the replacement search (`repCat`, `repPool`, `repTake`) and its callers: Never, gym, pain, additions |
| `24-design.js` | duration `estMin`, the budget build (`dayShare`, `budgetBuild`), `design`, taper, Skill Trial items |
| `25-plans.js` | the plans `S0`, Core Blitz |
| `30-progression.js` | targets from the entries, step ladder |
| `31-recommend.js` | history (`hist`), accent blocks, pause and comeback, the recommender (`recAll`, `recTrain`) |
| `32-volume.js` | patterns (`PATK`, `itPat`), band (`vBand`), `tiredCut`, `planDedup`, `swapOpts` |
| `33-week.js` | the week preview simulation (`weekPlan`) |
| `40-routines.js` | morning routine, cool-down |
| `50-item.js` · `51-goals.js` | the exercise row, `rounds` · goals |
| `52-views.js` | onboarding, Today, week strip, training, run plan, own workout, guide |
| `53-words.js` · `54-stats.js` · `55-more.js` | themes and UI words · ranks, honours, statistics · More, How it works, `render` |
| `60-log.js` · `61-import.js` | saving entries (`saveTrain`) · activity file import |
| `62-events.js` · `63-boot.js` | the click table `ACT` · timers, first render, test hook, wrapper end |

## Workflow per order
1. Read the order fully. If anything is unclear, ask **once** before building.
2. Change only `src/` (plus tests, tools, docs). Then `python3 tools/build.py`.
3. `sh tests/run.sh` must end with `(0)` failures. Setup once: `npm install && npx playwright install chromium`; the
   browser is pinned to **Playwright 1.65.1** (`tests/browser.js`), offline the tests fall back to an installed Chrome and
   say so in a `NOTE browser:` line. The tests run side by side (`JOBS` or `-jN`, at most 300 s per test). Orders that
   touch planning or restructure code also run `sh tests/longterm.sh` (t49, t99, t100, t103). Final reviews run both.
4. New behaviour gets a **new test** `tests/tNN.js` (the number the order assigns, else the next free one; retired numbers
   are never refilled). Line 1 `// @name <kebab-name>`, result line `=== AUFFÄLLIGKEITEN (n) ===`, a row in
   `tests/README.md` (`t19` enforces both). Tests run on a fixed test day through `tests/boot.js` / `tests/clock.js`
   (`t91` enforces it); a test never depends on the real calendar.
5. Look at UI changes in a mobile viewport (390×844) with a screenshot.
6. Commit with a clear English message and push to `main`. Pages deploys automatically.
7. Finish with a **report (Rapport)** in exactly this format:

```
RAPPORT <Auftrags-ID> – <Titel>
Status: erledigt | teilweise | blockiert
Commit: <hash> <message>
Geändert: <Dateien/Funktionen in Stichworten>
Tests: <Ergebnis, neue Tests>
Offen/Risiken: <oder "keine">
Vorschläge: <Folgeaufträge, oder "keine">
Einfacher möglich?: <was am Aufbau auffiel, oder "nein">
```

## Proofs
A change that should not alter behaviour proves it against the commit before the order (after `python3 tools/build.py`):
- `node tools/snapdiff.js <commit>` – what both builds plan: 3 profiles over 52 weeks, every unit in the plain situation and
  about 50 others (Never, pain, gym profiles, home, Field kit, additions, Tired, Hold, focus, Train together, goals), plus
  `recAll`/`recTrain`/`weekPlan`. Must end `0 differences, 0 runtime errors`; an order that changes a rule names its
  differences instead. A difference is never "fixed" by changing the tool.
- `node tools/clickdiff.js <commit>` – what every tap does (orders that touch the event handlers).
- `node tools/savediff.js <commit>` / `node tools/impdiff.js <commit>` – what `saveTrain` stores and what
  `parseBk`/`cleanImport` accept (orders that touch saving or import).
- `t99`/`t100` check the first two tools themselves.

## Hard rules
- **Strict CSP** (`default-src 'self'`): no `style="…"` attributes, no inline handlers, no external requests. Widths and
  bars via SVG or CSS classes.
- Escape all user text with `esc()`. Imports go through `cleanImport()` (whitelist and type check); extend it for every
  new state field.
- State lives in the global `D`. `save()` persists, `render()`/`keepRender()` redraw. Events go through `data-a` (one
  entry per action in the click table `ACT`, `t63`) and `data-tab`.
- **Data must survive:** data and backups from 04.12.2026 on never break. New fields get defaults; internal IDs and data
  keys never change, only display names.
- Theme texts come through `W(key)` / `TH()`. New UI words get a default in `UIW`/`UIX`. The Plain theme has no Warhammer
  wording.
- Gamification stays passive (no extra taps).
- No secrets, tokens or e-mail addresses in code or chat. `love.txt` is never touched; never write the love code or
  plaintext notes into the repo or chat.
- Switches that change the pipeline from outside (`WK.sim`, `FOC`, `RD2`, `holdSave`, `rendering`) are set and put back
  in `try`/`finally`.

## Naming
The app speaks its own language: no terms from other training programmes, brands or authors in display texts; generic
exercise names stay. No letter labels in display names. `t24` holds the banned list. One exercise has one name.

| Internal ID | Display name |
|---|---|
| `KA` | Muscle-up day (with the muscle-up skill) · Pull & push (without) |
| `KB` · `KC` | Volume day · Legs & full body |
| `HO` · `HK` | Home · upper body first / legs first · Home skills |
| `CH` · `SK` · `TE` · `DL` · `RS` | Skill Trial · Skill session · Test session · Deload · Recovery |
| `RE` `RH` `RI` · `KI` · `MO` | runs (easy, long/hard, intervals) · kickboxing · morning routine |
| `EX` · `OW` · `OA` | Express · Own workout · Other activity |
| `abs`, `ABS`, `TB` | Core Blitz (20 s work, 10 s rest) |
| `D.fav` | ★ Always include |

## Training rules
**Rule** = must hold (source). **Guide** = may deviate; no test treats it as a limit.

| Topic | Kind | Content | Source |
|---|---|---|---|
| Weekly sets | Rule | 8–14 sets per movement pattern and training week, 12–20 for the emphasis/goal pattern (`vBand`, `vHot`) | [Q2][Q4][Q51] |
| Budget per training week | Rule | today's share = (band upper limit − sets logged this training week) ÷ sessions of the pattern still to come (`dayShare`) | D-19, D-22 |
| Sets per exercise | Rule | 2 at least, 3 at most (`SETMAX`) | [Q71] |
| Outside the budget | Rule | Always include, emphasis anchor, goal anchor, skill/trial/test work, fixed load items, rehab, additions are never cut and count in the week | D-21, Captain |
| Duration | Guide | around 90 min (`DURMAX`) no further work comes in; nothing that is in is cut for the clock; under 45 min a focus day shows a hint | D-16, D-20 |
| Session frame | Rule | warm-up first, 5 min cool-down last | project principle |
| Legs | Rule | ≥ 2 leg sessions per training week (a session counts with ≥ 6 leg + hinge sets) | Schoenfeld 2016 (A-009) |
| Deload, comeback | Guide | 0.6 of the day's share (`DLQ`); in the deload week also 0.6 of the sets of the skill sessions SK/HK (`dlSkill`, A-120), forms and hold times stay | – |
| Sessions to come | Guide | estimated from the rhythm of the last 28 days; 3 a week without history, 2 with the run focus | – |
| Accent blocks | Rule | 6-week blocks base/strength/volume/skill change rep range and rests only | [Q53][Q3] |
| Tired, Hold | Rule | one set less per exercise (floor 2), load kept | Bell 2023, [Q57] |
| Pause rule | Rule | one step back after ≥ 14 days without the movement pattern, two after > 28 | [Q63][Q64] |
| Progression | Guide | weight step ≈ 5 %, three stalls → −10 % | – |
| Step ladder | Rule | after the variations: slow lowering, pause, less rest, load | [Q8] |
| Skill Trial | Guide | due from 13 days since the last one (`CHDUE`, deload and paused days not counted), for every focus, also the day before kickboxing (D-24); takes an upper-body slot, never the leg day | Captain (A-117: gaps 13–15) |
| Training load | Rule | effort × minutes (session RPE); measured watch minutes (`im`) before logged minutes before the estimate (`loadMin`) | [Q72], D-23 |
| Run week | Rule | ≤ 130 % of the 4-week mean; the run week is the training week | [Q18][Q44] |
| Easy run | Rule | 25 % of the 4-week mean, never under the start value, never longer than the long run | [Q44], Captain 05.12.2026 |
| Long run | Rule | ≤ 110 % of the longest run of the last 30 days (`longCap`), every long run, the goal day excepted; +10 % after a run rated easy; at least the easy run + 1 km up to that limit | [Q73], D-25 |
| Day before a dated run goal | Rule | recovery or a short easy run, no leg work, no hard run (`gEve`); the own choice stays open | Captain 22.12.2026 (I-105) |
| Hard runs | Rule | at most 1 of 3 runs of the last 14 days; never before kickboxing, after a hard other activity or in the beginner weeks | [Q44] |
| Recommender weights | Guide | weights per focus and emphasis, minimum gaps between sessions | – |
| Comeback | Guide | ≥ 10 days off after a rhythm: 2 light sessions, no tests for 7 days, no hard runs for 3 | – |
| Express | Rule | fixed 27–33 min | D-02 |
| Pain filter | Rule | acts on everything the app suggests, before the design: pain-free form, else replacement, else remove | A-027 |
| Never | Rule | holds for every stand-in | D-14 |

## Sessions
**Pipeline `S1()`** (each step relies on the ones before): `S0` → `postBlocks` → `rotApply` → `foApply` → `kitApply` or
`gymApply` → `neverApply` → `painApply` → `accApply` → `holdSk` → `planDedup` → `design` (budget build,
taper, Tired/Hold cut) → `planDedup` → `swapOpts` → additions → `gymThaw`.

- **Plans:** `S0(id,ctx)` builds the unit's pool; `postBlocks` adds skill rotation, emphasis block, Always include block,
  goal anchor, cool-down. Exercise types: `P` progression, `F` fixed, `I` iso hold, `T` test; options `"Name|req|w"`.
  The progress store is `<key>#<index>`, so every item with the same key carries the same names at every index (`t97`).
- **Budget build (`budgetBuild`, band units KA KB KC CH HO):** the unit's template is the pool and the order. Kept work
  stands (see "Outside the budget"). Every other unit starts at 0: floors of 2 sets in priority order (emphasis, main,
  leg, secondary, accessory) while each of its patterns has the share; then the Core Blitz (full, compact, none),
  emphasis extras, +1 set in turn up to 3, catalogue extras for a still open share (block "More from your week"),
  pattern-free work last. A leg unit of a week that still needs its leg session, or of the focus Legs, grows to 6 leg
  sets first and may draw from the week's rest (never over the band). `s.why` names the pattern with the most sets.
  Test switches `__kz.noBudget` (the pool before the build) and `__kz.noCut`. Proof: `t103`, `t106`, `t108`, `t42`.
- **No exercise and no function twice** in a session: `sesHas` guards every extra, `planDedup` cleans the plan (a test
  whose exercise is already a slot merges into it: set 1 is the trial, `it.tsv`). `swapOpts` lists the forms Swap may offer.
- **Emphasis** (`D.emph` lower/glutes/upper/core): block with a fixed anchor per session (`ANCH`, `it.anc`), anchor set by
  set with full rest. **Rotation:** 15 secondary exercises change their set every block (`ROT`). **Accent blocks:** `accApply`.
- **Skill Trial (`CH`):** tests for pull-ups, the goal and the active skills, plus a lower-body test with a leg emphasis;
  the same content on every day.
- **Tired / Hold:** the normal session is designed first, then `tiredCut`. Hold (`D.hold`) also holds targets, the run
  plan (× ⅔) and skill blocks.
- **Goal:** one active goal (`D.goal`); goal anchor block after the warm-up, taper in the 7 days before a date
  (`dzTaper`, about half the sets). Without a goal the plan keeps its properties (`t31`).

## What the user sets
- **Always include** (`D.fav`): every star in every strength session it fits, own sets, no cap, never cut.
- **Additions** (`day().add`): block "Your additions" after the design, may pass 90 min.
- **Never** (`D.never`): excluded forms; an item with nothing left gets a stand-in of the same muscle group.
- **Pain** (`D.pain`): filter over plan, warm-up, cool-down, Core Blitz, morning routine; some regions block units.
- **Field kit** (day switch): training away from gym and home with the chosen gear; items become equivalents of the same
  group, progress stays per variant.
- **Gym profiles** (`D.gyms`): missing equipment per studio; another form first, else the same group. Started exercises
  are frozen when the profile changes mid-session.
- **Focus choice** (gym): Recommended · Legs · Upper body · Full body (`day().fo`, `foApply`), today only.
- **Express:** fixed 30-min session built from the own plan's items (`exS`), outside design, Tired and additions.
- **Train together:** a code (`CTB…`) carries the session to the partner's phone, which fills in its own doses.
- **Own workout / Other activity / past day:** logged through their forms; Own workout feeds the same progress stores.
- **Skill forms** (`SKILLX`, picker group "Skills", A-120): every form of the skill blocks plus skills the plan does not hold. `it.sg` =
  own choice only (Own workout, Always include, additions) – `repCat` never picks one. Holds with a profile value carry `it.ik`: the free form
  writes into the plan's store `iso:<ik>`, assisted forms into their own (`skFree`, `owPv`). An entry raises a skill value, never lowers
  it, and never touches a value measured later (`newerVal`).
- **Exercise search:** one function for all lists (`exHit`, hint `exNone`); hyphens, spaces and case do not count.

**One replacement search** (`23-replace.js`): `repCat` (catalogue exercise of the same muscle group, available here,
pain-free, never on the Never list), `repPool` (Field kit pool), `repTake`. Callers: `neverApply`, `painApply`, `gymRep`,
`addPain`, `tgRep`, `planDedup`, the budget build's extras. `kitApply` has its own code (no catalogue step).

## Progression
- `target()`: weight steps, stall reset, pause rule per movement pattern (`patKey`, `patLast`), accent ranges; Field kit
  and gym-replacement days count as training of the pattern and never lower a stored value.
- Step ladder (`D.ex[key].lad` 1–5) after the last variation; "Next variation" and "I can do this already" (`harderVar`).
- One level `lvl()` 0–2 picks variations and blocks. Outside the band units `rounds()` picks the round count (level, cycle
  week, the training week's sets `wkSets`).
- Pause (`D.pause`) stops recommendations; comeback (`cbInfo`) keeps the first sessions light.

## Recommender and week
- `recAll(s)` → stops (kickboxing day, strength done, hard day behind), deload week plan, then weighted candidates
  (`raWeights`, `raCands`) and guards (`raGuards`: a missing leg session on the last 2 days of the training week, a due
  trial). `recTrain` maps it to gym/home. The training week counts from `D.start` (`blkStart`).
- `weekPlan()` simulates the next 7 days on a copy of `D` and never saves; the strip shows the kind of session only.
- Cycle: 6 training weeks, week 6 is the deload week with the Test session; "Easy week now" moves it.

## Running
`runPlan` / `runBase` in `52-views.js`: the easy run is a share of the 4-week mean of training weeks (`kmStat`), the long run follows the
longest run of the last 30 days (`longest30` → `longCap` → `longKm`); the long run is worked out first, the easy run is never longer.
Without the history the start values stand: the user's own (`D.rs` = km per week `w`, longest run `l`, or `n` = does not run yet; asked in the
onboarding and under More with the run focus or a run goal), else the fixed ones. From 2 weeks with runs on only the history counts.
The goal card says when the date is too close for the distance (`gLongBy`, `gShort`). Long-run mode with the run focus or a run goal. Hold × ⅔, the week after × 0.9. Pace hints
from real efforts (`effPace`). Run times are entered as min:s and stored as decimal minutes. `t107`, `t57`, `t64`, `t113`.

## Logging and import
- `saveTrain` (steps `stBegin` … `stFavAsk`) stores every set (`l.exs`), best set, sets per pattern (`l.vs`), leg flag
  (`lg`), test values (`tv`), records. Per-set weights (`ws`) only when they differ; bar lifts enter Bar + Added and
  store the total.
- Activity import (FIT/ZIP/GPX/TCX, own decoder, no request, no GPS point stored): preview first, nothing is stored
  before the user confirms; watch values are display only, except the measured minutes `im`, which the training load uses (D-23).

## Data, backup, storage
- Backup `bkJSON()` writes the full user state; `cleanImport()` whitelists every field, takes own keys only, real dates,
  capped numbers, up to 20,000 entries. Restore renders the new state in memory first; the replaced state stays one day
  for "Undo restore".
- A failed save shows a note on every page; a damaged stored state opens a page with save, repair, restore or start
  empty and never overwrites the damaged text (`t98`).
- History scans are cached per state and number of entries (`cycWk`, `hist`, `onDay`, `cbInfo`); the entry edit resets them.

## UI and themes
- Themes `templar`, `sanguine`, `sisters`, `slaanesh`, `nurgle`, `plain` (default for new installs); `love` is locked
  behind the love code (PBKDF2 + AES-GCM verifier in `src/love.enc.json`, key outside `D` and backups).
- **Love notes – the Captain's 3 steps (locally):** write `love.txt` (git-ignored), run `python3 tools/encrypt_love.py`,
  then build, test, commit `src/love.enc.json`.
- Today: recommendation card, week strip, goal card. Training: chip row (Gym/Home, Tired, Field kit, Express), blocks,
  Swap and the ⋯ menu. Getting started (`vGuide`) and "How it works" explain the rules in plain words; they follow every
  rule change.

## Tests
- Test hook `window.__kz` only outside the live site (`file:`, localhost, `*.test`), one key per line in `63-boot.js`;
  a key no test calls goes.
- Fixtures: `tests/fixtures/sim.js`, `longsim.js`, `peaks.js` (profiles and runs), `pattern-table.js` (doctrine table of
  the movement patterns).
- `tests/README.md` has the row of every test and the retired numbers.
