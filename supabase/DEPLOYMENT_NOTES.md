# FTA Supabase security deployment notes

These files are staged for review only. They have **not** been deployed to Supabase.

## Required deployment order

1. Confirm the Supabase project ref is `vgsacqpxoejjolftqgod`.
2. Review and apply `migrations/20261208000000_age_eligibility.sql`.
3. Deploy `functions/verify-age`.
4. Deploy the updated `functions/verify-purchase`.
5. Publish the matching frontend, `age-guard.js` and guarded standalone feature pages only after both Edge Functions and the migration are confirmed live.
6. Test age gating, RLS, purchase verification, restore, account deletion and existing founder entitlements before any production rollout.

Do not enable automatic production deployment from GitHub for this review branch.

## Required existing Supabase secrets

The functions use the same server-side environment variable names already used by the deployed purchase verifier:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEYS` or `SUPABASE_ANON_KEY`
- `SUPABASE_SECRET_KEYS` or `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` (purchase verifier only)

Do not put secret values in this repository or in client-side code.

## Age assessment design and limitation

The user submits a date of birth to the authenticated `verify-age` function. The server calculates whether the user is at least 21 and does not write the date of birth to the database. The database stores only the eligibility result, assessment timestamp, self-declaration method, policy version and consent timestamp.

This is a truthful self-declaration gate, **not independent proof of age or identity**. A person can misstate a date of birth. Do not describe this implementation as identity-verified age assurance.

## Validation before production

- Confirm the new table has RLS enabled and no client policies.
- Confirm `is_age_eligible()` returns false for accounts without a true eligibility row.
- Confirm unauthorised users cannot select/update profiles or trades.
- Confirm ineligible users cannot call `verify-purchase` successfully and no `play_purchases` row or tier change is written.
- Confirm eligible users can sync their own profile and trades.
- Confirm direct URLs for the BTC dashboard, XAU dashboard and Founder's Season page redirect unverified users to the main app gate.
- Confirm Pro/Ultimate with missing or expired expiry resolve to Free; Lifetime with null expiry remains Lifetime.
- Confirm founder entitlement for `wassermangerrit@gmail.com` is not modified by this migration.
- Confirm another tester's existing expiry remains unchanged.
- Confirm account deletion also removes the age eligibility row through the auth-user foreign-key cascade.
- Update Google Play Console Data safety declarations to reflect transient DOB processing and stored age-eligibility/consent metadata before release.
