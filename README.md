# Tech Earn v10 — Website + User App + Admin App

## Included
- Responsive public website and the existing multi-page website pages.
- Required Firebase Authentication for every private page.
- Mobile User App: `/app` or `/user-app.html`.
- Private Admin App: `/admin` or `/admin-app.html` (no public login/register screen; first device pairing uses a private server key).
- Firebase Realtime Database integration and secure server API at `/api/te`.
- Referral registration binding: a successful registration stores one immutable `uplineUid`; referral code is reserved server-side.
- PWA manifests, service worker, icons, version metadata and update notes.

## 1. GitHub / Vercel
Upload the complete contents of this ZIP to the root of the GitHub repository. Keep `api/`, `assets/`, `icons/` and `.github/` folders in their paths. Deploy the repository in Vercel.

Vercel Environment Variables:
1. `FIREBASE_SERVICE_ACCOUNT` — complete Firebase service-account JSON (one-line JSON value).
2. `ADMIN_DEVICE_KEY` — a long random private secret used only to pair the private Admin App device.

Never place either secret in HTML, JavaScript, GitHub or the public Firebase config. Redeploy after setting the variables.

## 2. Firebase Console
- Authentication > Sign-in method: enable **Email/Password**.
- Authentication > Settings > Authorized domains: add the deployed domain, e.g. `tech-earn.vercel.app`.
- Realtime Database: import/publish `database.rules.json`.
- Project Settings > Service Accounts: create a private service-account key and store it only in Vercel as `FIREBASE_SERVICE_ACCOUNT`.
- Ensure the Firebase project and database URL match `assets/te-firebase.js` and `api/te.js`.

## 3. Admin App first-time device authorization
Open `/admin` on the private phone. The first launch asks for the `ADMIN_DEVICE_KEY` configured in Vercel. This is a one-time device authorization, not an Admin Login/Register page. After Firebase custom-token sign-in, Firebase persists the session and the Admin Dashboard opens directly. Do not share the key. If the device session is cleared, authorize it again.

## 4. User registration and login
- User signs up with a Bangladesh mobile number and password.
- Firebase Email/Password Auth uses an internal mobile-based alias (`mobile@users.techearn.app`).
- After Firebase account creation, `/api/te` verifies the ID token and creates the user profile, wallet and unique referral code.
- If a referral code is present and valid, its owner becomes the permanent Upline. A user cannot set or change the Upline from the client.
- Login is accepted only if both Firebase Authentication and the server-side user profile are valid.
- Every private page loads `te-auth-guard.js`, which checks the Firebase session and server profile before revealing the page.

## 5. Mobile installation
- Website PWA: open the domain in Chrome > menu > Install app / Add to Home screen.
- User App: open `/app`, then Chrome > Install app / Add to Home screen.
- Admin App: open `/admin`, authorize the private device once, then install it from Chrome.

## 6. Updates / Changelog
Current release: `10.0.0`. Admin Website Control updates are stored in `site` and `appMeta`. For code releases, update the version in the manifests, service worker cache name and app footer, then deploy a new Vercel build. Existing users receive the updated app assets when the service worker refreshes.

## Important limitations to complete before production payments
- The current mobile-based Firebase alias is not a deliverable email address. Password reset by email is not enabled for these alias accounts; implement Firebase Phone Authentication (SMS OTP) or a verified recovery-email flow before relying on self-service password reset.
- Deposit, premium purchase, commission, job approval, recharge fulfillment and push notifications require their respective payment/provider integrations and additional server actions. Do not treat placeholder pages as a live payment processor.
- Configure Firebase App Check, production monitoring, rate limiting and backups before public launch.
- The existing site includes legacy feature pages. Authentication is enforced, but each feature's final live workflow must be connected and tested before announcing it as operational.
