# Supabase sync: migration and rollback plan

Scope: merging the `supabase-sync` branch (account + cloud sync) to `main` and
deploying it. Nothing here deletes or converts existing data.

## What changes

1. Database (already applied to the Supabase project):
   `public.user_state(user_id, section, data, updated_at)` with row level
   security. Each signed-in user can only read/write/delete rows where
   `auth.uid() = user_id`. Anonymous (signed-out) access: none.
   Migration SQL: `supabase/migrations/001_user_state.sql`.
2. Frontend (this branch): optional "Account and sync" card in Settings,
   password-reset by email, merge-based sync. Signed-out behavior is
   byte-for-byte the old behavior: everything stays in localStorage.

## Migration steps (in order)

1. Confirm the migration SQL has run (table exists, RLS on, 4 policies).
2. Merge `supabase-sync` into `main`.
3. Cloudflare Pages: manual "Retry deployment" on the skipped `main`
   deployment (automatic deployments stay off).
4. Verify production: signed-out app unchanged; create account; sync between
   two devices; forgot-password email arrives and resets.

No data migration is needed: the live app stores progress only in the browser's
localStorage, and that is untouched. The first sign-in merges local progress
into the cloud copy.

## Rollback

- Frontend: Cloudflare Pages keeps every deployment. Roll back by promoting
  the previous production deployment (commit f0077e7) — a click, no rebuild.
  Because the app is local-first, the rolled-back app still works and every
  user's local progress is intact.
- Database: no rollback needed. `user_state` is additive; the old frontend
  never touches it. Leaving it in place costs nothing and keeps any synced
  progress for the next attempt. If it ever had to be removed:
  `drop table public.user_state;` (only after the frontend rollback).
- User accounts: unaffected by a frontend rollback; sign-in simply is not
  offered by the old UI.

## Adding a future Life OS section (personal, business, content, career)

- Simplest path: store it as another row in `user_state` with a new `section`
  value. No schema change, RLS already covers it.
- If a section needs relational queries: new table, copied from
  `001_user_state.sql`, same four policies (`auth.uid() = user_id` on every
  operation, nothing granted to anon). Learning's table and code are not
  touched, so Learning cannot break.
