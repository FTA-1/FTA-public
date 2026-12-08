# FTA Supabase security deployment notes

These files are staged for review only. They have **not** been deployed to Supabase.

## Required deployment order

1. Confirm the Supabase project ref is `vgsacqpxoejjolftqgod`.
2. Review the updated `functions/verify-purchase` against the currently deployed verifier and run the Google Play license-tester matrix.
3. Confirm the `protect_tier()` trigger and purchase-table RLS remain enabled and reject client-side tier escalation.
4. Publish the matching frontend only after the backend verifier and entitlement rules have been confirmed.
5. Test sign-up, sign-in, sign-out, cloud sync, purchase, restore, expiry, cancellation, refund and account deletion before any production rollout.

Do not enable automatic production deployment from GitHub for this review branch.

## Required existing Supabase secrets

The purchase verifier uses the existing server-side environment variable names:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEYS` or `SUPABASE_ANON_KEY`
- `SUPABASE_SECRET_KEYS` or `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`

Do not put secret values in this repository or in client-side code.

## Age and audience

FTA is intended for adults aged 18 and older. This branch does not collect dates of birth or implement a custom age-verification endpoint. Configure Google Play's target audience and minor-access controls accurately in Play Console. These settings are separate from the IARC content rating and do not constitute an identity-verification system.

## Validation before production

- Confirm unauthorised users cannot select or update another user's profile or trades.
- Confirm purchase verification rejects invalid, expired, cancelled or mismatched purchases and does not write an entitlement on failure.
- Confirm purchase tokens cannot be linked to more than one account.
- Confirm Pro/Ultimate with missing or expired expiry resolve to Free; perpetual founder Ultimate and Lifetime entitlements remain non-expiring only when represented by an approved server-side profile record.
- Confirm founder entitlement for `wassermangerrit@gmail.com` is not modified by deployment.
- Confirm another tester's existing expiry remains unchanged.
- Confirm direct URLs for all premium dashboards deny access when authentication or entitlement checks fail.
- Confirm account deletion removes the auth user, profile and synced journal data.
- Review Google Play Data safety and privacy disclosures against actual data flows before release.
