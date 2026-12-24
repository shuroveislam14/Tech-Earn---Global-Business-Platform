# Tech Earn ওয়েবসাইট
## আপলোড
1. ZIP খুলুন। কোনো ফোল্ডার নেই।
2. সব ফাইল একসাথে সিলেক্ট করে রিপোর মূল জায়গায় আপলোড করুন (Add file > Upload files)।
3. পুরনো ফাইল মুছবেন না।

## Firebase (একবার)
1. Authentication > Sign-in method > Anonymous চালু করুন।
2. Realtime Database > Rules: firebase-rules-add.json-এর "site" অংশটি আপনার বর্তমান "rules"-এর ভেতরে যোগ করুন। পুরো rules বদলাবেন না।
3. website-admin.html খুলুন, দেখানো UID কপি করুন।
4. Realtime Database > Data-তে admins/<UID> = true (boolean) যোগ করুন।

অ্যাডমিনে কোনো পাসওয়ার্ড লাগবে না; শুধু অনুমোদিত ডিভাইস সেভ করতে পারবে। ব্রাউজারের ডেটা মুছলে নতুন UID হবে, তখন সেটি আবার যোগ করবেন।
