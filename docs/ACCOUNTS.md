# Accounts: Google and GitHub sign-in

Eigen is a static site on GitHub Pages, so sign-in and the database live in
[Supabase](https://supabase.com) (free tier): Supabase Auth handles Google and
GitHub sign-in, and a Postgres database holds each person's profile and
reading record. **No passwords are stored anywhere**: Google or GitHub confirm
who the person is.

Until the two repository variables below are set, the site works exactly as
before: no Sign in link, progress kept in the browser.

## What is stored

| Table | Holds | Who can read it |
| --- | --- | --- |
| `auth.users` (Supabase) | email, provider, sign-in times | Supabase only |
| `public.profiles` | name, picture, provider, join date | the person themselves |
| `public.progress` | the reading record (lessons, practice, checks, marks, days) as JSON | the person themselves |

Row-level security in `supabase/migrations/0001_accounts.sql` limits every row
to its owner. The site uses only the public *anon* key, which is safe in the
browser because of those rules. The *service role* key must never go in the
repo or the site.

## One-time setup (owner of the repo)

1. **Create the Supabase project.** Sign up at supabase.com, New project, pick a
   region near your readers (Mumbai for India). Note the *Project URL*
   (Project Settings -> API).
2. **Create the tables.** SQL Editor -> New query -> paste
   `supabase/migrations/0001_accounts.sql` -> Run.
3. **Set the site address.** Authentication -> URL Configuration:
   - Site URL: `https://lohit-swarna.github.io/eigen/`
   - Redirect URLs: add `https://lohit-swarna.github.io/eigen/**`
     and, for local work, `http://localhost:5173/**`
4. **GitHub sign-in.** On GitHub: Settings -> Developer settings -> OAuth Apps
   -> New OAuth App.
   - Homepage URL: the site address above
   - Authorization callback URL: `https://<project-ref>.supabase.co/auth/v1/callback`
     (Supabase shows it under Authentication -> Sign In / Providers -> GitHub)
   - Copy the Client ID, generate a Client secret, paste both into Supabase's
     GitHub provider and switch it on.
5. **Google sign-in.** In Google Cloud Console: create a project, OAuth consent
   screen (External, app name Eigen, your support email), then
   Credentials -> Create credentials -> OAuth client ID -> Web application.
   - Authorized JavaScript origins: `https://lohit-swarna.github.io`
   - Authorized redirect URIs: the same Supabase callback URL as above
   - Paste the Client ID and secret into Supabase's Google provider and switch it on.
6. **Turn it on in the site.** In the GitHub repo: Settings -> Secrets and
   variables -> Actions -> Variables -> New repository variable:
   - `SUPABASE_URL` = the Project URL
   - `SUPABASE_ANON_KEY` = the anon public key (Project Settings -> API)
   Then re-run the latest deploy (Actions -> Build and deploy -> Re-run) or push.

## Locally

Create `.env.local` (git-ignored) with `VITE_SUPABASE_URL=...` and
`VITE_SUPABASE_ANON_KEY=...`, then `npm run dev`.

## How it works in the code

- `src/lib/account/client.ts` makes the Supabase client only when both
  variables exist (`accountsEnabled`).
- `src/lib/account/store.ts` signs in with `signInWithOAuth` (PKCE flow),
  returns the reader to the page they started from, and on sign-in merges the
  browser's record with the saved one (`merge.ts`: nothing either side has done
  is lost), then saves changes 1.5 s after they happen.
- `src/pages/AccountPage.tsx` is `#/account`: sign-in buttons, or the reader's
  name, counts, sync state and Sign out.

## Free lessons, then sign-in

`FREE_LESSONS` in `src/lib/access.ts` (now 2) sets how many lessons a visitor can open before
`LessonGate` asks them to sign in. Lessons they already opened stay open. Signed-in readers see
everything; with accounts switched off, everything is open. This is a gate in the browser, not
security: the lessons are part of the static site, so a determined visitor could get around it.
