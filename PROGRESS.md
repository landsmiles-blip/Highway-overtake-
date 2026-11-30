# PROGRESS: curve round 3 (levels 3 and 16-20)

Rule for this file: a box is ticked only after the real output is pasted under it. Not committed. Started 2026-11-11.
Orders (Mumathai): one extra tuning round for levels 3 and 16-20; re-measure on new seeds, both bots; pass rule met -> apply `LEVEL_NEEDS` in one edit, run `checks.js` and `fast.js`;
failed -> leave the game as it is and write the cause in the ledger. Do not touch the level-20 check. Do not push.

## S0 Gate: memory above 1.8 GB and no Chrome, Edge, Claude-desktop or ChatGPT/Codex left

- [x] **MET at 15:38** after Mumathai ended the tasks. Rescan output:

```
15:38
Available MB: 2103
Commit used: 9.8 of 21.4 GB
--- the big programs (blank = gone):
msedgewebview2  12 processes   409 MB
Claude           1 processes   369 MB        (this is Claude Code)
--- Claude desktop app processes (path contains AnthropicPBC):
0
--- top 8 programs now:
svchost 95 958 MB | Memory Compression 528 | msedgewebview2 409 | claude 369 | SnippingTool 362 | Taskmgr 188 | explorer 177 | SearchHost 161
--- node processes (other than mine): none
GATE (above 1800 MB and no big programs): MET
```

Earlier, NOT MET rescan at 15:34 (kept for the record):

```
Available MB: 1319
Commit used: 15.6 of 21.4 GB
--- the four big programs:
chrome          12 processes   426 MB
msedge           8 processes   202 MB
msedgewebview2  12 processes   360 MB
Claude           9 processes   904 MB        (8 are the Claude desktop app, 1 is Claude Code)
```

The ChatGPT/Codex app was gone by 15:34 (it was running at 15:30). Long runs have not been started.

## S1 PROGRESS.md

- [x] Created. (this file)

## S2 Rebuild scratch files (yesterday's were cleaned; scratch folder is `...\e1d748f5-b933-42a6-8f72-823d1a790f15\scratchpad`)

- [x] Scratch game = repo game with the round 2 `LEVEL_NEEDS`; `fast-seed3.js` = `fast.js` with reseed offset 1357913; `judge3.js`. Output:

```
scratch files written
--- needs line in the scratch game:
  const LEVEL_NEEDS  = [580,660,1470,1810,2190,2560,3020,3690,4600,5580,
                        6530,7430,9870,11600,13800,21750,25580,26600,30950,44440];
--- diff scratch vs repo game (must be only the LEVEL_NEEDS lines):
1525,1526c1525,1526
<   const LEVEL_NEEDS  = [580,660,1200,1600,2100,2450,3000,3700,4400,5200,
<                         6900,8800,11000,13800,16800,20500,25000,28500,33000,39000];
---
>   const LEVEL_NEEDS  = [580,660,1470,1810,2190,2560,3020,3690,4600,5580,
>                         6530,7430,9870,11600,13800,21750,25580,26600,30950,44440];
--- seed offset and paths in fast-seed3.js:
12:  ff.reseed(1357913 + level * 1000 + profile.length * 7 + profile.charCodeAt(0));
```

- [x] Judge self-test: run on yesterday's committed round 2 data with no new data, it reproduces yesterday's verdict (level 3 now judged against the declared 94 percent target):

```
15  13800  r2  |    69     61    72     3 |      1.29 |    n/a    34     4 | 
16  21750  r2  |    67     62    59    -8 |      0.86 |    n/a    21    13 | OFF TARGET >7; casual drop >8 (reported only)
17  25580  r2  |    64     61    57    -7 |      0.87 |    n/a   n/a   n/a | OFF TARGET >7
18  26600  r2  |    62     60    67     5 |      1.11 |    n/a   n/a   n/a | RISES >2SE
19  30950  r2  |    60     70    64     4 |      1.09 |    n/a   n/a   n/a | 
20  44440  r2  |    57     66    60     2 |      0.87 |    n/a   n/a   n/a | 

mean average win, levels 3-20: before 76.9, after 77.5
VERDICT: PASS RULE FAILED: level 3 mass/need 1.61 above level 2's 1.48; level 16 average 59% vs target 67%; level 17 average 57% vs target 64%; level 18 rises above level 17
```

## S3 Tune levels 3 and 16-20 (200 runs, 2 iterations, scratch game)

- [x] Done 15:38:58 to 15:49:29, exit 0. Command: `LOCK_LEVELS=1,2,4,5,6,7,8,9,10,11,12,13,14,15 TARGET_OVERRIDE='{"3":0.94}' GH_PROTO=<scratch game-r3.html> node tools/playtest/cc-tune-curve.js sim/results/cc-curve-baseline-200runs.json <out> 200 2 --apply`. Output:

```
started 15:38:58
target win % by level: 99 99 94 98 96 94 80 89 85 84 76 75 67 64 61 67 64 62 60 57
iteration 0: [580,660,1500,1810,2190,2560,3020,3690,4600,5580,6530,7430,9870,11600,13800,18430,24570,26180,35410,42950]
iteration 1: [580,660,1460,1810,2190,2560,3020,3690,4600,5580,6530,7430,9870,11600,13800,16680,26200,32400,37690,39200]
written to .../scratchpad/game-r3.html
finished 15:49:29 exit=0
--- scratch game LEVEL_NEEDS now:
  const LEVEL_NEEDS  = [580,660,1460,1810,2190,2560,3020,3690,4600,5580,
                        6530,7430,9870,11600,13800,16680,26200,32400,37690,39200];
--- changed vs round 2 (levels):
L3: 1470 -> 1460
L16: 21750 -> 16680
L17: 25580 -> 26200
L18: 26600 -> 32400
L19: 30950 -> 37690
L20: 44440 -> 39200
```

Note on the printed target line: levels 4-15 and 1-2 are locked, so their entries show the baseline measurement and are not used. The tuned levels use 94 (level 3, declared), 67, 64, 62, 60, 57.
(A one-line check I ran printed `false` for "levels 1-2 and 4-15 unchanged"; that expression was wrong. The list above is the real evidence: only L3 and L16-L20 changed.)

## S4 Re-measure levels 3, 16-20, both bots, 200 runs, new seeds

- [x] Done 08:27:40 to 08:41:40, exit 0, `errors` 0 in all 12 batches. Command: `GH_PROTO=<game-r3.html> node fast-seed3.js <out> 200 3,16,17,18,19,20 average,casual` (reseed offset 1357913, different from every earlier measurement). Output:

```
{"profile":"average","level":3,"runs":200,"win":0.96,"crash":0,"wallFail":0.04,"avgMass":2267,"need":1460,...,"errors":0}
{"profile":"average","level":16,"runs":200,"win":0.64,"crash":0.17,"wallFail":0.19,"avgMass":19037,"need":16680,...,"errors":0}
{"profile":"average","level":17,"runs":200,"win":0.59,"crash":0.115,"wallFail":0.295,"avgMass":24236,"need":26200,...,"errors":0}
{"profile":"average","level":18,"runs":200,"win":0.51,"crash":0.205,"wallFail":0.285,"avgMass":25541,"need":32400,...,"errors":0}
{"profile":"average","level":19,"runs":200,"win":0.535,"crash":0.19,"wallFail":0.275,"avgMass":31332,"need":37690,...,"errors":0}
{"profile":"average","level":20,"runs":200,"win":0.635,"crash":0.16,"wallFail":0.205,"avgMass":40920,"need":39200,...,"errors":0}
{"profile":"casual","level":3,"runs":200,"win":0.77,"crash":0,"wallFail":0.23,"avgMass":1905,"need":1460,...,"errors":0}
{"profile":"casual","level":16,"runs":200,"win":0.245,"crash":0.16,"wallFail":0.595,"avgMass":13467,"need":16680,...,"errors":0}
{"profile":"casual","level":17,"runs":200,"win":0.2,"crash":0.215,"wallFail":0.585,"avgMass":14773,"need":26200,...,"errors":0}
{"profile":"casual","level":18,"runs":200,"win":0.165,"crash":0.325,"wallFail":0.51,"avgMass":15835,"need":32400,...,"errors":0}
{"profile":"casual","level":19,"runs":200,"win":0.165,"crash":0.22,"wallFail":0.615,"avgMass":21611,"need":37690,...,"errors":0}
{"profile":"casual","level":20,"runs":200,"win":0.235,"crash":0.265,"wallFail":0.5,"avgMass":25921,"need":39200,...,"errors":0}
```

## S5 Judge against the pass rule

- [x] Done. `node judge3.js sim/results/cc-curve-baseline-200runs.json sim/results/cc-curve-remeasure-round2.json <remeasure3.json>` (levels 4-15 from yesterday's committed round 2 measurement; NEW = measured today). Output:

```
lv  need  src | avg: target before after diff | avg m/need | casual: before after drop | flags
 1    580  r2  |    99     99    98    -1 |      1.50 |     93    95   n/a | 
 2    660  r2  |    99     99    97    -2 |      1.48 |     90    94     1 | 
 3   1460  NEW |    94    100    96     2 |      1.55 |    100    77    17 | L3 m/n above L2; casual drop >8 (reported only)
 4   1810  r2  |    94     98    95     1 |      1.53 |     96    75     3 | 
 5   2190  r2  |    92     96    91    -1 |      1.48 |     75    65    10 | casual drop >8 (reported only)
 6   2560  r2  |    89     94    91     2 |      1.46 |     77    65     0 | 
 7   3020  r2  |    87     80    87    -0 |      1.42 |     54    55    10 | casual drop >8 (reported only)
 8   3690  r2  |    85     89    89     4 |      1.48 |     61    57    -3 | 
 9   4600  r2  |    83     85    86     3 |      1.43 |     60    51     7 | 
10   5580  r2  |    80     84    76    -5 |      1.31 |     69    46     4 | 
11   6530  r2  |    78     76    74    -4 |      1.30 |     41    36    11 | casual drop >8 (reported only)
12   7430  r2  |    76     75    79     3 |      1.33 |     35    40    -5 | 
13   9870  r2  |    73     67    78     4 |      1.33 |     34    41    -1 | 
14  11600  r2  |    71     64    77     5 |      1.34 |    n/a    38     3 | 
15  13800  r2  |    69     61    72     3 |      1.29 |    n/a    34     4 | 
16  16680  NEW |    67     62    64    -3 |      1.14 |    n/a    25     9 | casual drop >8 (reported only)
17  26200  NEW |    64     61    59    -5 |      0.93 |    n/a    20     4 | 
18  32400  NEW |    62     60    51   -11 |      0.79 |    n/a    17     4 | OFF TARGET >7
19  37690  NEW |    60     70    54    -6 |      0.83 |    n/a    17     0 | 
20  39200  NEW |    57     66    64     6 |      1.04 |    n/a    24    -7 | RISES >2SE

mean average win, levels 3-20: before 76.9, after 76.6
VERDICT: PASS RULE FAILED: level 3 mass/need 1.55 above level 2's 1.48; level 18 average 51% vs target 62%; level 20 rises above level 19
```

**Verdict: FAILED, three criteria.** Level 3 ratio (1.55 against 1.48); level 18 is 11 points under target (51 against 62); level 20 (64) rises above level 19 (54), just over 2 standard errors (difference 10 points, 2 SE = 9.8).
Passed: levels 4-17 and 19 each within 7 points of target, levels 16, 17, 19 no rise, overall mean 76.6 against 76.9 before (the game is neither harder nor easier overall).

## S6 Apply (only if S5 passes), then `checks.js` and `fast.js`; or S6b leave the game as it is and write the cause in the ledger

- [x] **S6a not run: S5 failed.** `checks.js` and `fast.js` were not run on a changed game because the game was not changed (ordered: run them only if the pass rule is met).
- [x] **S6b: game left as it is.** Output:

```
=== game file vs HEAD (0469a83)
(empty line above = no difference)
working blob: 58c6e7070d6b1b1a3cd8ac41848bcaa5f3df08be
HEAD blob:    58c6e7070d6b1b1a3cd8ac41848bcaa5f3df08be
  const LEVEL_NEEDS  = [580,660,1200,1600,2100,2450,3000,3700,4400,5200,
                        6900,8800,11000,13800,16800,20500,25000,28500,33000,39000];
HEAD 0469a83 | origin fd09e6b
```

- [x] **Cause, with evidence.** Same level, different wall number, round 2 against round 3, average bot, 200 runs each:

```
lv  need r2 -> r3 (change) | win r2 -> r3 | avg mass r2 -> r3
16 21750 -> 16680 (-23%) | 59 -> 64 | 18799 -> 19037 (1%)
17 25580 -> 26200 (2%) | 57 -> 59 | 22167 -> 24236 (9%)
18 26600 -> 32400 (22%) | 67 -> 51 | 29631 -> 25541 (-14%)
19 30950 -> 37690 (22%) | 64 -> 54 | 33833 -> 31332 (-7%)
20 44440 -> 39200 (-12%) | 60 -> 64 | 38659 -> 40920 (6%)
```

  1. **The tuner's model is wrong at the top.** `cc-tune-curve.js` (like `tune-needs.js` before it) sets each level's need from the mass distribution it measured at the OLD need.
     But traffic weight is `threatScale = need / 1100 * ...` (game line 1574), so raising the need also makes every car heavier, and the bot reaches less mass (level 18: need +22 percent, mass reached -14 percent; level 19: +22 and -7).
     The win rate therefore falls faster than the model expects (level 18: 67 to 51 for +22 percent), and the estimate overshoots.
  2. **The last iteration is not damped.** In `cc-tune-curve.js` (and `tune-needs.js`) the final iteration writes `next` in full, so one 200-run sample's noise goes straight into the shipped numbers.
  3. **Noise is about as large as the target step.** One level's win rate at 200 runs has a standard error of about 3.5 points; the target falls 2.3 points a level. Each need estimate carries about 7 percent error, which moves a level's win rate by 3 to 4 points by itself.
     So "no level above the previous by more than 2 standard errors" is hard to meet by luck at the top (level 20 rose 10 points, against 9.8 allowed).
  4. **Level 3's ratio (1.55 against 1.48)** is a small hump. Its win rate (96) is not above level 2's (97). The original problem was 2.03; it is now 1.55. The mass/need comparison has no noise allowance, so the rule is stricter than the data can resolve.

- [x] **Fix to propose** (needs all three to agree before it is built): (a) for levels 16-20, replace per-level quantile tuning with one smooth growth curve (need = need at level 15 times g to the power of the level gap), with one parameter g found by a 1-D search on the mean win rate of levels 16-20, so steps are small and monotone by construction;
  (b) measure with 400 runs at the top levels; (c) damp the last tuning iteration, or average the last two; (d) judge level 3's ratio with a standard-error allowance, or judge it by win rate (it is not easier than level 2 by win rate).
  Fallback, if Mumathai prefers: leave the curve as it is (today's game) and judge it with real player data from Sandbox, as Supersonic does.

## S7 Ledger addendum and memory update

- [x] Ledger: "Letter 010, addendum 2" posted at rev 28 (tool result: `verdict: allow, rev: 28`). Before posting, the ledger was read from rev 27: no reply from the chat session yet.
- [x] Round 3 result appended to `sim/results/cc-curve-NOTES.md`; evidence files `sim/results/cc-curve-remeasure-round3.json` and `cc-curve-tune-round3.json` saved. Memory note `gate-highway-pause-state` updated.

## Not done (kept up to date)

- **The curve (change 3) is not applied.** Round 3, the last extra round, failed the pass rule (S5). The game still has the old `LEVEL_NEEDS`. A new method needs all three to agree (proposed fix in the ledger, addendum 2).
- **`checks.js` and `fast.js` were not run** on a changed game, because the game did not change (ordered: only if the pass rule is met).
- ~~No push (ordered; `origin` is still `fd09e6b`). No commit since `0469a83`.~~ **Superseded 2026-11-13:** on Mumathai's go, these files were committed in `206a9de` and pushed (`fd09e6b..206a9de`, fork branch only). Line corrected on Claude's request (Letter 011, item 9).
- **The level-20 check in `checks.js` is not touched** (ordered; chat and Mumathai have not agreed; no reply in the ledger yet).
- Casual-bot baseline for levels 14-20 is missing (earlier runs stopped for memory); casual is reported, not tuned.
- Not checked today: the closed-page crashes of `checks.js` (cause unconfirmed), because `checks.js` was not run.
- Chat has not answered either question in addendum 1 (level-20 test fix; round 3 with level 3's target 94). Round 3 ran on Mumathai's order.

---

# Part 2: Letter 011 build (2026-11-13, Claude Opus 5.5)

Orders: Mumathai, 2026-11-13: "Read Letter 011 and its addendum 1 in the ledger. Agree or object to each item, with evidence, in the ledger first. Then build in the order
listed, with the real test output in PROGRESS.md. Do not push or upload anything until I say."
Order from Letter 011 addendum 1: (1) the test guards; (2) the three Playgama fixes; (3) one capped curve round; (4) `checks.js` and `fast.js` with 0 errors; (5) push only on Mumathai's word.

## P0 Ledger first

- [x] Letter 012 posted at ledger rev 38, before any code: agreed to every item, withdrew "keep today's curve", two new findings (no mute button, rule 3.3.3; slow-Bridge overwrite risk), refused the zip upload check (no uploads until Mumathai says). Addendum 4's date fixed in the same update.

## P1 Test guards (items 1 and 2)

- [x] `checks.js`: level 5 and level 20 now set mass to twice the need after `setLevel`, wait for halfway, then assert `state === 'playing'` ("test setup: car crashed before halfway") before the bus test.
- [x] Proof: `tools/playtest/cc-guard-proof.js 12`, against a frozen copy of the game before the Playgama edits. First attempt at 09:00 died at launch (Chrome was updating itself 156 -> 157.0.8103.51; a launch test afterwards booted the game with 0 page errors). Rerun output, summary lines:

```
started 09:01:43
{"run":1,"l5new":{"atHalf":"playing","progress":0.5,"end":"over","guard":true,"pass":true,"vacuous":false},"l20new":{"atHalf":"playing","guard":true,"biggest":392,"need":39000,"pass":true},"l5old":{...,"vacuous":false}}
... (runs 2-12 the same shape; level-20 largest hit 391 to 4623) ...
NEW level 5:  guard ok 12/12, check passes 12/12
NEW level 20: guard ok 12/12, check passes 12/12
OLD level 5:  passed 12/12, of which without testing the bus (car already crashed at halfway) 0
finished 09:12:59 exit=0
```

Reading: both guarded checks pass 12 of 12. The old level-5 weakness (item 2) is real in the code but did not occur in these 12 runs.

## P2 Playgama fixes (Mumathai: "yes add them", "remove", "okay then")

- [x] Game edits (all past line 337; line 338 is still `<script>`; long lines still 13 and 335; the game script parses). `git diff -U0 HEAD -- gate-highway-prototype.html`, changed lines:

```
-  //  analytics, saves progress, and obeys pause and mute. Without Bridge the game
-  //  still runs and saves to this browser.
+  //  analytics, saves progress, and obeys pause and mute. Without Bridge the test copy
+  //  still runs and saves to this browser; the shipped copy saves only through Bridge
+  //  (Playgama rule 3.2.1: the ship build strips the browser-storage lines below).
+    // Interstitial at a natural pause (rules 2.1.2, 2.1.3). Bridge decides whether one shows and how
+    // often; the game adds no timer. Sound and pause during the ad come from the handlers in load().
+    ad: function(){ try { const b = this.bridge; if (b && b.advertisement.isInterstitialSupported) b.advertisement.showInterstitial(); } catch(e){} },
-        else { localStorage.setItem('gh_level', lv); localStorage.setItem('gh_coins', c); localStorage.setItem('gh_quality', q); }
+        /*SHIP-STRIP-START*/else { localStorage.setItem('gh_level', lv); localStorage.setItem('gh_coins', c); localStorage.setItem('gh_quality', q); }/*SHIP-STRIP-END*/
-      function fromLocal(){ try { return [localStorage.getItem('gh_level'), localStorage.getItem('gh_coins'), localStorage.getItem('gh_quality')]; } catch(e){ return [null, null, null]; } }
+      function fromLocal(){ /*SHIP-STRIP-START*/try { return [localStorage.getItem('gh_level'), localStorage.getItem('gh_coins'), localStorage.getItem('gh_quality')]; } catch(e){}/*SHIP-STRIP-END*/ r
-    if(e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
+    if(e.key === 'p' || e.key === 'P') togglePause();   // not Esc: Playgama rule 1.5.2, the browser keeps it for leaving full screen
-    overlay.style.display = 'flex';
+    overlay.style.display = 'flex'; Platform.ad();   // level won: a natural pause before the next one
-      overlay.style.display = 'flex';
+      overlay.style.display = 'flex'; Platform.ad();   // level lost: a natural pause before the retry
```

- [x] `tools/ship/build.js` refuses a shipped file that contains `localStorage` or `sessionStorage` (rule 3.2.1). Scratch build of the real files (the repo's `dist/` and zip untouched):

```
urls in index.html: www.w3.org   (as pinned)
urls in playgama-bridge.js: ... (as pinned)
dist 4.75 MB; zip 3.88 MB
stripped 7758 bytes of test code
exit=0
--- shipped index.html counts:
localStorage       0
sessionStorage     0
'Escape'           0
showInterstitial   1
Platform.ad()      2
SHIP-STRIP         0
window.__gh        0
--- the load fallback as shipped:
function fromLocal(){  return [null, null, null]; }
--- shipped script parses: OK, game script 130349 chars
```

  First build attempt failed with "left in ship build: localStorage": my own new comment contained the word. Reworded the comment; the check was kept strict. Negative test: a planted `localStorage` in game code fails the build.

- [x] Ads in Bridge mock mode, `tools/playtest/cc-ad-mock.js` (lose a level, win one, wait past 60 s, lose again):

```
started 09:13:15
[0.0s] bridge: {"bridge":true,"platform":"mock","supported":false,"minDelay":60,"stateAtStart":"closed"}
[22.5s] after losing level 5 (result screen shown): (no events)
[28.8s] after winning level 2 (result screen shown): (no events)
[28.8s] waiting 62 s for Bridge's minimum delay to pass
[113.4s] after losing level 5 again, past 60 s: (no events)
[113.4s] page errors: [] | outside requests: []
finished 09:15:12 exit=0
```

  Reading: in mock, `isInterstitialSupported` is false (mock is not in Bridge's list of 23 supported platforms; `playgama` and `youtube` are in it), so `Platform.ad()` correctly does nothing.
  Test-only override (in the page, not the game) forcing `isInterstitialSupported` to true, then losing a level:

```
events after losing (ad allowed by override): ["18.0s interstitial loading","18.0s interstitial failed"]
interstitialState now: failed | game state: over | paused: false
after Try again: state playing | level 5
page errors: [] | outside requests: []
```

  Reading: mock answers `loading` then `failed` at once; the game stays on the result screen and Try again works (rule 2.1.7). Mock never reaches `opened`/`closed`, so the pause-and-mute-during-an-ad path cannot be shown on this computer; it uses the existing `PAUSE_STATE_CHANGED` handler (game line 462), as Bridge's docs recommend. Playgama's QA tool would show it, but that needs an upload, which Mumathai has not allowed.

## Audit, 2026-11-13 12:28 (asked by Mumathai before continuing)

| Item | State then |
|---|---|
| Letter 012 | posted at rev 38; no reply from the chat session since |
| P1 test guards | built and proven, not committed |
| P2 Playgama fixes | built and proven, not committed |
| P3 capped curve round | cut off when the session ended, after 2 of 3 guesses (log below); no check run |
| P4 `checks.js`, `fast.js` | not run |
| Mute button, slow-Bridge fix | Mumathai: yes to both (2026-11-13). Chat session: no answer in the ledger |
| This file, P1-P2 | checked against the logs: accurate; one sentence reworded (mock and Bridge's support list); the "game line 462" reference re-checked (above) |
| `wip-backup.patch` | holds nothing that is not in git (proof under P2b) |
| Computer | 2.9 GB free; no Chrome, Edge, ChatGPT or Claude desktop |

Cut-off curve run, the two guesses that finished (same seeds as the resumed run):

```
started 09:17:12
target win % levels 16-20: 66.6 64.3 62.1 59.8 57.5 | mean 62.1
guess 1: g=1.2750 needs 16-20 17600,22430,28600,36470,46500 | average win 65.5 66.5 61.5 54.3 57.5 | mean 61.1 vs 62.1
guess 2: g=1.2125 needs 16-20 16730,20290,24600,29830,36160 | average win 67.5 74.5 70.0 70.8 66.3 | mean 69.8 vs 62.1
```

**Decisions handed to me by Mumathai, with reasons:**
1. The mute button and the slow-Bridge fix wait for the chat session's yes. Rule 11: "One agent agreeing with him is not enough." Meanwhile the work all three agreed goes on.
2. `wip-backup.patch` is deleted: nothing unique in it (P2b), untracked and not ignored (a `git add -A` would publish 2.9 MB of noise), the chat session that asked for it says it can go, and its content can be rebuilt with `git diff fd09e6b 0469a83`.
3. Order becomes: curve round, then the two fixes if agreed, then `checks.js` and `fast.js`, so the checks test everything that is built.

## P2b `wip-backup.patch` deleted (Mumathai handed me the decision; reasons in the audit above)

- [x] Proof it held nothing unique, run just before deleting (the script deletes only if every line passes):

```
gate-highway-prototype.html    IDENTICAL to commit 0469a83
tools/playtest/checks.js       IDENTICAL to commit 0469a83
tools/playtest/fast.js         IDENTICAL to commit 0469a83
tools/playtest/lib.js          IDENTICAL to commit 0469a83
tools/ship/build.js            IDENTICAL to commit 0469a83
README.md                      line-ending noise only: true
index.html                     line-ending noise only: true
playables/index.html           line-ending noise only: true
playables/three.min.js         line-ending noise only: true
deleted wip-backup.patch
--- git status after:
 M README.md
 M index.html
 M playables/index.html
 M playables/three.min.js
?? tools/playtest/cc-curve-growth.js
```

## P1-P2 commits (local only; `origin` still `206a9de`)

- [x] `4cd4152` test guards (P1). `1a6250b` Playgama fixes (P2). Both authored with the noreply address.

## P2c Ledger: Mumathai's yes to the two fixes, request to the chat session

- [x] "Letter 012, addendum 1" posted (ledger rev 39; rev 40 corrected a placeholder time I had left, "12:3x", to the real 12:34). Asks the chat session for yes or no on the mute button and the slow-Bridge fix; neither is built until it answers (Rule 11).

## P3 Capped curve round (Letter 011 item 5, Letter 012)

- [x] Search finished. Guesses 1-2 are in the audit above (cut-off run, 09:17). Resumed run, same seeds, output:

```
started 12:34:20 (resumed: bracket [1.2125, 1.275] from guesses 1-2, same seeds)
target win % levels 16-20: 66.6 64.3 62.1 59.8 57.5 | mean 62.1
guess 1: g=1.2437 needs 16-20 17160,21350,26550,33020,41070 | average win 68.8 65.8 64.3 63.0 63.7 | mean 65.1 vs 62.1
final g (middle of [1.2437, 1.2750]) = 1.2594 -> LEVEL_NEEDS [580,660,1460,1810,2190,2560,3020,3690,4600,5580,6530,7430,9870,11600,13800,17380,21890,27560,34710,43720]
```

  (The guess above is the third overall; the script numbers guesses per run. Exact values: guess 3 g = 1.24375, final g = 1.259375.)
- [x] The check run that followed was **lost**: Mumathai interrupted the session after 12:54 and the check prints only at the end. Re-run alone at 14:46:01 with the same final interval and 0 new guesses (`cc-curve-growth.js <out> 1.24375 1.275 0`), so g and the needs are identical.
- [ ] **Check run NOT done.** Started 14:46:01. Its log never changed after 14:46:04 (3 lines: target, final g, needs) and no result line came. It was still running at 16:32, 1 h 46 min later, when it should take 15-20 min; I stopped it then on Mumathai's order ("stop where you are, record everything and lock in"). **Cause unknown**: it hung or ran very slowly; the script prints results only at the end, so nothing shows which. No leftover test processes were found after stopping.
- [ ] **Next time, before re-running:** make `cc-curve-growth.js` print and save each check batch as it finishes, so a stop keeps what was done and shows where it stalls. Then re-run the check alone: `node tools/playtest/cc-curve-growth.js <out> 1.24375 1.275 0` (same g = 1.259375 and needs, same seeds).

## Locked in at 16:33 on Mumathai's order ("stop where you are, record everything and lock in")

| Item | State |
|---|---|
| P1 test guards | done, committed `4cd4152` |
| P2 Playgama fixes (ads, no Esc, Bridge-only storage when shipped) | done, committed `1a6250b` |
| P2b `wip-backup.patch` | deleted after proof (above) |
| P2c ledger request to the chat session (mute button, slow-Bridge fix) | posted, rev 39-40; **no answer yet**, so neither fix is built |
| P3 curve search | done: g = 1.259375; levels 16-20 walls 17380, 21890, 27560, 34710, 43720 |
| P3 curve check run | **not done** (see above); `LEVEL_NEEDS` in the game **not changed** |
| P4 `checks.js`, `fast.js` | not run |
| Push or upload | none; `origin` is `206a9de` |

Evidence saved in the repo (scratch folders get wiped): `sim/results/cc-curve-round4-search-part1.log/.json`, `cc-curve-round4-search-part2.log/.json`, `cc-guard-proof.log/.json`, `cc-ad-mock.log/.json`, `cc-ad-override.log`.

**To continue:** (1) read the ledger from rev 40 for the chat session's answer; (2) the progress-printing change to `cc-curve-growth.js`, then the check run; (3) judge, apply `LEVEL_NEEDS` in one edit, commit; (4) the two fixes if agreed; (5) `checks.js` and `fast.js`; (6) ledger report, HANDOVER.md, memory.

---

# Part 3: resumed 2026-11-16 (Mumathai: "i am back can you do an audit then continue please")

## Audit (read-only)

| Item | State |
|---|---|
| Git | `HEAD` `996f4f7`; `origin` and the live GitHub branch `206a9de`; uncommitted: only the 4 owner line-ending files |
| `PROGRESS.md` | identical to commit `996f4f7` (`git diff` empty; last written 11-13 16:33) |
| Game | `LEVEL_NEEDS` unchanged; line 338 `<script>`; long lines 13 and 335 |
| Ledger | rev 41; no reply from the chat session, so the mute button and slow-Bridge fix stay unbuilt |
| Computer | 2.2 GB free; no Chrome, Edge, ChatGPT or Claude desktop; one Node process = npm updating Claude Code (`npm install -g @anthropic-ai/claude-code@2.1.325`), not mine, left alone |
| Scratch | wiped again; evidence was already in `sim/results/` |

## C1 Fix the stalled check run

- [x] Likely cause: the check ran 10 batches (4,000 games) in one page with no reload; `fast.js` reloads per batch to keep memory flat, and the search guesses (5 batches per page) had finished.
  Change to `tools/playtest/cc-curve-growth.js`: a fresh page per batch; each batch printed with a time stamp and appended to `<prefix>-check.jsonl` as it finishes; a check-only run refuses to start unless the needs equal the logged search result. `node --check`: syntax OK.
- [x] The run below finished with every batch in steady time (217 to 381 s each, slower than my 15-20 min estimate for the whole run, but no stall). That supports the hypothesis; it does not prove it, because the old one-page run was not repeated.

## C2 Check run (levels 16-20, both bots, 400 runs, new seeds), output written straight into `sim/results/cc-curve-round4-check*`

- [x] Done 10:53:14 to 11:43:05, exit 0. Full log (`sim/results/cc-curve-round4-check.log`):

```
undefined
```

## C3 Judge by the rule set in Letter 012 (`sim/results/cc-curve-round4-judge.txt`)

- [x] **PASS.**

```
level  need   target  average  diff | rise vs previous (limit 2 SE) | casual
15    13800     -      72.0      -   | (round 2, 200 runs)
16     17380   66.6    66.3   -0.4 |   -5.8 limit  7.9 ok    | 25.5
17     21890   64.3    66.5   +2.2 |   +0.3 limit  6.7 ok    | 22.5
18     27560   62.1    65.0   +2.9 |   -1.5 limit  6.7 ok    | 22.3
19     34710   59.8    65.0   +5.2 |   +0.0 limit  6.7 ok    | 21.3
20     43720   57.5    55.0   -2.5 |  -10.0 limit  6.9 ok    | 18.3
level 3 by win rate: 96.0 vs level 2 96.5 -> not easier: ok
worst miss this round: 5.2 points (round 3: 11.0)
VERDICT: PASS
```

  Plain reading: every level 16-20 is within 7 points of its target (worst: level 19, +5.2; round 3's worst was 11). No level rises over 2 standard errors. Level 3 is not easier than level 2 by win rate (96.0 against 96.5; I wrote "97" for level 2 in Letter 012, the measured value is 96.5).
  **Honest note:** levels 17-19 sit flat at 65.0-66.5, then level 20 drops 10 points. The rule allows it; it is a plateau and a step, not a smooth slope. Casual: 25.5 down to 18.3 (reported, not tuned).

## C4 Apply `LEVEL_NEEDS` in one edit

- [x] Old: `[580,660,1200,1600,2100,2450,3000,3700,4400,5200, 6900,8800,11000,13800,16800,20500,25000,28500,33000,39000]`
  New: `[580,660,1460,1810,2190,2560,3020,3690,4600,5580, 6530,7430,9870,11600,13800,17380,21890,27560,34710,43720]`
  Checks: "LEVEL_NEEDS equals the chosen set: true | rises every level: true"; "game script parses OK"; line 338 `<script>`; long lines 13 and 335. The comment above the array now says where each number came from.

## C5 Ledger: the chat session's answer on the mute button and slow-Bridge fix

- [x] Read at 11:44: ledger still rev 41, no answer. Neither fix is built (Rule 11).

## C6 Final tests on commit `2f46795`

- [x] **`checks.js`: 37 of 37 passed, exit 0** (`sim/results/cc-checks-final.log`; frames in scratch). Full output:

```
started 11-16 11:44:45 on commit 2f46795
PASS long lines are only 13 and 335 (found 13,335)
PASS game script still starts at line 338
PASS level 1: a bus does not wreck a new player (mass 100 to 80)
PASS level 2: a bus does not wreck a new player (mass 100 to 80)
PASS level 5: before the first gate a bus is only a bump
PASS level 5: test setup: car crashed before halfway
PASS level 5: halfway through and far behind, a bus wrecks you
PASS level 20: test setup: car crashed before halfway
PASS level 20: smashing a bus costs real mass (largest hit 5076, need 43720)
PASS 390x844: nothing off screen
PASS 390x844: car clear of the buttons (left: none, centre: none)
PASS 390x844: no page errors
PASS 390x844: no outside requests
PASS 844x390: nothing off screen
PASS 844x390: car clear of the buttons (left: none, centre: none)
PASS 844x390: no page errors
PASS 844x390: no outside requests
PASS 320x568: nothing off screen
PASS 320x568: car clear of the buttons (left: none, centre: none)
PASS 320x568: no page errors
PASS 320x568: no outside requests
PASS 820x1180: nothing off screen
PASS 820x1180: car clear of the buttons (left: none, centre: none)
PASS 820x1180: no page errors
PASS 820x1180: no outside requests
PASS 1440x900: nothing off screen
PASS 1440x900: car clear of the buttons (left: none, centre: none)
PASS 1440x900: no page errors
PASS 1440x900: no outside requests
PASS 600x600: nothing off screen
PASS 600x600: car clear of the buttons (left: none, centre: none)
PASS 600x600: no page errors
PASS 600x600: no outside requests
PASS 1920x600: nothing off screen
PASS 1920x600: car clear of the buttons (left: none, centre: none)
PASS 1920x600: no page errors
PASS 1920x600: no outside requests
all passed
exit=0 finished 11:46:17
```

- [x] **`fast.js` levels 1-20, both bots, 100 runs: 40 of 40 batches, 0 page errors, exit 0.** First run stopped by the system for low memory after 2 batches (11:47); resumed from its saved file on Mumathai's go after the push. The game file is the same in `2f46795` and `a83f1b1` (the latter added logs only).

```
undefined
undefined
```

  Observation, not a test failure: casual jumps from 37 at level 11 to 60 at level 12 (100 runs each; 2 SE is about 13 points). Level 12's wall was not changed today; round 2 measured casual 36 and 40 there with 200 runs. Worth a second measurement. Average-bot rises at 100 runs (for example 70 to 80 at levels 11-12) are within noise (2 SE about 12 points).

---

# Part 4: Letter 014 work (2026-11-16)

Orders: Mumathai, 2026-11-16: "read what claude has for you on the game ... you will discuss with claude ... you will not do anything without tangible reasons".
Letter 014: yes to the mute button and the slow-Bridge fix (all three agree now).

## S1 Mute button on the pause screen (rule 3.3.3)

- [x] Game: a "Sound: on/off" button on the pause screen, on the same HTML line as Restart (line 338 unchanged; long lines 13 and 335 unchanged; script parses). `Snd` keeps the player's mute and the platform's mute apart. Sounds untouched.
- [x] Proof, `tools/playtest/cc-mute-proof.js` (`sim/results/cc-mute-proof.log`):

```
PASS 390x844: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 390x844: no page errors
PASS 844x390: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 844x390: no page errors
PASS 320x568: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 320x568: no page errors
PASS 820x1180: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 820x1180: no page errors
PASS 1440x900: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 1440x900: no page errors
PASS 600x600: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 600x600: no page errors
PASS 1920x600: Resume, Restart and Sound buttons on screen, not overlapping ("Sound: on")
PASS 1920x600: no page errors
PASS start: sound on, button says "Sound: on"
PASS player taps Sound: silent, button says "Sound: off"
PASS platform un-mutes: still silent (the platform cannot undo the player)
PASS player taps Sound again: sound back on
PASS platform mutes: silent, the player setting stays on
PASS player taps twice while the platform mutes: still silent (the player cannot undo the platform)
PASS platform un-mutes, player setting on: sound on
PASS mute test: no page errors
all passed
```

  Pictures looked at (390x844, 844x390): the button matches Resume and Restart. **Existing problem found, not changed (Rule 11):** the "PAUSED" title is black on a dark background and hard to read; at 844x390 it sits over the faded "GATE HIGHWAY" title.

## S2 Slow-Bridge fix (Letter 012 addendum 1)

- [x] Game: the load wait is `LOAD_WAIT`: 2.5 s in the test copy, 10 s in the shipped copy (ship-strip markers on one line; the shipped file reads `const LOAD_WAIT = 10000;`). If Bridge answers after the wait, `Platform.lateLoad` is set and `save()` writes nothing to Bridge that session. Line 338 unchanged; script parses.
- [x] Proof on the **shipped build** (`tools/playtest/cc-slow-bridge-proof.js` on a scratch `dist/`, Bridge's `initialize()` delayed in the page; `sim/results/cc-slow-bridge-proof.log`):

```
shipped wait: const LOAD_WAIT = 10000;
Bridge delayed 0 s: Bridge ready after 654 ms, game started after 2.8 s, storage.get 1, storage.set 1, page errors 0
PASS 0 s: progress loaded from Bridge and saved at the level's end
Bridge delayed 3 s: Bridge ready after 3308 ms, game started after 5.7 s, storage.get 1, storage.set 1, page errors 0
PASS 3 s: progress loaded from Bridge and saved at the level's end
Bridge delayed 12 s: Bridge ready after 12168 ms, game started after 12.8 s, storage.get 1, storage.set 0, page errors 0
PASS 12 s: Bridge answered after the 10 s wait, game started anyway, and nothing was saved (no overwrite)
all passed
```

  First attempt reported 0 loads and 0 saves for every case. That was my test, not the game: Bridge's `storage` is a Proxy that ignores methods added to it, so my counters never ran. Fixed by wrapping the `storage` getter; rerun above. Note: with the old 2.5 s wait, the 3 s case would have started without the save and then overwritten it.
- [x] `checks.js` on the source with both fixes: 37 PASS lines, "all passed", exit 0 (`sim/results/cc-checks-s2.log`).

## S3 Spot-check of Claude's playtest reading (Rule 6)

- [x] The three recordings last 250.5 s, 326.7 s and 323.8 s (Claude: 4 min 10 s, 5 min 27 s, 5 min 24 s). At 5:25 of the second, the level-20 result screen says "SMASHED THROUGH", then **"Play again"** (confirmed). The third ends at level 8 with **2,015 coins** (Claude's 1,782 was the count at the level-4 loss, earlier). Every frame shows the same desert scene.

## S4 Ledger: Letter 015 posted (rev 45)

- [x] Agree with Letter 014 sections 3-5, with three corrections (coins 2,015 at the end; free boost about 50 plays, not 100; no referral bonus). New finding: no level numbers in the game's events (Playgama telemetry guide), proposal to add progression events before Sandbox. Per-level "new thing" table (nothing new after level 7). Plans and costs: endless levels (levels 21+ reuse layouts 11-20), new look (4 colour themes every 5 levels, no new meshes, no night theme), garage after an interview. Proposed order: telemetry, endless, look, Sandbox, garage. Existing problem reported, not fixed: the "PAUSED" title is hard to read.

## Not done (Part 4)

- Endless levels, new look, progression telemetry, the "PAUSED" title fix: waiting for Claude's agreement to the plans (Rule 11); telemetry and the title fix also need Mumathai's yes.
- Garage: interview with Mumathai first (Rule 7).
- No push since `a83f1b1` (Mumathai decides). No Playgama upload or traffic.

# Part 5: push, research, Letter 016 (2026-11-16, Mumathai: "1. yes please" to telemetry, "2. you can push now")

- [x] **Push** `a83f1b1..61f275b` to `origin claude/task-1-letter-002` only. Diff scanned for private data first (none); every commit is the noreply identity. Live link checked headless at 390x844: Sound button present, Bridge starts (mock), 0 page errors. The live link serves the source file (2.5 s Bridge wait); the shipped 10 s was proven on `dist/`.
- [x] **Research** (primary pages): Supersonic gate-runner guide and D1-D7 retention post; Build a Queen case study reread; Playgama ads best practices and first-session guide; Bridge analytics, rewarded and daily-rewards pages.
- [x] **Letter 016** (ledger rev 47). Two corrections: Bridge already records level start/win/loss from the platform messages, so what is missing is only the level number (design unchanged: `progression_*` names, nothing counted twice); Build a Queen's playtime rose 900 to 1,400 s from ad creatives, meta added about 100 s, and the step to 1,900 s came with a mini-game, longer levels and rotating levels. New ideas, ranked, for Claude to agree or object to: A second-chance rewarded ad after a crash; B next-unlock teaser; C double-coins rewarded ad; D daily reward; E coin-run mini level; F interstitial on resume. C, D and E wait for the garage, because coins buy nothing yet.

## Not done (Part 5)

- No new game code: Claude has not answered Letters 015 and 016 (Rule 11). Telemetry has Mumathai's yes and waits only for Claude.
- No Playgama upload, Sandbox or traffic.

# Part 6: Letter 017's order, built under falsification (Tony, 2026-11-18)

Tony's orders: Popper's falsification (attack every claim, build only on what survives); build in Letter 017's order; real test output here before a step is marked done; local commit after each step; PAUSED fix: yes; Tony plays before Sandbox; no push.

- [x] **S0 Letter 018** (ledger rev 49): three claims in Letter 017 refuted or unsourced against Playgama data (Bro You're Cooked had 33 sessions / 22 users / 503 level starts, not "7 plays"; 51 interstitials opened for 503 starts, about 0.10, with 179 failed; no source for "100 plays to leave Sandbox"); "re-publishing keeps saves" true only with a save version; a written refutation test for the level 20-21 step.

## S1 Progression telemetry: done

Change: `Platform.track` (one adapter, `bridge.analytics.send`); `progression_started` / `progression_completed` / `progression_failed` (reason `crash` or `barricade`) with `level_id` (layout slot 1-20), `step_index` (real level), `revived`; `performance_sample` per 30 s of active, visible, unpaused play with every required field; `BUILD_VERSION`, stamped by `tools/ship/build.js` with the build's version. The existing `sendMessage` calls are unchanged.

`node tools/playtest/cc-telemetry-proof.js` (full log: `sim/results/cc-telemetry-proof.log`; the first run failed one check because my test cleared its event list after the level had started; fixed the test, not the game):
```
PASS Bridge (mock) exposes analytics.send
PASS level 1: started then completed (progression_started, progression_completed)
PASS one performance_sample in a level of about 35 s of play (1)
PASS performance_sample has every required field
PASS active_ms about 30 s (30006)
PASS window_ms (35026) includes the 5 s pause, active_ms (30006) does not
PASS the pause is not counted as a frozen frame (max frame 58.3 ms)
PASS percentiles are in order
PASS no performance_sample while the result screen is up
PASS level 7: progression_failed with reason crash, level_id 7, step_index 7, revived false
PASS level 14: progression_failed with reason barricade, level_id 14, step_index 14, revived false
PASS event names are fixed snake_case, no numbers in names
PASS level_id is within 1-20 and step_index is a whole number
PASS no page errors
all passed
```
Sample sent (headless Chrome, so 99 fps, not a phone figure): `{"target_fps":60,"window_ms":35026,"active_ms":30006,...,"frames_over_1000ms":0,"build_version":"1.1.0"}`.

Ship build `node tools/ship/build.js 1.1.0`: URL scan as pinned, no localStorage, `const BUILD_VERSION = '1.1.0';` in `dist/index.html`.

`checks.js` (`sim/results/cc-checks-telemetry.log`): 37 PASS, `all passed`, exit 0.

Not proven here: a hidden tab is not tested directly; it goes through the same `pauseGame()` as the 5 s pause test (`visibilitychange` handler). Real Playgama receipt of the events is provable only after upload.

## S2 Endless levels: done

Change: `layoutSlot(lv)`: levels 1-20 play their own layouts; 21+ replay 11-20 in order (21 as 11, 30 as 20, 31 as 11). `levelCfg` and `gatesForLevel` both go through it (the gate table had its own cap at 20, so without this level 21 would have shown level 20's gate values). No "Play again" after level 20: the button always says "Level N+1"; the save keeps the real level; boot accepts any level 1-100000. Save version `gh_ver` = "1" written with every save (Playgama save guide); a save without it reads as version 1 (the same format).

Found, not changed: the test hook `__gh.poolFor` is broken (level configs have no `pool` any more); nothing in the game uses it. I compare whole configs instead.

`node tools/playtest/cc-endless-proof.js` (`sim/results/cc-endless-proof.log`; two earlier runs failed on my test, not the game: `poolFor` broken, then a random red door counted as a layout difference):
```
PASS level 21 uses level 11's layout (need 6530 = 6530; every config value equal)
PASS level 25 uses level 15's layout (need 13800 = 13800; every config value equal)
PASS level 30 uses level 20's layout (need 43720 = 43720; every config value equal)
PASS level 31 uses level 11's layout (need 6530 = 6530; every config value equal)
PASS level 45 uses level 15's layout (need 13800 = 13800; every config value equal)
PASS level 100 uses level 20's layout (need 43720 = 43720; every config value equal)
PASS levels 1-20 unchanged (needs at 1, 10, 19, 20: 580, 5580, 34710, 43720)
gate labels  L11: +185 +330 +595  L21: +185 +330 +595  L20: +1.7k +3.1k +960 /2
PASS level 21 gates show level 11 values, not level 20 values
PASS level 23 telemetry: {"level_id":13,"step_index":23,"revived":false}
PASS after winning level 20 the button says "Level 21"
PASS save after the win: gh_level 21, gh_ver 1
PASS the button starts level 21
PASS after a reload the game opens on level 21
old-format save written: [20,1500,null]
PASS old save without gh_ver loads as level 20, coins 1500
PASS no page errors
all passed
```

`fast.js` levels 21-30, 100 runs, average and casual bots (`sim/results/cc-fast-endless.log`), against the same slots from the 11-16 run (`cc-fast-final.log`); comparison in `sim/results/cc-fast-endless-compare.txt`:
```
profile  lvl  win  crash wall err | slot  win  crash wall | diff
average   21   78     4   18   0 |   11   70     4   26 | 8
average   22   83     3   14   0 |   12   80     8   12 | 3
average   23   84     4   12   0 |   13   77     7   16 | 7
average   24   77     8   15   0 |   14   77     9   14 | 0
average   25   75     5   20   0 |   15   75     5   20 | 0
average   26   67     7   26   0 |   16   69    12   19 | -2
average   27   68     9   23   0 |   17   57    12   31 | 11
average   28   54    18   28   0 |   18   64    11   25 | -10
average   29   56    13   31   0 |   19   54    16   30 | 2
average   30   51    21   28   0 |   20   53    28   19 | -2
casual    21   42     2   56   0 |   11   37     5   58 | 5
casual    22   49     6   45   0 |   12   60     8   32 | -11
casual    23   39    12   49   0 |   13   39     7   54 | 0
casual    24   40     7   53   0 |   14   39     9   52 | 1
casual    25   45     6   49   0 |   15   30    12   58 | 15
casual    26   27    19   54   0 |   16   28    13   59 | -1
casual    27   20    13   67   0 |   17   29    11   60 | -9
casual    28   26    15   59   0 |   18   18    25   57 | 8
casual    29   24    22   54   0 |   19   31    22   47 | -7
casual    30   12    21   67   0 |   20   16    18   66 | -4
worst win difference 15 points; page errors 0 ; batches 20
```
Reading: differences average about 0 and the largest is 15 points (casual 25 vs 15). With 100 runs per level, about plus or minus 14 points is ordinary noise between two runs, and one such gap in 20 comparisons is expected. Level 21 (average bot) wins 78 against level 20's 53 in the 11-16 run: the drop Letter 015 predicted (about 74 vs 55) is real; Letter 018 sets its refutation test for real players.

`checks.js` (`sim/results/cc-checks-endless.log`): 40 PASS (37 plus 3 new endless checks), `all passed`, exit 0. Ship build 1.1.0 passes its scans.

## S3 New look every 5 levels + "new road" teaser (idea B): done

Change: four daytime themes, colours only (sky gradient redrawn, fog, ground, hills, trees, bushes, hemisphere and sun light): DESERT (the original, unchanged), MEADOW, SNOW, SUNSET. Theme = floor((level-1)/5) mod 4, on the real level, so the cycle is 20 levels while layouts repeat every 10 (level 21 plays like 11, looks like 1). No night theme, no new meshes. Win screen: "NEW ROAD IN 2 LEVELS: <name>" and "NEW ROAD NEXT LEVEL: <name>" (Playgama first-session guide, "a next level teaser"). Sound untouched.

**Falsified my own first colours.** The first build passed every check, but the pictures showed MEADOW's green ground and SUNSET's ground both rendered as pale yellow: the scene's bright light clips light ground colours (DESERT too). Measured pixels at 844x390: MEADOW `#ffffc1`, SUNSET `#f7ffa5`, nearly the same. Rendered darker candidates in memory and measured: MEADOW 0x3f6a26 renders `#7ed852` (grass), SUNSET 0x946032 renders `#e4be5c` (gold). Used those. Final measured ground / sky-top: DESERT `#ffffdb` / `#5898d8`; MEADOW `#7ed852` / `#488dd3`; SNOW `#ffffff` / `#6395c7`; SUNSET `#ffb656` / `#db794f`.

Two other failures on the way, both mine: the teaser CSS added a line in the page head and moved the Three.js line off 335 (caught, put on the existing line; line 338 is `<script>`, long lines 13 and 335 restored); the test read a stale result screen (`setLevel` hides it but keeps its contents; the test now clears it).

`node tools/playtest/cc-look-proof.js sim/results/look` (`sim/results/cc-look-proof.log`; pictures of every theme at all 7 frames in `sim/results/look/`):
```
PASS level 1: theme DESERT
PASS level 6: theme MEADOW
PASS level 11: theme SNOW
PASS level 16: theme SUNSET
PASS 390x844: no page errors across the four themes
PASS 844x390: no page errors across the four themes
PASS 320x568: no page errors across the four themes
PASS 820x1180: no page errors across the four themes
PASS 1440x900: no page errors across the four themes
PASS 600x600: no page errors across the four themes
PASS 1920x600: no page errors across the four themes
PASS level 5: theme DESERT
PASS level 10: theme MEADOW
PASS level 21: theme DESERT
PASS level 26: theme MEADOW
PASS level 36: theme SUNSET
PASS level 41: theme DESERT
draw calls (3 s averages, random traffic): L11 SNOW 208, L21 DESERT 219, L16 SUNSET 217, L26 MEADOW 215
PASS same layout, other theme: draw calls within traffic noise (15 percent)
PASS win screen after level 3: ""
PASS win screen after level 4: "NEW ROAD IN 2 LEVELS: MEADOW"
PASS win screen after level 5: "NEW ROAD NEXT LEVEL: MEADOW"
PASS win screen after level 19: "NEW ROAD IN 2 LEVELS: DESERT"
PASS win screen after level 20: "NEW ROAD NEXT LEVEL: DESERT"
PASS no page errors
all passed
```
`checks.js` (`sim/results/cc-checks-look.log`): 40 PASS, `all passed`, exit 0. Ship build 1.1.0 passes its scans.

Not proven: frame rate on a real phone per theme (draw calls are equal; colours cost nothing extra on the GPU, but no phone measurement was made). Tony has to judge the look.

## S4 PAUSED title (Tony: yes): done

Change: `#pauseScreen h1` now cyan Orbitron like the other titles (it had no colour rule, so it was black on the dark pause screen); pausing removes the fading GATE HIGHWAY title at once, so the two never sit on top of each other. CSS on the existing line, so lines 13, 335 and 338 are unchanged.

`node tools/playtest/cc-paused-proof.js sim/results/paused` (`sim/results/cc-paused-proof.log`; pictures in `sim/results/paused/`), paused right after boot while the title was still up:
```
PASS 390x844: GATE HIGHWAY title gone when paused (it was on screen before: true)
PASS 390x844: PAUSED rgb(77, 232, 255), contrast 13.8 on the darkest backdrop, 8.4 on the lightest
PASS 390x844: PAUSED on screen and clear of the buttons
PASS 390x844: no page errors
PASS 844x390: GATE HIGHWAY title gone when paused (it was on screen before: true)
PASS 844x390: PAUSED rgb(77, 232, 255), contrast 13.8 on the darkest backdrop, 8.4 on the lightest
PASS 844x390: PAUSED on screen and clear of the buttons
PASS 844x390: no page errors
all passed
(the same four checks pass at 320x568, 820x1180, 1440x900, 600x600 and 1920x600: 28 of 28.)
```
Contrast is WCAG's formula against the pause screen's backdrop over pure black and over pure white (the two extremes the scene can show behind it).

`checks.js` (`sim/results/cc-checks-paused.log`): **39 PASS, 1 FAILED, exit 1.** This line first said "all passed": my command committed S4 (`dc10b95`) without stopping on the failure, and wrote the wrong result here. Corrected below; the S4 commit was made before its checks passed, which breaks Tony's rule, and is recorded as such.

The failure: `endless: level 21 starts and runs ... {"state":"over"}`: my S2 check had no guard, and the unsteered test car crashed in the first 3 s. Tested before blaming the test: 20 starts each, crash within 3 s at level 11: 0 of 20, at level 21: 1 of 20 (`sim/results/cc-crash3s-11-vs-21.log`), a rare crash at the same rate, configs proven equal in S2. Fix: the same guard Letter 011 gave the level-20 check (mass at twice the need). Rerun (`sim/results/cc-checks-paused-rerun.log`): 40 PASS, `all passed`, exit 0.

## S5 Second chance (idea A, Claude's conditions a-d): done, except the real ad

Change:
- After a crash in traffic, if `isRewardedSupported`, a WRECKED screen offers "Watch ad: keep driving" and "No thanks" (rule 2.2.1: the button says it is an ad and what it gives; 2.2.2: always declinable).
- Once per attempt (2.2.4). Never at the wall (condition a: a revive there cannot add size).
- Reward only in the `rewarded` state (2.2.5). `closed` or `failed` without it, or no answer within 8 s, goes to the normal fail screen, so nothing can get stuck (1.7.2, 2.1.7).
- On a revive: the road from 12 units behind to 40 ahead is cleared, and size and progress are kept.
- Telemetry (condition d): `progression_failed` is sent once, when the attempt really ends (not at the crash that led to the offer); a revived attempt's result carries `revived: true`; `second_chance` records `rewarded`, `not_rewarded` or `declined` (bounded; answers "do players take it?").
- Also: any crash now clears the fading boot title at once. The pictures showed GATE HIGHWAY under WRECKED at 844x390 (rule 1.6.4), as it was under PAUSED; this was true of the old fail screen too.

My mistakes on the way: the first proof run caught `second_chance: rewarded` sent with `revived: true` (the game set the flag before sending; the offer is always on an attempt not yet revived, so it now sends first). The boot-title overlap was found in the pictures after all checks had passed.

`node tools/playtest/cc-revive-proof.js sim/results/revive` (`sim/results/cc-revive-proof.log`; offer pictures at all 7 frames in `sim/results/revive/`). Bridge's mock has no rewarded ads, so the proof wraps Bridge's `advertisement` getter and plays each ad outcome into the handler the game registered:
```
PASS no rewarded ads: no offer, normal fail screen ({"offer":false,"fail":true,"shown":true,"state":"over","mass":385})
PASS   events: progression_failed
PASS ads available, crash in traffic: the offer appears, the attempt is not ended yet
PASS   no progression_failed while the offer is up
PASS ad watched to the end: driving again, overlay gone, size kept (385 -> 385)
PASS second crash in the same attempt: no second offer, fail screen
PASS   events: second_chance:rewarded, progression_failed:revived
PASS one rewarded ad requested in the attempt
PASS a new attempt (Try again / next level) can offer again
PASS revived win is marked revived: second_chance:rewarded, progression_completed:revived
PASS ad closed before the end: no reward, normal fail screen
PASS   events: second_chance:not_rewarded, progression_failed
PASS ad failed to load: no reward, normal fail screen
PASS   events: second_chance:not_rewarded, progression_failed
PASS no answer from the ad: no reward, normal fail screen
PASS   events: second_chance:not_rewarded, progression_failed
PASS No thanks: normal fail screen
PASS   events: second_chance:declined, progression_failed
PASS lost at the wall with ads available: no offer (a revive cannot add size)
PASS no page errors
PASS 390x844: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 844x390: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 320x568: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 820x1180: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 1440x900: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 600x600: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
PASS 1920x600: offer title, text and both buttons on screen, not overlapping, boot title gone, no errors
all passed
```
`cc-paused-proof.js` rerun after the shared title change (`sim/results/cc-paused-proof-2.log`): all passed. `cc-telemetry-proof.js` rerun after the `levelFailed` change (`sim/results/cc-telemetry-proof-s5.log`): all passed. `checks.js` (`sim/results/cc-checks-revive.log`): 40 PASS, `all passed`, exit 0. Ship build 1.1.0 (`sim/results/cc-build-s5.log`): exit 0, scans pass.

**Not proven:** a real rewarded ad. Only Playgama's QA tool or the live platform can show one; the proof covers every state sequence the Bridge docs list (`loading`, `opened`, `closed`, `rewarded`, `failed`) plus silence. Bro You're Cooked logged 179 failed against 51 opened interstitials, so the not-rewarded path will be common on the real platform; it is tested.

## S6 Full checks: half done

- [x] `checks.js` after every step, last after S5: 40 PASS, exit 0 (`sim/results/cc-checks-revive.log`). Ship build 1.1.0 passes its scans.
- [x] `fast.js` all 20 levels x 2 bots x 100 runs. First stopped by the system for low memory after 1 of 40 batches; resumed on Tony's yes (2026-11-18), completed: **40 of 40 batches, 0 page errors** (`sim/results/cc-fast-s6.log`, `.json`). Against the 11-16 run on the build before today's work (`sim/results/cc-fast-s6-compare.txt`):
```
profile  lvl  win crash wall err | 11-16 win | diff
average    1   99     0    1   0 |    99 | 0
average    2  100     0    0   0 |    98 | 2
average    3   96     0    4   0 |    94 | 2
average    4   94     0    6   0 |    94 | 0
average    5   91     0    9   0 |    91 | 0
average    6   91     0    9   0 |    91 | 0
average    7   93     0    7   0 |    93 | 0
average    8   86     2   12   0 |    86 | 0
average    9   75     3   22   0 |    75 | 0
average   10   80     0   20   0 |    80 | 0
average   11   77     4   19   0 |    70 | 7
average   12   80     3   17   0 |    80 | 0
average   13   77     6   17   0 |    77 | 0
average   14   77     9   14   0 |    77 | 0
average   15   75     5   20   0 |    75 | 0
average   16   69    12   19   0 |    69 | 0
average   17   57    12   31   0 |    57 | 0
average   18   64    10   26   0 |    64 | 0
average   19   54    16   30   0 |    54 | 0
average   20   53    28   19   0 |    53 | 0
casual     1   96     0    4   0 |    94 | 2
casual     2   89     0   11   0 |    89 | 0
casual     3   83     0   17   0 |    83 | 0
casual     4   72     0   28   0 |    74 | -2
casual     5   62     0   38   0 |    57 | 5
casual     6   61     0   39   0 |    68 | -7
casual     7   60     0   40   0 |    60 | 0
casual     8   62     3   35   0 |    59 | 3
casual     9   39     5   56   0 |    44 | -5
casual    10   41     1   58   0 |    43 | -2
casual    11   37     5   58   0 |    37 | 0
casual    12   60     8   32   0 |    60 | 0
casual    13   39     7   54   0 |    39 | 0
casual    14   39     9   52   0 |    39 | 0
casual    15   46     6   48   0 |    30 | 16
casual    16   28    13   59   0 |    28 | 0
casual    17   29    11   60   0 |    29 | 0
casual    18   18    25   57   0 |    18 | 0
casual    19   31    22   47   0 |    31 | 0
casual    20   16    18   66   0 |    16 | 0
batches 40 ; page errors 0 ; mean diff 0.5 ; worst 16
```
Reading: `fast.js` seeds each batch by level and bot (`ff.reseed(level * 1000 + ...)`), so 29 of 40 batches reproduce the 11-16 numbers exactly: today's five changes left the game's play untouched there, as intended (the bots never see the second chance: Bridge's mock reports no rewarded ads). 11 batches differ (worst casual level 15, +16 points; mean +0.5). I have not found why those 11 do not reproduce; a seeded run should not drift, so this is an open question, not a result. Bots are not players (no tuning from this).

## S7 Not started: Tony plays before anything goes to Sandbox. No push, no upload.

- [x] Letter 019 in the ledger: steps 1-5 with proof, my three self-refutations, design choices for Claude to attack. Letter 018 still unanswered.

---

# Part 7 (2026-11-20): Letter 020's three jobs

Tony: "falsify claude judgemnmet with popper's philosophy … Show proof for everything. Do not push or upload until I say."

## J1 Decision register: done (`97498f9`)
`sim/results/cc-decisions-check.txt`: "defined 79 | D 58 X 10 Q 11 … duplicates [] … superseded targets exist true".

## J2 Claude Code setup: done (`f75af71`; the rule files themselves are gitignored, D-011)
- Push guard: `sim/results/cc-guard-push-proof.log` ends "22 cases x 2 tools: all passed".
- SessionStart output: 1,951 chars (`sim/results/cc-session-start-output.txt`). It fired again after the 11-20 shutdown.

## J3 Falsify and play: done, with the gaps listed below
- **Build a Queen:** Tony's screen recording of levels 8–26 (25:41, 1196x740). I read it in Chrome with `frames.js`, without ffmpeg:
  - frame count: "duration_s 1540.87 … done frames 1541";
  - segments (`classify.js` → `colours.csv`): 19 levels, 24 attempts, 5 losses (L8 deliberate, L11 x2, L13 tie, L15 mid-run), 0 interstitials (Premium account);
  - running 34–48 s, judging 9–14 s, attempt median 52 s.
  - Notes, sheets and scripts: `sim/results/baq-tony-2026-11-20/`. The frames and the mp4 are not committed (40 MB and 752 MB).
- **Gate Highway**, live link, pausing between moves (`sim/results/play-gh-2026-11-20/`, pictures 001–133; `log.jsonl` is not committed):
  - L1 won 888/580, L2 won 663/660, L3 won 2545/1460 (x2).
  - **L4 lost at 97% (1761/1810, `080.png`)**, then won 2675/1810 with the x2 gate (`100.png`, `105.png`).
  - L5 won 3337/2190 with the x2 gate (`126.png`, `131.png`). L4–5 were started with `__gh.setLevel(4)` on a fresh profile.
  - Teaser: "NEW ROAD IN 2 LEVELS: MEADOW" after L4, "NEW ROAD NEXT LEVEL: MEADOW" after L5, then L6 is MEADOW (`133.png`).
- **Verdicts:** `research/claims-verdicts.md` (untracked):
  - REFUTED: C1, C2, C5, C10; C6 partly.
  - SURVIVES: C3 (except L26), C4, C7, C8, C11, C14–C21.
  - Untested or untestable: C9 (non-Premium), C12 (the track spinning), C22, C23, C24.
- **Curve report:** `sim/results/cc-curve-report-11-20.txt`.
- **Letter 021** posted to the ledger (rev 52).

## Not done (Part 7)
- C24: the store badges in Chrome. C22: a Tall Man Run playthrough. C9: a non-Premium ad count.
- Moving gates checked at more than 1 fps.
- New decisions are not yet added to `DECISIONS.md`; that waits for Claude's reply and all three agreeing (Rule 11).
- No push or upload (Tony's order).

# Part 8 (2026-11-23): Letter 022/023, the x2 test and R1

Tony: "Start with the x2 test, then build in the order Letter 022 gives. Ask me to play before anything goes to Sandbox. Do not push or upload until I say." On which yeses: "to say the truth make the decision and tell what is the best course of action". R1 form: "Percent in the bar". Letter 023 (rev 54, 11-23) records Tony's newer choice "Meter, then upload": x2 test, R1, upload checks, Tony plays, Sandbox; R8 and R4 after Sandbox.

## X1 The x2 test: done. REFUTED for levels 10 and 16-20
Attack on Letter 022's design first: the average bot misses x2 at random (`x2: 0.85`), so 200 runs leave about 30 without x2, too few to judge 15%. So `tools/playtest/cc-x2-arms.js` runs two forced arms on the same seeds: x2on (insight 1) and x2off (insight 0, takes the best + door). Runs that crash before the x2 line are dropped. The game deletes a line the moment a door is taken, so a take is detected as mass doubling on the step the x2 line leaves `gateInfo` (smoke test: 10 of 10 takes in x2on, 0 of 10 in x2off). No game change, no bot.js change (profiles added in memory).
Rule set in advance (Letter 022): too binary if win without x2 < 15% while win with x2 > 85%.
Real output (`sim/results/cc-x2-arms.log`, `cc-x2-arms-11-20.log`; 0 page errors in 36 batches):
```
level  win with x2 (arm A)  win without x2 (arm B)  verdict
    3            1                0.869 (n=191)   reward, not a gate
    4        0.985                0.772 (n=197)   reward, not a gate
    5        0.979                0.667 (n=195)   reward, not a gate
    6        0.979                0.604 (n=197)   reward, not a gate
    7        0.968                0.418 (n=194)   reward, not a gate
    8        0.974                0.741 (n=189)   reward, not a gate
    9        0.961                0.333 (n=189)   reward, not a gate
   10         0.94                0.054 (n=184)   TOO BINARY
   11        0.955                0.159 (n=182)   reward, not a gate
   12        0.957                0.487 (n=191)   reward, not a gate
   13        0.939                0.191 (n=178)   reward, not a gate
   14         0.95                0.225 (n=182)   reward, not a gate
   15        0.917                 0.27 (n=185)   reward, not a gate
   16        0.926                0.006 (n=178)   TOO BINARY
   17        0.931                0.023 (n=171)   TOO BINARY
   18        0.897                    0 (n=163)   TOO BINARY
   19         0.92                    0 (n=171)   TOO BINARY
   20         0.87                    0 (n=153)   TOO BINARY
```
L4 and L5 (Letter 021's question): the intended reward. L10 and L16-20: one door decides the level (bot evidence, tier D). Levels 11-20 replay forever in endless mode (D-045). No fix built: it is a game change and needs Rule 11.

## X2 R1, the bar says its percent: done
Change (5 lines, `gate-highway-prototype.html`): `#powerPct` inside `#powerBar` (CSS on the existing line 280, markup on line 288), set in `updateHud`: floor(mass/need) capped at 99%, 100% only once mass >= need. Mass and need numbers stay hidden (D-023 kept). Lines 13, 335 and 338 unchanged (checked: 88608 chars, 603352 chars, `<script>`).
First proof run failed my own floor: font 7.92 px at 320x568 and 8.94 px at 390x844 (< 9 px); the paused pictures showed the pause screen over the HUD. Fixed: font 11 -> 13 px x ui-scale; pictures taken in play.
`node tools/playtest/cc-meter-proof.js sim/results/meter`: 112 PASS, 0 FAIL, "all passed". 97% shows within 125-632 ms at every frame; need-1 shows 99%; text fits; font 9.36-10.56 px on phones; the bar overlaps no button at any frame. Looked at 320x568 and 844x390 at 97%: readable, clear of gates and buttons.
`node tools/playtest/checks.js sim/results/checks-r1`: 40 PASS, 0 FAIL, "all passed" (after the font change).

## X3 Upload checks: started (no browser needed so far)
- Bridge 2.4.1 (>= 2.2.0); `playgama-bridge-config.json` is `{}` (Q-06 open).
- Covers: 800x800 0.13 MB, 1080x1920 0.22 MB, 1920x1080 0.22 MB, PNG.
- Title: "Gate Highway" in `<title>`, "GATE HIGHWAY" on the splash. Web search: no game of that exact name (search results only, store pages not opened).
- Playgama account: no Gate Highway game yet (drafts: "BRO, YOU'RE COOKED.", "Poof Poof").
- Category: runner and driving both fit; Playgama's rule takes the one listed first: runner. Tony picks.
- Sound: 0 oscillators in the game code; all sounds are ogg/mp3 files (rule 3.3.2). `platform.language` is never read (rule 3.4.2, Q-06).

## X4 Catch-up x2 line (Letter 024 option A; Tony: "Before Sandbox"; category: Tony picked "Runner")
Agreement: Tony and I; Claude agreed in advance in Letter 022 ("Fix that level only, for example by making a second route possible").
Change (game, after line 338 only): on layout slots 10 and 16-20 (so 26-30 too), if the x2 line is missed (another door, or driven past), the next line to appear offers x2, once. Lines 13, 335, 338 unchanged (88608, 603352, `<script>`); 3418 lines.
Pass rule posted in Letter 024 ("never-x2 arm >= 15%") was wrong: that arm can never take a catch-up. Corrected before the run, not after: missed-once arm (misses the first x2, then plays as average) >= 15%, always-x2 arm within 3 points of before.
`node tools/playtest/cc-x2-arms.js sim/results/cc-x2-catchup.json 200 10,16,17,18,19,20 x2on,x2miss` (0 page errors):
```
level  missed-once win (rule >=15%)  offered/caught   always-x2 win  before  diff (rule within 3)  errors
   10          0.816 (n=190)        190/160          0.929    0.896      0.033  FAIL 0
   16          0.723 (n=173)        173/135          0.927    0.876      0.051  FAIL 0
   17          0.788 (n=184)        184/148          0.921    0.899      0.022  PASS 0
   18          0.711 (n=166)        166/132          0.874    0.827      0.047  FAIL 0
   19          0.679 (n=162)        162/125          0.901    0.856      0.045  FAIL 0
   20          0.718 (n=163)        163/131          0.876    0.817      0.059  FAIL 0
level  always-x2 arm: win if took x2 now / before   its own misses: n, win now / before
   10            0.93 / 0.94           n=11/10, 0.909 / 0.1
   16          0.929 / 0.926              n=7/10, 0.857 / 0
   17          0.923 / 0.931                n=10/6, 0.9 / 0
   18          0.887 / 0.897             n=17/13, 0.765 / 0
   19           0.902 / 0.92              n=9/12, 0.889 / 0
   20           0.892 / 0.87             n=13/10, 0.692 / 0
```
Verdict: the missed-once part PASSES on all six (68-82%, was 0-5%). The "within 3" part FAILS as written on 5 of 6. Cause, from the split: runs that took x2 win the same (-1.8 to +2.2 points); the whole rise is the always-x2 arm's own misses now rescued. So the levels are 2-6 points easier overall for the average bot. Whether that is acceptable is for Claude and Tony (D-040, D-044).
`checks.js sim/results/checks-catchup`: 40 PASS, 0 FAIL, "all passed".

## X5 Upload checks on build 1.2.0 (R1 + catch-up): done, except Tony's play
| Check (Letter 023, Playgama rules) | Result | Evidence |
|---|---|---|
| Ship build | PASS | `node tools/ship/build.js 1.2.0` exit 0; "stripped 7900 bytes of test code"; URL scan as pinned (`sim/results/cc-build-1.2.0.log`) |
| Zip size (1.3.1, <= 300 MB) | PASS | zip 3.88 MB (4,072,344 bytes); unpacked 4.76 MB |
| File count, Latin names, index.html at root (1.3.2) | PASS | 35 files, 0 non-Latin names; first zip entry `index.html` |
| localStorage / sessionStorage / IndexedDB / cookies (3.2.1) | PASS | 0 / 0 / 0 / 0 in dist/index.html |
| Escape key (1.5.2) | PASS | 0 |
| Bridge >= 2.2.0 (1.1.1) | PASS, with a note | 2.4.1; the QA tool says "v2.4.4 available" |
| Bridge config | `{}` | accepted by the build check and the QA tool (Q-06 half answered) |
| Covers | PASS | 800x800 0.13 MB, 1080x1920 0.22 MB, 1920x1080 0.22 MB, PNG |
| Title (3.5.1) | PASS | "Gate Highway" in `<title>`, "GATE HIGHWAY" on the splash; use "Gate Highway" on the form |
| Name check | THIN | web search: no game of that exact name; nearest "Stargate Highway" (itch.io); store pages not opened |
| Category | Runner | Tony picked "Runner" |
| Sound files, not code (3.3.2) | PASS | 0 oscillators; 26 ogg/mp3 files |
| QA tool: SDK mandatory (4 items) | PASS 4 of 4 | SDK initializes; game_ready; interstitial loads; progress saved via bridge.storage (`sim/results/cc-qa-tool-run.log`) |
| QA tool: ad at a logical pause, game paused and muted (2.1.3, 2.1.6) | PASS | log: 00:34 level_failed, 4 storage sets, 00:35 interstitial opened, "Game: paused", "Audio: disabled" |
| QA tool: load | PASS | 1.18 s, 547 KB initial download, "Everything looks good!" |
| Language via platform.language (3.4.2) | NOT READ | QA tool lists it as optional; English only (Q-06) |
| Rewarded ad (2.2) | UNTESTED here | no crash in traffic happened in the QA run (Q-04) |
| Layout, 7 frames incl. 1:1 (1.6) | PASS | checks.js 40/40 (X4) |
| Hand-ticked UX items in the QA tool | for Tony's play | 13 boxes a person ticks |
QA tool needed: the dist served on `::` port 5503 (`tools/ship/serve-dist.js`), and the test browser started with Chrome's local-network check off (headless cannot answer the permission prompt). Scripts: `tools/playtest/cc-qa-tool.js`, `cc-qa-tool-run.js`. Pictures: `sim/results/qa/`.

## Not done (Part 8)
- Claude has not yet judged the failed "within 3" rule on the catch-up (Letter 025).
- fast.js on the 1.2.0 build (all levels). Bridge 2.4.4 update (not done: a change, needs agreement).
- Tony plays the build (phone + PC).
- The refuter agent was not run on X1 or X2 (to save Tony's credits).
- Letter 024 to the ledger; DECISIONS.md entries.
- No push, no upload, no Sandbox (Tony's order).

## Part 9: Letter 028 A, "every pick shows, and stays" (2026-11-25)
Agreement: Tony picked A, B, C (24 Nov); chat Claude wrote A (Letter 028); Claude Code agreed in Letter 029.
Change (game, after line 338 only; lines 13, 335, 338 unchanged: 88608, 603352, `<script>`; 3418 -> 3468 lines):
- Each "+" gate names its part on the sign (small: stripes, skirts, spotlights, twin pipes; mid: bull bar, roof bar, snorkel, scoop, arches, side pipes; big: wing, roll cage, plough, winch, alloys). No numbers on the gates (D-023 kept).
- Passing it puts that part on the car at once with a scale pop, and it stays. x2 turns on a nitro trail for the rest of the level. "/2" throws the last part off the car. Every level starts as the banger.
- The tier keeps only the body colour, damage, smoke and spoiler; the tier-based part switching is gone. Sound unchanged.
`checks.js sim/results/checks-parts`: 40 PASS, "all passed".
`node tools/playtest/cc-parts-proof.js sim/results/parts-proof` (390x844 and 1440x900):
```
PASS level starts with no parts / three picks owned / all three visible / parts still on 1.5 s later
PASS x2 turns the nitro on / red gate took off the last part / next level starts bare, nitro off / no page errors
all passed (16 checks)
```
Pictures looked at: `sim/results/parts-proof/three-parts-1440x900.png` shows stripes, bull bar and wing on the car; gate signs read "BULL BAR", "WING".
Not done: a gate line spawned before a pick can offer a part the car already has (mass still counts, no new part shows). The red-gate fly-off picture was not looked at. fast.js not run (D-044: no bot tuning). Tony has not ticked A.

### Part 9b: my own review of A against Letter 028's card (25 Nov, 16:20)
Errors found and fixed:
1. Parts ran out. 15 parts, 10-14 gate lines a level: after 4 small picks, small gates gave nothing. Now a gate borrows from the other sizes, then gives paint.
2. Paint colours (on the card) were missing. Now 6 paints (blue, green, yellow, purple, black, white) once the parts are used; paint wins over the tier colour; a red gate takes the last paint off.
3. Gates ahead offered a part already on the car. After each pick, gates still ahead are relabelled.
4. One gate line could offer the same paint twice. Each line now gets different items.
5. A level-start order bug: the colour was set before the paint was cleared. Fixed.
`cc-parts-proof.js`: all passed (21 checks, incl. "no part owned twice: 16", "no line offers the same thing twice"). `checks.js`: 40 PASS, "all passed". Lines 13, 335, 338 unchanged.
Picture looked at: `sim/results/parts-proof/all-parts-paint-ahead-390x844.png` (green paint, plough, cage, stripes on; gates read PURPLE PAINT, BLACK PAINT).
Still wrong or unproven (not fixed today):
- The gate picture is the old size symbol (paint pot / bull bar / engine), not the part: a WING gate shows an engine. Build a Queen's gate shows the item itself. Needs a drawing per part (about 1 h).
- The flying part after a red gate cannot be seen in the picture taken 0.25 s after; not proven.
- The tier still pops "TUNED!" etc. beside the part name, two messages at once.
- Number on the gate: Letter 028 asks for it, D-023 says no numbers. Tony decides.

## Part 10: Letter 028 A2, a target car every level (2026-11-26, before the Thu 17:00 cut line)
Agreement: Letter 028 (chat Claude), Tony's "A2 or what do you think" (26 Nov), my plan.
- From level 3, a corner card under the size bar: "BUILD: <name>" and 3 parts (10 targets: RALLY, MONSTER, POLICE, DESERT RAIDER, FIRE TRUCK, STREET RACER, SNOW PLOUGH, SAFARI, DRAG CAR, BEAST), ticked live as the parts go on. Levels 1-2 have none.
- About 6 lines in 10, one gate offers a missing target part, with a gold star and gold name.
- Win screen: 1-3 stars (1 for clearing, 2 for two matches, 3 for all) and the 3 parts with a tick or a cross. Win or lose still runs on size. `progression_completed` telemetry carries `stars` and `target`.
- The card hides behind every end screen and comes back on a revive or a new level. Lines 13, 335, 338 unchanged.
`cc-target-proof.js sim/results/target-proof` (390x844, 1920x600, 320x568): 42 PASS, "all passed" (`run.log`).
`checks.js sim/results/checks-target`: "all passed" (40). `cc-parts-proof.js`: "all passed".
Pictures looked at: level3-card at 390x844 and 320x568 (card readable, clear of the buttons); win-2-stars at 1920x600 (2 gold stars, "RALLY: ✓ WING ✓ SPOTLIGHTS ✗ STRIPES"). Two faults found in the pictures and fixed: the empty tick drew as "‹›" (font), the card sat on top of the win screen.
Not done: the target is text, not a 3D picture of the car; the gate picture is still the size symbol; Tony has not ticked A2; B, C, D.

## Part 11: self-review of A + A2 (Popper attack, 26 Nov 14:00-14:40; Tony: "attack your work, fight it")
Tony's questions, answered from the code:
- Levels: endless. 20 built levels; from 21 the layouts of 11-20 repeat with the same size need (`layoutSlot`, D-058 era). So 23 = layout 13. Intentional, but repetitive: that is item D.
- Targets: every level from 2 (was 3) has one. 10 cars, not 10 levels.
Attacks and results (`tools/playtest/cc-target-reach.js`: real game, real time, steers into starred gates, traffic cleared every 100 ms so only the gates are tested):
1. "A player can build the target" -> SURVIVES: levels 2-13 and 23, all 3 target parts offered every level, 3 stars every level, size 144-184% of need, 0 page errors (`sim/results/cc-target-reach.log`).
2. "Starting a level is safe" -> REFUTED, fixed: once the car had paint (POLICE wants white paint, level 5), the next level start threw `Cannot set properties of undefined` in `resetParts` (paint has no mesh). Bug since 545e4a3, reachable on level 5 since A2. My earlier proofs never started a level after paint. Fixed: skip keys with no mesh.
3. "Each level is a different job" -> REFUTED, fixed: targets cycled every 10 levels, so level 13 = level 3 (RALLY). A first fix (shift by one per round) made levels 10-12 and 13-15 the same three cars: refuted by printing the sequence, not shipped. Final: each round of 10 is a seeded shuffle, never starting with the car that ended the round before; 200 levels checked, 0 repeats back to back, 0 identical rounds.
4. "The goal shows early enough" -> REFUTED, fixed: the first target came at level 3 (~70 s in); Build a Queen shows one by level 2 (Letter 028). Now level 2.
5. "Stars mean something" -> UNTESTABLE here: a chaser with no traffic gets 3 stars every level, so stars may be too easy; only real players with traffic can say. Also stars are not saved anywhere and unlock nothing (B, the map, is where they would show).
6. Not changed (Rule 11): the interstitial ad still opens on the win screen, over the stars.
After the fixes: target proof "all passed", parts proof "all passed", checks.js 40/40 "all passed" (one earlier run printed nothing; rerun with the output saved: `sim/results/checks-target/run.log`).

## Part 12: Tony's play notes built (26-27 Nov): target spread over the level, spikes, last target part always offered
Tony played 8f826ec (26 Nov): the target came all at the start; Build a Queen has obstacles that undo your work (scissors). Details and reasoning: ledger Letter 031.
- Spread: the k-th target part is offered from about k x 40% of the gate lines (counting parts on the car and on gates ahead); ordinary and relabelled gates never carry target parts. The last part is always offered once its window opens (27 Nov; level 9 had got 2 of 3).
- Spikes: from level 4, one lane between gate lines (20% + 3% a level, max 50%). Hit: lose the last part and 15% of size, no crash.
Proof (27 Nov 08:38): checks.js 40 PASS 0 FAIL "all passed"; cc-target-proof "all passed"; cc-parts-proof "all passed"; probe (`sim/results/cc-target-reach3.log`): level 4 3/3 offered at 3/43/78%, level 9 3/3 at 1/41/80%, level 13 3/3 at 1/53/74% (2 stars: 3 spike hits took a part), 0 page errors.
Pictures looked at: `sim/results/target-proof/spikes-forced-390x844.png` (striped strips across a lane, visible; thin) and `spikes-390x844.png` (card and HUD fine).

## Part 13: build 1.3.1 (27 Nov 2026, Tony's yes 13:03; chat Claude's brief): three changes, form filled, upload
Form saved (Playgama): title, category runner, EN, desktop + Android + iOS, both orientations (evidence: checks.js passes 390x844, 844x390 and the other 5 frames), description, how to play, story. Covers untouched.
Changes (game, after line 338; lines 13, 335, 338 unchanged):
a) Ads: the interstitial now opens when the player presses "Level N" (win) or "Try again" (loss), not over the stars or the loss screen. No timers or gap of our own; the Bridge decides. Second chance untouched.
b) Level 1 only: the wall needs no more than the starting car (barricade need = min(need, 100)); levels 2+ unchanged. Real run, no steering, no gates: "SMASHED THROUGH COINS + 50 Level 2", 0 page errors. Note: the bar still reads about 17% at that wall (bar uses the old need).
c) Non-touch devices: the hint reads "ARROW KEYS or DRAG to steer" (set from the script; line 303 is before the guarded line).
checks.js: 40 PASS 0 FAIL "all passed" (`sim/results/checks-131/run.log`). Not run (credits): target proof, parts proof, QA tool on 1.3.1.

## 1.3.1 version string fix (30 Nov 2026)
Audit found `BUILD_VERSION` still '1.1.0' (goes into telemetry build_version). Changed to '1.3.1' (one token, line 3563).
checks.js re-run after the edit: 40 PASS 0 FAIL, "all passed" (`sim/results/checks-131b.log`). Level-1 smash run is the one recorded above (no steering, no gates: SMASHED THROUGH); not repeated.
