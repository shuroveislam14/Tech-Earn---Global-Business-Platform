# Feature migration status — read before production

This package preserves the supplied legacy UI and the previously assembled Vercel/Firebase-RTDB/SQL authentication foundation. It does NOT certify every screen as a completed server-backed feature.

Known remaining migration work from the supplied legacy source:
- Some wallet, deposit/withdrawal, project, notification, media, and admin settings actions still use localStorage or local/demo save behaviour.
- Some user-facing feature icons/tiles do not yet have independent implemented page modules.
- User-specific referral, target, reward, and ledger calculations must be enforced in PostgreSQL/server transactions, not trusted to browser state.
- Referral uniqueness, immutable referrer assignment, 5-task qualification, reward idempotency, and one-active-session rules require integration tests.
- Existing Firebase Authentication users are not automatically migrated to the SQL password-hash database. Plan verified password reset/migration before disabling old login.

Release gate:
1. Compare every existing screen against the original screenshots/source; no visual changes without approval.
2. Move each completed module to its own URL and verify browser Back/deep links.
3. Test two separate user accounts and prove data isolation at the API layer.
4. Test duplicate registration, referral attribution, session revocation, password recovery, and admin authorization.
5. Test financial operations with an append-only ledger and idempotency keys before accepting real funds.
6. Deploy to Vercel Preview and run mobile-device checks before Production.
