# Tech Earn v10 Deployment Checklist

- [ ] Upload the Website ZIP contents to the GitHub repository root (do not upload the ZIP as a nested ZIP).
- [ ] Confirm `api/te.js`, `assets/te-firebase.js`, `te-auth-guard.js`, `database.rules.json`, `vercel.json`, `manifest.json` and `sw.js` are present.
- [ ] Configure `FIREBASE_SERVICE_ACCOUNT` and `ADMIN_DEVICE_KEY` in Vercel Environment Variables.
- [ ] Redeploy after adding environment variables.
- [ ] Enable Firebase Authentication Email/Password.
- [ ] Add the production Vercel domain to Firebase Authorized Domains.
- [ ] Publish `database.rules.json` in Realtime Database Rules.
- [ ] If the database is new, initialize `site`, `appMeta` and `public` from `firebase-initial-data.json`. Do not import this over an existing production database without backup.
- [ ] Open `/register` and create a test user with no referral.
- [ ] Confirm registration creates `users/{uid}`, `wallets/{uid}`, and `refcodes/{code}`.
- [ ] Create a second test user from `/register?ref=THE_FIRST_USER_CODE`; confirm `uplineUid` is the first UID and `referrals/{firstUid}/{secondUid}` exists.
- [ ] Sign out and try opening `/home`, `/wallet`, `/profile` and `/referral`; each must redirect to `/login`.
- [ ] Sign in and confirm each private page loads.
- [ ] Open `/admin` on the private phone, enter the configured Admin Device Key once, and confirm the dashboard loads.
- [ ] Test Admin block/unblock, website notice update, submission decision and withdrawal decision using test data only.
- [ ] Install `/app` and `/admin` from Chrome on mobile.
- [ ] Test offline fallback, update after redeploy, and a second device.
- [ ] Configure Firebase App Check, backups, monitoring, API rate limits and production payment integrations before public launch.
