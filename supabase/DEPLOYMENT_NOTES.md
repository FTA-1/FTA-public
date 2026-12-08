# FTA Supabase security deployment notes

The `verify-purchase` Edge Function is already deployed in Supabase, as confirmed by the project owner. This review branch contains a revised source version; its latest founder-UID restriction is **not yet deployed**. Do not treat branch source and the live deployed function as identical until the revised function is explicitly deployed and tested.

## Required deployment order

1. Confirm the Supabase project ref is `vgsacqpxoejjolftqgod`.
2. Compare the review-branch `functions/verify-purchase` with the currently deployed function. The founder UID restriction in this branch is a pending change and requires explicit deployment approval.
3. The existing `protect_tier()` UPDATE trigger rejected the authenticated UPDATE simulation. The separate authenticated INSERT simulation **accepted an Ultimate profile**, exposing a real gap in the current INSERT controls.
4. This branch now includes `migrations/20261209000000_protect_profile_entitlement_insert.sql`. It adds a BEFORE INSERT trigger that rejects non-free tier or non-null expiry values for ordinary authenticated callers while allowing trusted server-side roles. This migration is review-only and **has not been applied to Supabase**. Review its interaction with the project's actual auth-user profile creation trigger before deployment.
5. After explicit approval, apply the migration to the intended Supabase project, then rerun the authenticated INSERT test using a disposable/free test account. Expected result: the attempt to insert `ultimate` is rejected. Also verify normal signup creates a Free profile and verified purchases still update entitlements through the service role.
6. Publish the matching frontend only after the backend verifier and entitlement rules have been confirmed.
7. Test sign-up, sign-in, sign-out, cloud sync, purchase, restore, expiry, cancellation, refund and account deletion before any production rollout.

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
- Confirm Pro/Ultimate with missing or expired expiry resolve to Free; the only approved perpetual Ultimate exception is founder UID `48e1a0ba-3f0c-4a2c-98ce-60b14614f6c4`; Lifetime entitlements remain non-expiring only when represented by an approved server-side profile record.
- Confirm founder entitlement for `wassermangerrit@gmail.com` is not modified by deployment.
- Confirm another tester's existing expiry remains unchanged.
- Confirm direct URLs for all premium dashboards deny access when authentication or entitlement checks fail.
- Confirm account deletion removes the auth user, profile and synced journal data.
- Review Google Play Data safety and privacy disclosures against actual data flows before release.
