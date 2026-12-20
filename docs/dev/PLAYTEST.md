# Playtest pass brief

Inkling (window.Inkling, aliased A) is a daily puzzle site at /home/claude/site with 18 games. Each game already passes its tests. This pass is about how the games *feel* to a real person who has never seen them, mostly on a phone. Read CONTRACT.md, POLISH.md and ROUND2.md first: their rules still apply (shared files assets/site.js, assets/site.css and assets/data/* are off limits; report anything you'd change there).

## Play like a newcomer
For each of your games, play several full daily and practice games with Playwright at 390x700 (touch emulation on) and at 1280x800, taking screenshots at every step and LOOKING at them (Read tool). Before reading any code, write down what a first-time player would experience:
- The first 10 seconds: is it obvious what to do without opening How to play? Is the first action discoverable (drag vs tap, where to type)?
- Feedback: after every action, is it clear what happened and why? Are wrong answers explained, not just marked wrong?
- Pace: anything slow, fiddly, or too many taps? Waiting on animations? Moments where nothing happens?
- Difficulty: is today's puzzle fair for a casual player? Is the scoring understandable? Does a decent player usually "win"?
- The end: is there a satisfying moment, a clear score, an obvious next step (share, next game)?
- Text: any jargon, typos, overlong copy, labels that don't match what they do, truncated or overlapping text at 390px, anything in dark mode that's hard to read.
- Content: anything factually wrong, ambiguous, or too obscure.

## Then fix
Fix the most important problems you found, in order of how much they hurt a new player. Prefer simple, visible improvements (clearer first-step prompt, better feedback text, a missing affordance, fewer taps, a fairer difficulty curve, a nicer end moment) over new features. The site hasn't launched, so you may change how puzzles are chosen if it makes days fairer. Keep saved state compatible or migrate it safely.

## Done means
Your games' existing tests in /home/claude/tests/<slug>.py still pass (update them if behaviour deliberately changed). The server at http://localhost:8090/ is normally running; if it isn't, start `python3 -m http.server 8090` in /home/claude/site in the background and stop it when you're done. Report, per game, in under 120 words: the 2-4 biggest problems you found as a newcomer and what you changed, plus anything you left for later.
