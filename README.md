# Tech Earn সেটআপ
## ১. GitHub
ZIP-এর বাইরের সব ফাইল মূল জায়গায় আপলোড করুন। ফোনে `api` ফোল্ডার না গেলে: Add file > Create new file > নাম লিখুন `api/te.js` > কোড পেস্ট > Commit।
`package.json` ও `vercel.json` বদলাবে; আগেরগুলোর কপি রাখুন।
## ২. Firebase
- Authentication: Email/Password ও Anonymous চালু করুন।
- Realtime Database > Rules: আগের rules কপি করে রেখে `database.rules.json` পেস্ট করে Publish করুন।
- Project settings > Service accounts > Generate new private key।
- Authentication > Users > Add user: অ্যাডমিনের ইমেইল ও শক্ত পাসওয়ার্ড দিন, UID কপি করুন।
- Database > Data: `admins/<UID>` = true (boolean)।
## ৩. Vercel
Settings > Environment Variables: নাম `FIREBASE_SERVICE_ACCOUNT`, মান হিসেবে ডাউনলোড করা JSON ফাইলের পুরো লেখা। তারপর Redeploy।
## ৪. অ্যাপ
- ওয়েবসাইট: /
- ইউজার অ্যাপ: /user.html
- অ্যাডমিন অ্যাপ: /admin-app.html (Chrome মেনু > Add to Home screen)
- ওয়েবসাইট লেখা: /website-admin.html (দেখানো UID-ও `admins`-এ যোগ করুন)
