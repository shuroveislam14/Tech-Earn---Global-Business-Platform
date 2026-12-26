# Tech Earn Changelog

## v10.0.0 — 2026-12-26
- Replaced local-only login/register flow with Firebase Email/Password Authentication and server-verified profile creation.
- Added strict server-verified authentication guard for private website pages.
- Added permanent Upline binding from valid referral code at successful registration.
- Added server-generated unique referral codes and per-user wallet initialization.
- Added Admin device authorization without a public Admin Login/Register page.
- Added Admin API for user status, wallet credit, withdrawal decisions, job submission decisions and website settings.
- Tightened Realtime Database rules: client cannot directly change user profile, wallet, referral, withdrawal or admin records.
- Added mobile PWA manifests, icons, service worker, app version metadata and update note.
- Added separate User App and Admin App entrypoints.

## Known items before public launch
- Phone OTP / verified recovery email is required for secure self-service password reset.
- Deposit gateway, premium purchase, referral commissions, recharge fulfillment, job creation/approval automation and FCM push delivery still need provider/business-rule implementation and end-to-end testing.
- Configure Firebase App Check, rate limiting, monitoring, database backups and service-account least-privilege access.
