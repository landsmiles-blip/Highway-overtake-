# Build a Queen: Tony's recording, read by Claude Code (2026-11-20)

**Source:** Tony's Windows screen recording, `...\ScreenSketch...\Recordings\20261120-0743-11.8469831.mp4` (752 MB, 1196x740, 1540.9 s). The recording was read only and never moved.

**How it was read:** with no ffmpeg, the installed Chrome loads the mp4 and saves one frame per second, 1,541 frames in `frames/` (index in `frames/frames.txt`). Then:
- `colours.csv` holds the mean colour of four regions per frame. A rule turns them into MAP / WIN / TRY AGAIN (dark) / play segments, with times to ±1 s.
- `sheets/` holds the contact sheets I read: 13 overview sheets every 4 s, `crop-0000-1540.jpg` (the level number every 10 s), and `starts.jpg`, `detail.jpg` and `motion.jpg` (key frames at 1 s).
- Scripts (in the scratchpad, copied here): `frames.js`, `sheet.js`, `list.js`, `classify.js`.

**Account:** YouTube **Premium**, so ad counts here may not match a normal player's (C9).

## Levels played: 8 to 26 in 25:41

There were 19 levels and 24 attempts, with 5 losses (the TRY AGAIN screen 4 times, plus one rival-score loss).

"Attempt" is from the first running frame to the WIN or TRY AGAIN screen, so it includes the end judging. The coins counter went from 785 to 6,125.

| Level | Type | Attempt time (m:ss) | Length | Result |
|---|---|---|---|---|
| 8 | theme VAMPIRE | 0:00–0:47 | 48 s | **lost**, You 50% vs Ava 62% (0:47); Tony's deliberate loss |
| 8 | | 0:52–1:41 | 50 s | won |
| 9 | target picture | 1:53–3:01 | 69 s | won; cannon "Fire!" mini-game (+50 / +10 money bags, 2:36) |
| 10 | theme | 3:10–3:54 | 45 s | won |
| 11 | target picture | 4:03–4:52 | 50 s | **lost**, 66% vs 83% (4:52) |
| 11 | | 4:57–5:48 | 52 s | **lost**, 22% vs 83% (5:48) |
| 11 | | 5:52–6:47 | 56 s | won |
| 12 | theme | 6:53–7:49 | 57 s | won |
| 13 | target picture | 7:56–8:43 | 48 s | **lost**, 66% vs 66%: **a tie loses** (8:43) |
| 13 | | 8:49–9:40 | 52 s | won |
| 14 | target, water section | 9:56–10:52 | 57 s | won |
| 15 | target, space sky | 11:01–11:27 | 27 s | **lost mid-run**: TRY AGAIN at 11:28, right after saw blades and bombs (11:26–11:27); the cause is not visible at 1 fps |
| 15 | | 11:37–12:17 | 41 s | won |
| 16 | theme EGYPTIAN | 12:26–13:17 | 52 s | won |
| 17 | theme HOSPITAL | 13:35–14:28 | 54 s | won |
| 18 | target | 14:35–15:48 | 74 s | won |
| 19 | target | 16:15–17:10 | 56 s | won |
| 20 | target | 17:20–18:25 | 66 s | won; cannon mini-game (17:24) |
| 21 | target | 18:58–19:47 | 50 s | won |
| 22 | target, water | 20:24–21:26 | 63 s | won |
| 23 | target | 21:51–22:37 | 47 s | won |
| 24 | target | 22:46–23:28 | 43 s | won |
| 25 | target, x2 gates | 23:49–24:36 | 48 s | won |
| 26 | **special**, space, cheetah body | 24:47–25:34 | 48 s | "PERFECT! 100% A++"; **no rival**, scored alone in front of the man |

**Attempt length** across the 19 wins: 41 to 74 s, median 52 s. The running part, from the start to the throne, is about 34 to 48 s (L8 36 s, L10 34 s, L12 43 s, L14 48 s). Judging takes about 9 to 14 s. Between levels: WIN screen plus map, 4 to 35 s, depending on how long Tony waited.

## What I saw

**Two level types:**
- **Theme levels** (8, 10, 12, 16, 17): a lilac or brown road. The rival runs on a grey road beside it. A theme word sits top right (VAMPIRE, EGYPTIAN, HOSPITAL). The queen starts as a **full bald body** (`starts.jpg` at 0:01, 13:37) or a body in black clothes (1:55, 3:12, 6:55, 12:29).
- **Target-picture levels** (9, 11, 13–15, 18–25): a light-blue road, and **the target doll in a box top right for the whole run**. The queen starts as **legs only** (shorts and boots; 7:58, 9:58, 14:37, 16:17, 19:00, 20:26, 21:53, 23:51).

**End judging:**
- One category per stand: TORSO, HEAD, HAIR, SKIRT, CAPE, OUTFIT, SKIN. Each gets a tick or a cross, then a percent for "You" and for "Ava".
- The higher percent walks the red carpet to the man; **a tie lost** (8:43).
- L26 is different: one queen is scored alone ("PERFECT 100% A++").

**On the road:**
- Gate cards with body-part icons and words (HANDS, MONEY, SKIN, WATER), green against red.
- Heads and hair to pick up, "x2" gates (24:03), and a "−400" gate (L26).
- Hazards: scissors that cut the hair (4:16–4:17), saw blades, bombs, red U-shaped pipes, and a giant red hand.
- Cash lines, round green jump pads, water sections (9:58, 20:26), and a cannon mini-game (9 and 20).
- A make-up mini-game partway through most levels ("Put on Lipstick" or "Put on EyeShadow": 8, 10–14, 16–18, 20, 22).
- **Few point values are shown on the gates** in 8–26: only x2, −400 and +50.

**Winding road:** the road turns 90° and more, and the camera turns with it (`motion.jpg` 4:10–4:13, L11). The road is not seen spinning.

**Layouts repeat inside 8–26:**
- Level 13's opening (7:58) and level 21's (19:00) are the same: the same three heads and the same red pipes, with a different target doll.
- Levels 15 (11:03) and 24 (22:48) share the saw-and-giant-hand opening.
- Levels 18 (14:37) and 23 (21:53) share the black-hair-heads opening.

**Map** between every level: a winding path of numbered stops, the current one as a flower, and a gift or special icon ahead (1:48, 3:08, 18:55, 21:50).

**Ads:** **none seen** in 25:41, across 24 attempts and 5 losses. The long holds at 15:49–16:10 (WIN) and 18:42–18:57, 20:05–20:23 and 21:35–21:50 (map) show only the static screen (`detail.jpg`). The account is Premium.

## Limits

- At 1 fps I cannot see whether gates **move** sideways (C11). The 24:01–24:04 frames show x2 gates at different depths, which is not proof of motion.
- I cannot see the exact cause of the level 15 mid-run loss.
- I cannot see whether the loss at 4:53 had its own TRY AGAIN screen (a 2 s dark gap was found).
- Tony's own taps (where Tony steered) are not visible, so "lenient" is judged only by the results.
