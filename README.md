# 👨‍💻 developeramjan — Web Developer Portfolio

> **Designed & Coded by `developeramjan`**

A modern, fully responsive personal portfolio website built with **pure HTML, CSS & JavaScript** — no framework, no build step. Ready to auto-deploy on GitHub Pages.

## ✨ Features

- 📝 **Single-file content editing** — edit `js/config.js` and push to update everything automatically
- 🌙 Dark / Light theme toggle (choice saved in browser)
- ⌨️ Typing animation in the hero section
- ✨ Smooth scroll-reveal animations
- 📱 Fully responsive + mobile hamburger menu
- 📊 Animated skill bars & stat counters
- 🎨 **60-30-10 color rule**: 60% navy · 30% violet · 10% cyan
- 📬 Contact form (validates input & opens the visitor's mail app)
- 🚀 GitHub Actions auto-deploy to GitHub Pages on every push
- ⚡ Zero dependencies (except Google Fonts & Font Awesome CDN)

## 📁 Project Structure

```
portfolio/
├── index.html            # Page structure
├── css/
│   └── style.css         # All styles
├── js/
│   ├── config.js         # ✏️ Edit ALL your info here (name, bio, skills, projects, contact)
│   └── main.js           # Renders config, typing, theme, menu, reveal, form
├── .github/
│   └── workflows/
│       └── deploy.yml    # Auto-deploy to GitHub Pages on every push to main
└── README.md
```

## ✏️ How to Update Information (1 File Edit → Push → Auto Live Update)

সব ব্যক্তিগত তথ্য (নাম, bio, typing roles, stats, skills, projects, email, phone, social links, CV link) এখন একটি মাত্র ফাইলে রাখা আছে: **`js/config.js`**।

### Local PC থেকে update করতে চাইলে:
1. `portfolio/js/config.js` ফাইলটা খুলে যেকোনো তথ্য change করো (নতুন project বা skill add করো, email/phone/links বসাও)।
2. Save করে push করো:
   ```bash
   cd portfolio
   git add .
   git commit -m "Update portfolio info"
   git push
   ```
3. ৩০–৬০ সেকেন্ডের মধ্যে GitHub Actions অটোমেটিক তোমার live website update করে দেবে!

### Git ছাড়াই সরাসরি GitHub.com থেকে update করতে চাইলে:
1. তোমার GitHub repository-তে গিয়ে **`js/config.js`** ফাইলটা খোলো।
2. ডান পাশে **Edit (✏️)** আইকনে ক্লিক করে তথ্য পরিবর্তন করো।
3. **Commit changes** দিলেই অটোমেটিক live site update হয়ে যাবে!

## ▶️ Run Locally

Just open `index.html` in a browser — no server needed. Or run a local server:

```bash
npx serve .
```

## 🚀 First-Time GitHub Setup (বাংলা নির্দেশনা)

### Step 1 — GitHub-এ নতুন repository বানাও
1. [github.com/new](https://github.com/new) → নতুন repository বানাও (যেমন `portfolio`)
2. ⚠️ "Add a README" checkbox **খালি রাখো**

### Step 2 — Git initialize করে Push করো

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

> `<your-username>` আর `<your-repo>` জায়গায় তোমার আসল নাম বসাও।

### Step 3 — GitHub Pages চালু করো (একবারই করতে হবে)
1. Repository → **Settings** → **Pages**
2. **Build and deployment** → Source হিসেবে **GitHub Actions** সিলেক্ট করো
3. ব্যস! কয়েক মিনিটের মধ্যে সাইট লাইভ হবে:
   `https://<your-username>.github.io/<your-repo>/`

এরপর থেকে তুমি যতবার **`js/config.js`** এডিট করে `git push` (বা GitHub-এ Commit) করবে, `.github/workflows/deploy.yml` অটোমেটিক লাইভ সাইট আপডেট করে দেবে।

## 📬 Contact Form Actually Send করাতে চাইলে

Static সাইট নিজে থেকে mail পাঠাতে পারে না। দুটি সহজ অপশন:

1. **Formspree** (সবচেয়ে সহজ) — [formspree.io](https://formspree.io) তে free account খুলে একটা form endpoint নাও, তারপর `js/main.js`-এর submit handler-এ `fetch()` দিয়ে post করো।
2. **EmailJS** — একইভাবে client-side থেকে mail পাঠায়।

## 📄 Author & License

Designed & Coded by **developeramjan**. MIT License.
