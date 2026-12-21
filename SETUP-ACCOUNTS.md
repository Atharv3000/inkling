# Switching on accounts, Google sign-in and leaderboards

Inkling uses Supabase (free tier is plenty) for accounts, synced stats and leaderboards. Google sign-in goes through Supabase too. Allow about 20 minutes. You need the address your site is published at, for example `https://almanac.example.com`. Below, replace that with yours.

## 1. Create the Supabase project

1. Go to supabase.com, sign up, and choose **New project**. Pick any name and a region near your players. Save the database password somewhere safe (you won't need it for this guide).
2. When the project is ready, open **SQL Editor**, choose **New query**, paste the whole of `supabase/schema.sql`, and press **Run**. You should see "Success. No rows returned". (Running it again later is safe; it updates the functions.)

## 2. Tell Supabase where your site lives

1. Open **Authentication > URL Configuration**.
2. Set **Site URL** to `https://almanac.example.com`.
3. Under **Redirect URLs**, add `https://almanac.example.com/**` and save.

## 3. Put the keys into the site

1. Open **Project Settings > API Keys** (on older dashboards: **Project Settings > API**).
2. Copy the **Project URL** (looks like `https://abcdefghijk.supabase.co`) and the **anon / publishable** key.
3. Paste them into `assets/config.js`:

```js
window.ALMANAC_CONFIG = {
  supabaseUrl: "https://abcdefghijk.supabase.co",
  supabaseAnonKey: "eyJhbGciOi...",
  googleSignIn: true
};
```

The anon key is designed to be public. The rules in `schema.sql` only let each player read and write their own results; leaderboards only ever show usernames and scores. Never paste the **service_role** / secret key into the site.

Upload the site again. Email sign-up, log-in, stats sync and leaderboards now work.

## 4. Add "Continue with Google"

You need a Google Cloud project to get a login key (an OAuth client).

1. In Supabase, open **Authentication > Sign In / Providers > Google**. Copy the **Callback URL** shown there. It looks like `https://abcdefghijk.supabase.co/auth/v1/callback`. Leave this tab open.
2. Go to console.cloud.google.com and create a project (top bar > project picker > **New project**), named e.g. "Inkling".
3. Open **Google Auth Platform** (search for it in the top bar). Choose **Get started** and fill in:
   - App name: `Inkling`, user support email: yours.
   - Audience: **External**.
   - Contact email: yours. Accept the policy and create.
4. Still in Google Auth Platform, open **Branding** and under **Authorized domains** add your site's domain (e.g. `example.com`) and `supabase.co`. Save.
5. Open **Clients > Create client**:
   - Application type: **Web application**, name: `Inkling web`.
   - **Authorized JavaScript origins**: `https://almanac.example.com`
   - **Authorized redirect URIs**: the Supabase Callback URL from step 1.
   - Create, then copy the **Client ID** and **Client secret**.
6. Open **Audience** and press **Publish app** so anyone (not just test users) can sign in. Inkling only asks for name and email, so Google doesn't require a review.
7. Back in Supabase (**Authentication > Sign In / Providers > Google**): switch it on, paste the Client ID and Client secret, and save.
8. Paste the same Client ID into `assets/config.js` as `googleClientId`. The Account page then uses Google's own button, which signs players in without leaving your site, so Google's screen names your site instead of the Supabase project address. (Google only shows your app's *name* once it passes Google's brand verification; until then it shows the domain.) Leave `googleClientId` empty to use the plain redirect sign-in.

Try it: open your site's Account page and press **Continue with Google**. New Google players get a username like `player_1a2b3c4d`, which they can change on the Account page.

## 5. Before you launch

- **Email**: Supabase's built-in email sender is limited to a few messages an hour. Connect your own sender (Resend, Postmark, Amazon SES...) under **Authentication > Emails > SMTP Settings** so confirmation and password-reset emails always arrive.
- **Confirm email**: on by default. Players must click a link before their first log-in. To skip that, turn off **Confirm email** under **Authentication > Sign In / Providers > Email**.
- **Usernames**: players pick one when they sign up with email. Google players can set theirs on the Account page.

## If something doesn't work

- "Google sign-in isn't switched on for this site yet": step 4.7 isn't saved, or `googleSignIn` is true before Google is set up.
- Google shows "redirect_uri_mismatch": the redirect URI in step 4.5 must match Supabase's Callback URL exactly.
- After logging in you land on the wrong site: check the Site URL and Redirect URLs in step 2.
- Leaderboards say they "switch on with accounts": `assets/config.js` on the live site still has empty keys.
