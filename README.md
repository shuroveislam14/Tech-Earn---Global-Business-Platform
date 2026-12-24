# Tech Earn — GitHub + Vercel source package

This is the consolidated source package based on the uploaded Tech Earn v9 User App and Admin Panel. Existing UI files are preserved; exact uploaded copies are also stored under `legacy-originals/`.

## Important status
This is a **migration/source package**, not a claim that every feature is production-complete. `docs/FEATURE-MIGRATION-STATUS.md` lists known legacy local/demo workflows and the release gates. `config/routes.json` distinguishes routes already present from pages still to be migrated. Do not delete the old files until each replacement page is implemented and tested.

## Hosting
Use one GitHub repository connected to one Vercel project. Framework preset: **Other**. Vercel runs static files and `/api/*` serverless functions. GitHub Pages is not suitable for this API-backed setup.

## Required services
- PostgreSQL (e.g. Neon): user/admin accounts, password hashes, sessions and authoritative ledger.
- Firebase Realtime Database: server-side realtime application data only.
- Email provider (Resend): password recovery email delivery.

Firebase Authentication, Firebase Storage and Firebase Hosting are not used.

## Environment variables
Copy `.env.example` into Vercel Project → Settings → Environment Variables. Set real values for `DATABASE_URL`, `FIREBASE_DATABASE_URL`, `FIREBASE_SERVICE_ACCOUNT_BASE64`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `SESSION_SECRET`, and `APP_ORIGIN`. Configure `RESEND_API_KEY` and `MAIL_FROM` for email recovery. Never commit secrets or service-account JSON to GitHub.

## Firebase Rules
Publish `firebase-rules.json` in Realtime Database Rules. The rules deny direct client access; Vercel API uses Firebase Admin SDK server-side.

## GitHub upload
1. Download and extract this ZIP.
2. Create a backup branch in the existing repository (for example `backup-before-route-migration`).
3. Upload the contents of `Tech-Earn-GitHub-Upload/` to the repository root, preserving folders.
4. Do not upload `.env`, `node_modules`, `.vercel`, or any Firebase service-account private key.
5. Connect the repository to Vercel and add environment variables.
6. Deploy a Preview first. Check `/api/health`, `/`, `/app`, `/admin`, login, registration, recovery and user data isolation.

## Existing URLs
- `/` — current supplied index source (preserved; verify whether this is intended as the final public landing page before changing it).
- `/app` — existing User App source (`user.html`).
- `/admin` — existing Admin Panel source (`admin.html`).
- `/reset-password` and `/admin-reset-password` — password reset pages.

The complete intended route inventory is in `config/routes.json`. Routes marked `planned_user_pages` or `planned_admin_pages` are not yet implemented as independent pages. Migrate each screen from the legacy UI into its own route without changing its design before announcing it as available.

## Local checks
- Install Node.js 20+.
- Run `npm install`.
- Run `npm run check` (API JavaScript syntax parse only).
- Run `npm run dev` for Vercel local development.

A syntax check is not an integration/security test. Test all flows in Vercel Preview before production.
