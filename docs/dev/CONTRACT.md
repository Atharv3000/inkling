# Building a game for Inkling

Inkling is a daily puzzle website about history, geography, science and words. Its look is a clean, quiet newspaper-games style: white page, black hairlines, slab-serif headlines (Zilla Slab), Libre Franklin for UI, one flat colour per game. Think calm, confident and polished: no gradients, no glows, no neon, no emoji decoration, generous whitespace, crisp tile animations.

You are building ONE game (or the few named in your task). Work fast but finish properly: a game a real player would enjoy and come back to tomorrow.

## Files
- Site root: `/home/claude/site/`. Your game lives at `/home/claude/site/games/<slug>/index.html`. You may add more files in that folder (e.g. `puzzles.json`) and load them with `fetch("puzzles.json")`.
- Do not edit anything outside your game folder, except data files your task explicitly asks you to create in `assets/data/`.
- Read `assets/site.js` and `assets/site.css` first (they are short). Reuse their classes (`.btn`, `.btn.primary`, `.field`, `.suggest`, `.tile`, `.chip`, `.map-wrap`, `.land`, `.kbd`, `.meta-line`, `.prompt`, `.note`, `.shake`, `.pop`) before writing your own CSS. Your own CSS goes in a `<style>` in your page and must use the CSS variables (`--ink --bg --muted --line --soft --good --near --bad --game --display --body`) so light and dark themes both work.

## Page skeleton (required)
```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GAME NAME · Inkling</title>
<link rel="stylesheet" href="../../assets/site.css">
<script src="../../assets/config.js"></script>
<script src="../../assets/site.js"></script>
<style>/* game styles */</style>
</head>
<body data-game="SLUG">
<main class="alm-game" id="game"> ... </main>
<script> /* game code, wrapped in an IIFE, uses const A = window.Inkling */ </script>
</body>
</html>
```
`site.js` adds the top bar (back to all games, game name, help, stats, settings, sign-in) automatically from `data-game`.

## The shared API you must use (window.Inkling, call it A)
- `A.day()` today's puzzle number. `A.dailyRng(slug, salt)` seeded RNG for today's puzzle; `A.rng(seed)`, `A.shuffle(arr, r)`, `A.pick(arr, r)`.
- `A.data("people.json" | "countries.json" | "cities.json")` returns a Promise of shared data (see Data). `A.world("110m"|"50m")` loads d3 + topojson and returns `{features, byNum}` (GeoJSON countries keyed by 3-digit ISO numeric id, matching `countries.json` `num`). `d3` is then on `window`.
- `A.help(slug, html)`: register the How to play text (short, clear, with a tiny visual example where useful). Call it at startup.
- `A.splash({onPlay, onPractice?, onResults?, playLabel?})`: shows the full-screen title card in the game colour (icon, name, tagline, date, number). Call it once data is loaded. If today's daily is already finished it shows "See results" and calls `onResults` (show the finished board and open the results card).
- `A.saveState(slug, obj)` / `A.loadState(slug)`: save today's in-progress daily so a reload continues where the player was. Only for the daily.
- `A.record(slug, {won, score, bucket, detail})`: call exactly once when today's DAILY ends (never in practice). `won` true/false (define a fair win for your game), `score` integer or null, `bucket` short string for the stats distribution (e.g. guesses used "3", or "X" for a loss, or a score band "80-89"), `detail` small JSON or null. This updates streaks, syncs to the account and feeds the leaderboard.
- `A.statsOpts[slug] = {buckets:[...], bucketLabel:k=>..., distTitle:"Guess distribution", scoreUnit:"pts", showScore:true}` to shape the stats panel.
- `A.results({title, big, sub, shareText, extra})`: the standard end card (big score, subline, share box + Share button, stats, countdown to the next puzzle, "Play next" links). Call it after the daily ends (after a short beat so the final animation is seen) and from `onResults`. For practice, call it without `shareText` or use your own small modal.
- `A.modal({title, body})`, `A.toast(msg)`, `A.sound("tap"|"good"|"bad"|"win"|"flip")`, `A.share(text, btn)`.
- Helpers: `A.norm(s)` (accent-free lowercase), `A.esc(s)` (escape HTML; ALWAYS use for data you put in innerHTML), `A.km(a,b)` distance between `{lat,lng}`, `A.bearing(a,b)` and `A.arrow(deg)`, `A.num(n)`, `A.year(y)`, `A.span(b,d)`, `A.countryIndex(countries)` + `A.findCountry(idx, text)` (accepts common alternative names like USA, UK, Ivory Coast).

## Data (in /home/claude/site/assets/data)
- `countries.json`: 197 countries `{code (ISO3), n (name), num (ISO numeric), cap, region, sub, lat, lng, area (km²), pop (2018, may be null for Taiwan), landlocked, borders:[ISO3 land neighbours]}`.
- `cities.json`: 1,103 cities `{n, c (country ISO3), lat, lng, pop (city proper, GeoNames), cap (bool)}`, sorted by population.
- `people.json`: 6,000 famous deceased people, most famous first `{n, b, d (years, negative = BCE), lat, lng (birthplace), occ, place (birthplace), country (birthplace country, modern), g (M/F)}`. Source: Pantheon (fame ranking). Index in the array = fame rank. Early dates are approximate.
- `world-110m.json`, `world-50m.json`: Natural Earth TopoJSON country shapes (`objects.countries`, `id` = ISO numeric).
When choosing daily content from these, favour well-known items so an average person has a fair chance (e.g. top ~300 people, big or capital cities), and skip religious founders, dictators/criminals as puzzle subjects.

## Quality bar
- Daily puzzle: same for everyone on a given date, numbered with `A.day()`. Also a Practice/endless mode where it makes sense (random content, no stats).
- Easy to start, satisfying to master. A first-time player should understand it within 10 seconds of the how-to.
- Must fit a phone screen (390 x 700, below the 56px top bar) without page scrolling during play, and look good on desktop. Touch and keyboard both work.
- Feedback on every action: tile flips, gentle pops, shakes on invalid input, clear colour states using `--good --near --bad`. Respect reduced motion (site.css handles global reduction).
- Accessible: buttons are `<button>`, inputs have labels, visible focus, colour is never the only signal where it matters (add text/symbols).
- Share text: game name, number, a compact emoji or symbol summary, no spoilers. Example: `Pinpoint No. 344  412/500\n🟩🟩🟨🟩⬜`.
- Facts must be right. If you write content (events, clues, categories), only include things you are sure of; when unsure, leave it out. Never invent.

## Hard technical rules
- No requests to other websites. No CDNs. Only files under the site root.
- No `alert`, `confirm`, `prompt`, `window.open`, `eval`.
- Wrap localStorage use through `A.get`/`A.set` or `A.saveState`/`A.loadState`.
- Escape any data inserted as HTML with `A.esc`.

## Test (required before you finish)
1. Serve the site: `cd /home/claude/site && python3 -m http.server PORT` in the background (use the port in your task).
2. Write a Playwright script at `/home/claude/tests/<slug>.py` (create the folder) that opens `http://localhost:PORT/games/<slug>/index.html` at 390x700, collects `pageerror` and console errors (must be 0), plays the daily to the end through the real UI (clicking/typing, you may read internals via a `window.__test` hook you expose), checks the results card opened, reloads and checks the finished state is restored, then plays one practice round if you have one. Also open it once at 1280x800.
3. Take screenshots of the play screen and the results card (`/home/claude/tests/<slug>-play.png`, `-results.png`) and look at them with the Read tool. Fix what looks wrong. Rerun once. Stop the server you started.

## Final reply (under 150 words)
What you built, content size, how a win/score works, test result, any limitation.
