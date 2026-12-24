# Tech Earn repository map

## Runtime architecture
- GitHub: single source repository for the complete platform.
- Vercel: one project, static HTML/CSS/JS plus `/api/*` serverless functions.
- PostgreSQL (Neon-compatible): credentials, password hashes, sessions, referral ownership and authoritative financial ledger.
- Firebase Realtime Database: server-mediated realtime app data only. No Firebase Auth, Storage or Hosting.
- PWA: cache static shell/assets only; never cache API, credentials, balances or personal data.

## Existing UI preservation
`index.html`, `user.html`, and `admin.html` are the supplied legacy UI sources. `legacy-originals/` keeps exact copies of the uploaded originals for comparison/rollback. Do not redesign or overwrite these files without a reviewed migration diff.

## Page migration rule
`config/routes.json` separates already-present routes from planned page routes. Planned routes are an implementation inventory, not fake pages. A route becomes production-ready only after its existing UI module is moved without visual changes, receives its own URL, and is connected to its server API and per-user authorization checks.

## Language architecture
`config/locales/bn.json` is the default Bengali dictionary; `en.json` is the second locale. Add future languages as another JSON dictionary using the same keys. Do not duplicate business logic per language. Persist the selected language in the authenticated user's preferences on the server; local storage may be used only as a non-sensitive display preference cache.
