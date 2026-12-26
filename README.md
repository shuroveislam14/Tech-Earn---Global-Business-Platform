# Tech Earn
## আপলোড
তিনটি ZIP-ই খুলে সব ফাইল একই রিপোর মূল জায়গায় রাখুন। `api/te.js` ও `.github/dependabot.yml` ফোল্ডারসহ থাকতে হবে (ফোনে: Add file > Create new file > পুরো পথ লিখে কোড পেস্ট)।
## Firebase
1. Authentication: Email/Password চালু; Settings > Authorized domains-এ tech-earn.vercel.app।
2. Realtime Database > Rules: পুরোনো rules কপি রেখে database.rules.json পেস্ট করে Publish।
3. Authentication > Add user দিয়ে অ্যাডমিন বানান, তারপর Database-এ `admins/<UID>` = true।
## Vercel
FIREBASE_SERVICE_ACCOUNT = service account JSON-এর পুরো লেখা, তারপর Redeploy। এই key কখনো GitHub-এ দেবেন না।
## অ্যাপ ইনস্টল (Chrome মেনু > Add to Home screen / Install app)
- ইউজার: /login
- অ্যাডমিন: /admin
ওয়েবসাইটের লেখা বদলাতে আগে অ্যাডমিন অ্যাকাউন্টে লগইন করে /website-admin খুলুন।
