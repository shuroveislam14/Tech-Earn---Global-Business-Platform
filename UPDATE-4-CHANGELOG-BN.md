# Tech Earn — Website & Authentication Structure Update v4

## কী পরিবর্তন হয়েছে
- `/` এখন নতুন Public Landing Page (`index.html`)।
- আগের `index.html`-এর Home Dashboard UI হুবহু কপি করে `home.html` করা হয়েছে; মূল Home UI-এর CSS/markup ইচ্ছাকৃতভাবে redesign করা হয়নি।
- `/home`, `/login`, `/register`, `/forgot-password`, `/admin` এবং feature HTML-গুলোর slug URL rewrite যোগ হয়েছে।
- `te-auth-guard.js` shared Firebase Authentication state guard যোগ হয়েছে। Public landing/auth pages বাদে user feature HTML পেজে guard include করা হয়েছে; `admin-app.html`-এর নিজস্ব admin login অক্ষত রাখা হয়েছে।
- Login/Register/Forgot Password-এর পুরোনো index redirect `/home` করা হয়েছে; successful login handler-ও আলাদা `/home`-এ পাঠায়।
- অনুপস্থিত `/public/te-auth-bridge.js` dependency বাদ দেওয়া হয়েছে; inline auth flow অপরিবর্তিত রাখা হয়েছে।
- Landing page-এর সদস্য/সক্রিয় সদস্য সংখ্যা বানিয়ে দেখানো হয় না; `public/stats/members` ও `public/stats/activeMembers` থাকলে সেখান থেকে দেখায়।

## গুরুত্বপূর্ণ সীমাবদ্ধতা / যাচাই বাকি
1. Firebase Console-এর Email/Password provider, Authorized Domains, Realtime Database data/rules, Vercel `FIREBASE_SERVICE_ACCOUNT` এই ZIP থেকে live যাচাই করা যায় না।
2. বিদ্যমান `login.html`-এর Registration flow এবং `api/te.js`-এর registration flow দুই ধরনের; API registration endpoint-এ `na`/`name` payload mismatch আছে বলে আলাদা পরীক্ষা দরকার। এই প্যাকেজে API business logic rewrite করা হয়নি।
3. Shared client-side guard UI navigation আটকায়; এটি একা security boundary নয়। Database Rules ও API-তে Firebase ID Token verification-ই authoritative enforcement।
4. অনেক feature HTML-এ আগের UI/placeholder/local-demo content রয়েছে; সেগুলোকে সম্পূর্ণ backend-integrated feature বলা হচ্ছে না।
5. নতুন Landing Page-এ প্রকৃত member count না থাকলে সংখ্যা `—` দেখাবে। কোনো ভুয়া সংখ্যা যোগ করা হয়নি।

## GitHub আপলোড
ZIP extract করে সব ফাইল repository root-এ upload/replace করুন; `api/`, `config/` ও সব HTML ফাইলের folder structure অক্ষত রাখুন। পুরোনো ফাইল আগে backup করুন।

## Smoke test checklist
- `/` public landing page খুলবে।
- `/login` login page খুলবে।
- `/register` registration page খুলবে।
- Login ছাড়া `/home`, `/wallet`, `/profile` খুললে `/login?next=...`-এ যাবে।
- Valid login-এর পর `/home`-এ যাবে (প্রয়োজন হলে `next` parameter যাচাই করুন)।
- Logout-এর পর protected page refresh করলে আবার login চাইবে।
- Firebase Console ও Vercel env settings হাতে যাচাই না করে production security নিশ্চিত বলা যাবে না।
