# Round 2 brief: hints, past puzzles, and making every game better

Read CONTRACT.md and POLISH.md first; both still apply. The owner liked the last pass and wants the whole site fleshed out further. Three new shared features have landed in assets/site.js / site.css (do not edit those files; report anything you need changed):

## 1. Hints (every game must offer them)
The game header now has a lightbulb button. It is disabled until your game offers a hint:

```js
A.hint({
  label: "Reveal the first letter",   // what the hint does, plain words, sentence case
  cost: "Costs 20 points",           // optional: what it costs; omit if free
  left: 2,                           // optional: how many remain (shown as a badge); 0 disables the button
  counts: true,                      // false in practice rounds so the daily hint count isn't touched
  use: () => { ...apply it...; return "Optional text to show the player, e.g. the clue itself" }
});
A.hint(null);                        // no hint available right now (before start, between rounds, after the end)
```
- Clicking the bulb opens a confirm sheet ("Need a hint?" with label/cost/left and "Show hint"). When the player confirms, the shared code counts it (A.hintsUsed(slug) for today's puzzle) and calls your use(). If use() returns a string, it's shown in the sheet; otherwise the sheet closes and your game should visibly change.
- Call A.hint(...) again whenever what the hint would do changes (new round, fewer left). Keep the hint state in your saved state so reloading doesn't give hints back or lose them.
- Hints must be genuinely useful and fair, with a real cost (points, a guess, a life) that is reflected in the score and in the share text (e.g. a 💡 count or a marker). A.record automatically adds `hints` to the result detail, and the results card shows "N hints used".
- If the game already had its own hint button, move it into this system (one way to get hints, not two).
- Update How to play: one line on what hints do and cost.

## 2. Past puzzles (archive)
Any game page opened with `?day=N` (N earlier than today) plays puzzle No. N. The shared code already makes this work: `A.day()` returns N, `A.archive` is N (null on today's puzzle), saved state is kept separately per archive day, `A.record` stores archive results separately (no streaks/stats/leaderboards), `A.dateLabel()` is that day's date, the splash and header show it, and the results card says it's a past puzzle and links to the archive page (archive/index.html?game=<slug>).
- Make sure your game works correctly in archive mode: play ?day=1, ?day=200 and ?day=343 through to results. Nothing may say "today" for an archive puzzle. Anything you compute from dates must use A.day(), never new Date().
- If your game has its own "past puzzles"/"yesterday's answers" link, point it at `${A.root}archive/index.html?game=${SLUG}` or a past day via `A.dayUrl(SLUG, n)` instead of a home-grown archive (keep showing yesterday's answers if the game had that, using A.day()-1 data).
- `A.played(slug, n)` tells you how day n went (played on the day or from the archive).

## 3. Shared pages that now exist
Home, stats/ (your stats: totals, activity grid, per-game cards), leaderboards/ (per game per day, most solved, streaks), archive/ (calendar per game), account/ (log in with email or Google). The header has a menu drawer listing all games. You don't need to build any of that.

## 4. Make the game better still
After hints and archive work, spend the remaining effort on whatever most improves your game for a real player: difficulty that's fair from day to day, clearer feedback, a satisfying end, more or better content, fewer taps. Fix any icon or SVG inside your game that renders wrongly (filled blobs, invisible strokes, wrong colours in dark mode). Facts must be correct.

## Testing
Server: http://localhost:8090/ (already running; don't start/stop it). Extend /home/claude/tests/<slug>.py: daily + practice + archive (?day=1 and ?day=343) through to results, using a hint at least once (check the score/share reflect it and A.hintsUsed increments), 390x700 and 1280x800, light and dark, zero page/console errors, zero foreign requests, no page scroll during core play. Look at your screenshots (polish2-<slug>-*.png in /home/claude/tests/). Report under 200 words per game: what you changed, the hint you chose and its cost, anything unfixed, the test result line.
