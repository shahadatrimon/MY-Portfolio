# Portfolio Website: শুরু করার নির্দেশনা

এই প্রজেক্টটি Next.js App Router, TypeScript, Tailwind CSS v4, Motion এবং Lucide React দিয়ে তৈরি।

## ১. কম্পিউটারে চালু করুন

প্রথমে Node.js 20.9 বা তার নতুন সংস্করণ ইনস্টল থাকতে হবে। তারপর Terminal / PowerShell-এ প্রজেক্ট ফোল্ডারে গিয়ে চালান:

```bash
npm install
npm run dev
```

ব্রাউজারে খুলুন: http://localhost:3000

## ২. নিজের তথ্য বসান

`data/site.ts` ফাইল খুলে পরিবর্তন করুন:

- `name`: ওয়েবসাইটে যে নাম দেখাতে চান
- `initials`: নামের Initials
- `description`: নিজের সংক্ষিপ্ত পরিচয়
- `location`: আপনার শহর/দেশ
- `url`: আপনার আসল Domain
- `email`: যোগাযোগের ইমেইল
- `socialLinks`: GitHub, LinkedIn, Behance, Dribbble-এর লিংক
- `resumeUrl`: Resume PDF-এর path

## ৩. নিজের Profile Photo যোগ করুন

এই Project-এ আপনার কোনো ছবি আগে থেকে বসানো নেই। Home Page ও About Page-এ একই Profile Photo Slot আছে। নিজের ছবি যোগ করতে:

1. আপনার ছবিটি Project-এর `public` Folder-এ Copy করুন।
2. ছবির নাম দিন `profile-photo.png`।
3. `data/site.ts` ফাইল খুলুন।
4. এই লাইনটি খুঁজুন: `profileImage: ""`
5. পরিবর্তন করে লিখুন: `profileImage: "/profile-photo.png"`
6. Save করুন। Home ও About Page-এ ছবিটি নিজে থেকেই দেখা যাবে।

JPG ব্যবহার করলে ফাইলের নাম `profile-photo.jpg` দিন এবং Config-এ একই Path লিখুন। `profileImage` খালি রাখলে সুন্দর Initials Placeholder দেখা যাবে। ছবি বসানোর সময় ইচ্ছাকৃতভাবে Crop না করে পুরো ছবিটি দেখানোর CSS ব্যবহার করা হয়েছে।

**নোট:** এটি Source Code থেকে নিজের ছবি যোগ করার পদ্ধতি। ওয়েবসাইটে Login করে ছবি Upload করার Admin Panel নয়।

## ৪. নিজের Project যোগ করুন

`data/projects.ts` ফাইলে Engineering এবং Creative Project-এর তথ্য আছে। এখনকার Project Card ও Case Study-গুলো শুধু Starter Slot। এগুলো আপনার বাস্তব কাজ দিয়ে বদলাতে হবে। কোনো ভুয়া Client, Result, Experience বা Project দাবি হিসেবে ব্যবহার করবেন না।

প্রতিটি Project-এর জন্য যোগ করুন:

- Project Name এবং Category
- আপনার Role
- Year
- Tools / Technologies
- Problem / Brief
- Your Approach
- Outcome / Learning
- Real Screenshot
- Live Demo এবং GitHub / Design Link (যদি থাকে)

## ৫. Build পরীক্ষা করুন

```bash
npm run typecheck
npm run lint
npm run build
```

## ৬. Online প্রকাশ করুন

1. GitHub-এ একটি নতুন Repository তৈরি করুন।
2. এই Project-এর Source Code Push করুন।
3. Vercel-এ GitHub Repository Import করুন।
4. Deploy করুন।
5. Vercel Project Settings থেকে নিজের Domain যুক্ত করুন।
6. `data/site.ts` এবং `app/layout.tsx`-এ Domain/Email/SEO তথ্য ঠিক আছে কি না যাচাই করুন।

## গুরুত্বপূর্ণ

Contact Form এখন Visitor-এর Email Application খুলে একটি Draft তৈরি করে। এটি নিজে থেকে Email পাঠায় না এবং কোনো Server-এ Message সংরক্ষণ করে না। `data/site.ts`-এ আসল Email যোগ না করলে Form Message পাঠানোর চেষ্টা করবে না। Server-backed Contact Form চাইলে পরে Email Provider বা Form Service যুক্ত করতে হবে।
