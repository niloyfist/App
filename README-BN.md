# NILOY PREMIUM — Android starter project

এটি একটি প্রাথমিক Android APK project এবং GitHub Actions build workflow। Live streaming নেই।

## APK কোথায় পাবেন
1. ZIP extract করে GitHub-এ `NILoy-Premium-Android` নামে repository তৈরি করুন।
2. সব ফাইল repository-তে upload/commit করুন (root-এর `.github` folder-সহ)।
3. GitHub → Actions → **Build NILOY PREMIUM APK** → Run workflow।
4. Build সফল হলে workflow run-এর Artifacts থেকে `NILOY-PREMIUM-debug-apk` ZIP ডাউনলোড করুন। ভেতরে `app-debug.apk` থাকবে।

## Supabase সেটআপ
`app/src/main/assets/config.js`-এ আপনার পুরোনো Supabase Project URL, anon/public key, এবং Admin Gmail বসান। **service_role key কখনো অ্যাপে দেবেন না।**
পুরোনো ইউজারদের লগইন রাখতে আগের Supabase project-এর Auth ব্যবহার করুন; নতুন project বানাবেন না।
`supabase/schema.sql` Supabase SQL Editor-এ চালান।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- এটি starter/MVP; এখনো 2–3 GB admin upload তৈরি করা নেই। বড় ফাইলের জন্য TUS/resumable upload, storage provider limits, server-side admin authorization ও private/signed playback URLs configure করতে হবে।
- Admin UI শুধু email মিললে দেখায়—এটি নিরাপত্তার সীমা নয়। Upload backend-এ server-side admin authorization আবশ্যক।
- Public bucket হলে ভিডিও URL যে কেউ পেতে পারে। ব্যক্তিগত ভিডিওর জন্য private bucket ও signed URLs ব্যবহার করুন।
- Supabase URL ও anon key ছাড়া login/video list চলবে না।
- শুধুমাত্র নিজের বা বিতরণের অনুমতি থাকা ভিডিও আপলোড করুন।
