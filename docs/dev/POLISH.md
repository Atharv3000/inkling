# Polish pass brief (read CONTRACT.md first; it still applies)

The site's shared look was just redone (assets/site.css, assets/site.js). The owner's feedback on the games: they "look too AI", and the games in general need to be better. Your job is to make each of your games feel like a finished, hand-made daily game that people want to come back to. Work only inside your own `games/<slug>/` folders. Do not edit assets/site.css, assets/site.js, assets/data/* or other games. If you need a shared change or find a data error, put it in your report.

## The look, in one paragraph
White page, black ink, one flat colour per game (`var(--game)`), Zilla Slab for headings and big numbers (`var(--display)`), Libre Franklin for everything else (`var(--body)`). Primary actions are solid black pills: `<button class="btn primary">`. Secondary actions are outlined pills: `<button class="btn">`. Smaller: add `small`. Dark mode must keep working (use the CSS variables, never hard-code #fff/#000 for page surfaces). Game icons: `A.icon(slug)` or `A.badge(slug, "xs"|"sm"|""|"lg")` if you want one.

## Remove these "generated" tells wherever they appear in your game
- ALL-CAPS labels or letter-spaced small caps (e.g. "DAILY", "PRACTICE", "ROUND 2"). Use sentence case. (Answer tiles in word games may stay upper case: that is the game, not a label.)
- Meta strings joined with middle dots ("No. 344 · Thursday, December 10"). The splash already shows the date. A plain "No. 344", or a mode word like "Practice", is enough; or drop the line if it adds nothing.
- Arrows appended to button text ("Next →"), emoji in UI, decorative gradients, soft grey card shadows, cards that lift on hover, fade-up entrance on everything.
- Vague or chatty copy. Buttons say exactly what happens ("Check order", "Next city", "See results"). Errors say what went wrong and what to do.

## Make the game itself better (this matters most)
Play each of your games start to finish several times (daily and practice, win and lose, phone 390x700 and desktop 1280x800, light and dark). Then fix and improve, in roughly this order:
1. Anything broken, confusing or unfair: unclear rules, ambiguous answers, input that rejects reasonable spellings, a layout that scrolls during core play on a phone, overlapping toasts or popups, tap targets under 40px, text that overflows.
2. Feel: every action gets clear, quick feedback that shows what changed (a tile flip, a correct answer locking in with the game colour, a wrong answer shaking, a score counting up, a map zooming to the answer). One orchestrated moment at the end of a game beats scattered effects. Respect prefers-reduced-motion.
3. The end of a game: the results modal (A.results) should include a compact visual recap of how this player's game went (e.g. the rows of guesses, the map with their pins, the order they chose), plus the share text. Share text: short, spoiler-free, includes the game name and "No. N", uses simple squares/symbols, and ends with nothing else (no URL unless the game already had one).
4. Depth: one well-chosen addition per game if it clearly helps (e.g. a hint that costs points, a "learn more" fact after each answer, harder practice levels, a streak-friendly easy mode). Don't add clutter. Facts you add must be correct; if unsure, leave it out.
5. How to play (A.help): short, scannable, with a tiny worked example. Sentence case headings.

## Rules that still hold
- No outside requests, no CDNs, no alert/confirm/prompt/window.open/eval. Escape user-visible data with A.esc. Store via A.get/A.set/A.saveState. Record the daily result once with A.record.
- Daily puzzle via A.day() must stay the same puzzle for everyone on a given day (do not change the seeding/selection of today's puzzle in a way that changes puzzles already served; if you must, keep No. 344 and earlier as they were... in practice: don't change how the daily puzzle is chosen).
- Keep existing localStorage keys/state shape compatible, or migrate them, so returning players don't lose a game in progress or their stats.

## Testing (required)
A static server is already running at http://localhost:8090/ (serving /home/claude/site). Do not start or stop it. Update your existing test in /home/claude/tests/<slug>.py (python Playwright, headless chromium) so it plays the daily and a practice game through to results, at 390x700 and 1280x800, in light and dark, collects page errors and console errors (must be zero) and any request to a host other than localhost (must be zero), and checks the core play area fits a 390x700 screen without vertical scrolling. Save screenshots to /home/claude/tests/polish-<slug>-*.png and LOOK at them (use your Read tool on the PNGs) before you finish. Iterate until it looks right.

## Report (keep it under 250 words per game)
What you changed and why, anything you could not fix, any data errors you found, and the test result line.
