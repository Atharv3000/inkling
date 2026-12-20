# Inkling

Live at **https://atharv3000.github.io/inkling/**

Daily puzzles about history, geography, science and words. It's a plain static website (HTML, CSS and JavaScript, no build step), so any static host can serve it.

## 1. Publish the site

Pick one host. All are free for a site this size.

- **Netlify:** sign in at app.netlify.com, open "Add new site", choose "Deploy manually" and drag this whole folder onto the page.
- **Cloudflare Pages:** dash.cloudflare.com > Workers & Pages > Create > Pages > "Upload assets", then upload this folder.
- **GitHub Pages:** push this folder to a repository, then Settings > Pages > deploy from the main branch.

Then add your own domain in the host's settings if you have one.

The site works fully at this point. Progress is saved in each player's browser.

## 2. Turn on accounts, Google sign-in and leaderboards (optional, about 20 minutes)

Accounts let players keep streaks across devices, log in with email or Google, and appear on the leaderboards. Follow `SETUP-ACCOUNTS.md` step by step. In short: create a free Supabase project, run `supabase/schema.sql` in its SQL editor, set your site's address in its URL settings, paste the project URL and anon key into `assets/config.js`, and (for Google) create an OAuth client in Google Cloud and paste its ID and secret into Supabase.

Until then the site works fully in guest mode: progress is saved in each player's browser, and the leaderboards page explains that they switch on with accounts.

## Before you launch

- **Link previews.** Every page has preview tags pointing at `https://atharv3000.github.io/inkling/` and the share image `assets/brand/og.png`. If you move to your own domain, find-and-replace that address across the HTML files (and `404.html`).
- **App icon and offline play.** `manifest.webmanifest`, the icons in `assets/brand/` and `sw.js` let players add Inkling to their home screen and keep playing on a patchy connection. Nothing to set up. If you change fonts, data or maps, bump `VERSION` at the top of `sw.js` so returning players get the new files.
- **Your name and logo.** The name lives in `A.name` in `assets/site.js`, page titles and `manifest.webmanifest`. The logo is `assets/brand/icon.svg`.

## 3. Ads (optional)

When you're approved by an ad network such as Google AdSense, paste its site-wide script tag into the `<head>` of `index.html` and of each page in `games/*/index.html`, `about/` and `account/`. Good places for a unit are under the "Today's four" row on the home page, and the results card, which is built by `Inkling.results` in `assets/site.js`.

## Structure

```
index.html            home page: today's four, every game by subject, progress for the day
stats/                your stats: totals, activity grid, every game's record
leaderboards/         daily top scores per game, most solved, longest streaks
archive/              every past puzzle for every game, on a calendar (?day=N on any game page)
games/<slug>/         one folder per game
account/              log in, create account, your stats
about/                about, data sources and licences, privacy
assets/site.css       the shared design system
assets/site.js        shared code: header, title cards, stats, streaks, results, sharing, accounts
assets/config.js      your Supabase keys (empty = accounts off)
assets/data/          countries, cities, people, events and map shapes
assets/vendor/        d3, topojson-client and supabase-js, served locally
supabase/schema.sql   database tables, security rules and leaderboard functions (safe to re-run)
SETUP-ACCOUNTS.md     step-by-step: Supabase, Google sign-in, email
docs/dev/CONTRACT.md  the rules every game follows, for adding new games
docs/dev/*.md         the quality bar, hints (A.hint) and archive rules every game meets
```

## Adding a game

Add an entry to `A.GAMES` and an icon to `I` in `assets/site.js` (icons are 64x64 SVG drawn in black and white: class `w` fills white, `k` fills black, strokes are 3px), create `games/<slug>/index.html` following the briefs in `docs/dev/`, and it appears on the home page.

## Licences

The puzzle data comes from Pantheon (CC BY-SA 4.0), mledoze/countries (ODbL), GeoNames (CC BY 4.0), country-json (MIT) and Natural Earth (public domain). Keep the credits on the About page. Share-alike licences (CC BY-SA, ODbL) apply to the data files in `assets/data/`, not to your code or design.
