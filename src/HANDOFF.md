# Scorps Throwing — HANDOFF (decisions as of Dec 3, 2026)

Public repo, so no health or pay info here.

## Saturday / Wednesday session flow (from Sat Dec 5)
1. Plyos (new drill block, see below). Rebounders moved to Recovery (not counted as throws).
2. Net throws building up.
3. (9-box command dropped on Showdown days — the Showdown is the 9-box work. Saturday plyos: trimmed 12, half (6) added back to the last two drills.)
4. **The Showdown** (competition). No net throws after it.
- Plyo reps trimmed so total throws stay about the same (only the Showdown throws are extra).
- Showdown runs **both Wed and Sat through Jan 2**. From **Wed Jan 6 everyone throws bullpens** (2nd session in January), and the Showdown moves to Saturdays only.
- Wednesday: Showdown comes after plyos + net build-up, before the rest of the heavy throws. Replaces some heavy net throws (no added volume).
- Trial for one month, then re-check in early January.

## New drill block (every 2–3 weeks, starts Sat Dec 5)
- Keep half-kneel throws (A). Rotate in: B figure-8s, D step-behind throws, F hip-lead walk-ins. Janitor throws dropped.
- B, D, F run as a 3-ball cycle: 10 oz → 7.5 oz → 5 oz.
- How-to format everywhere: **Start / Move / Finish**, short and visual.

## 9-box numbering + points (hole value)
```
 2  3  4
 5  1  6
 7  8  9
```

## Pitcher Showdowns (rotate each session, never the same as last session)
- Throws: **10** (Dec 5–19) → **12** (Dec 23–Jan 9) → **14** (Jan 13 on, max).
- Page picks the target hole at random; a tracker taps what happened.
1. **Strike Out the Side** — batter starts 2–1; random called hole; hit any hole = strike, miss = ball; target = its hole number, other box = 1, off either side bar = strike worth 1, miss = ball; 2 strikes = K (bank points), 2 balls = walk (lose them). Keep going until throws are used.
2. **Same Spot ×3** — random hole, 3 throws, repeat; last throw is "call your shot". Hit = hole value; 3 in a row doubles that round.
3. **Good Miss** — random hole each throw. Hit = hole value, touching hole = 1, else 0.

## Catcher Showdowns (Campion, Sydney)
- From the crouch with pop-up footwork into a **taped ~12×12 in box on the field net, center ~8–9 ft high, from 55–60 ft** (real throwdown height at that distance).
- **8 throws**, stays at 8. Replaces their regular Saturday throwdowns.
- Hit = **6 points** (auto-balance: after every 3 Showdowns, the catcher hit value adjusts so the average catcher ≈ average pitcher; shown on coach page).
1. **Caught Stealing** — hit box = 6.
2. **Quick Hands** — partner flip, clean transfer + hit = 6; bobble = 0.
3. **Hot Streak** — hit = 6; 3 in a row = +6 bonus.

## Top Dog (season points, one group, all ages)
- Season total only (no weekly reset). Whiteboard + pages (badge at the **bottom** of each page).
- Show up on time +1 · Arm checks done +1 · Showdown top 5: 5/4/3/2/1 · Beat your own best Showdown score +2 · Command PR (best pen strike %) +2 · Coach's call +1 (max 2/session).
- Ranking by raw points (no percents).

## Players
- Campion, Sydney: catcher Saturday work + catcher Showdowns.
- Cullen Tesa: picks pitcher or outfield option each Saturday (outfield = charge, crow hop, throw into net).
- Everyone else: pitcher flow.

## Visual / page
- Shine header (Scorps purple), auto-next step, Top Dog badge at bottom.
- Numbered collapsed steps with progress; intent pill at the day title; Showdown screen with big 9-box (called hole glows) / catcher box with Hit-Miss-Bobble; deeper Scorps colors; bigger ball chips; section icons.

## Saving
- One Google Sheet + Apps Script (src/arm_checks_script.gs) for arm checks, Showdown results and Top Dog points. Pages POST to it and read the leaderboard back. `the sheet URL (connected Dec 4)` in pages gets replaced with the /exec URL once Coach sets the sheet up.
- Coach page: run any player's Showdown, points panel, leaderboard.

## Davis Johnson (johnson-58410, hand-built page)
- 12/15–1/11, ND navy/gold, shamrock 55 icon, arm care daily, gauges auto-switch to light version, throws trimmed (≈47–65/day, ≈220/wk peak), throwdowns 6–8.

## How it's built (Dec 3 build)
- Player pages load a shared layer: `src/sd.js` (Showdown engine), `src/s2.js` (workout changes + UI), `src/s2.css`. Edit those files to change all 13 pages at once. Player data in each page is untouched (velo/pens kept).
- Coach Showdown + points page: `coach-sd-73914/` → https://scorpsbaseballjb3.github.io/scorps/coach-sd-73914/
- Sheet script: `src/arm_checks_script.gs` (tabs: Arm checks, Showdown, Points; GET ?board=1 returns Top Dog standings + catcher hit value).
- Still to do: paste the script, deploy, send the /exec URL → replace `the sheet URL (connected Dec 4)` in all player pages, coach-sd page and johnson-58410.
- Luke Hambly and Brooklyn Bank pages are not part of the Showdown.

## Scorps coach page (merged, Dec 3)
- New coach page on GitHub: `coach-82657/` → https://scorpsbaseballjb3.github.io/scorps/coach-82657/ (replaces the old Claude "Scorps coach" artifact). Has grading, Today, Showdown + Top Dog (embedded), bullpen charting, arm checks (from the sheet), recap, velo & grades, key dates, roster.
- Saves to the Google Sheet tab "Coach data" through the sheet script. Needs the coach key from the sheet's Settings tab (typed once on the phone, never stored in the repo).
- Old grades (Nov 4–28) + "links sent" were exported to a TSV for Coach to paste into "Coach data" (not in this public repo).
- Rebuild its schedule data: `python3 src/build_coach2.py` (reads the live player pages), then re-apply the page wrapper (see coach-82657/index.html head + tail scripts).
