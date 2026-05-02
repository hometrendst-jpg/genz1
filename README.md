# 🏋️ GENZ FITNESS — Website

**Sivakasi's Premier Gym & Recreation Club**  
Open 2AM–11PM · Chess · Volleyball · Hot Bath · Diet Plans

---

## 📁 Project Structure

```
genz-fitness/
├── index.html              ← Main website (single page)
├── vercel.json             ← Vercel deployment config
├── package.json            ← Node.js dependencies
├── .gitignore
├── .env.example            ← Environment variable template
└── api/
    ├── contact.js          ← Contact form → email notification
    ├── customer-report.js  ← Customer activity logging
    ├── payment/
    │   └── initiate.js     ← Payment initiated → email notification
    └── social/
        └── track.js        ← Social media click tracking
```

---

## 🚀 Deploy to Vercel via GitHub

### Step 1 — Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit — GENZ FITNESS website"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/genz-fitness.git
git branch -M main
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub login)
2. Click **"Add New Project"**
3. Select your `genz-fitness` GitHub repository
4. Click **"Deploy"** — Vercel auto-detects the config

### Step 3 — Set Environment Variables

In Vercel Dashboard → your project → **Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `GMAIL_USER` | `genzrecreations@gmail.com` |
| `GMAIL_APP_PASSWORD` | *(your 16-char App Password — see below)* |
| `OWNER_EMAIL` | `genzrecreations@gmail.com` |
| `OWNER_PHONE` | `918122229652` |

### Step 4 — Get Gmail App Password

> ⚠️ You need **2-Step Verification** enabled on your Gmail first.

1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select **"Other (Custom name)"** → type `GENZ FITNESS`
3. Click **Generate** → copy the 16-character password
4. Paste it as `GMAIL_APP_PASSWORD` in Vercel

### Step 5 — Redeploy

After adding environment variables, go to **Deployments → ⋯ → Redeploy**.

Your site is live! 🎉

---

## 🔧 Local Development

```bash
# Install Vercel CLI
npm install -g vercel

# Install dependencies
npm install

# Create local env file
cp .env.example .env.local
# Edit .env.local with real values

# Run locally (mirrors Vercel environment)
vercel dev
```

---

## 📧 What Each API Does

| Endpoint | Trigger | Action |
|---|---|---|
| `POST /api/contact` | Contact form submit | Sends email to owner with enquiry details |
| `POST /api/payment/initiate` | User clicks GPay button | Sends email alert with customer & plan info |
| `POST /api/customer-report` | Any customer action | Logs activity, sends email for non-payment events |
| `POST /api/social/track` | Social icon clicked | Logs click (extend for analytics DB if needed) |

---

## 🌐 Custom Domain (Optional)

In Vercel → your project → **Settings → Domains**:
- Add `genzfitness.in` (or whatever domain you buy)
- Follow the DNS instructions Vercel provides
- Free SSL is automatic ✅

---

## 📞 Contact

**GENZ FITNESS** · Opp. Mahindra Showroom, Thiruthangal Road, Sivakasi – 626 130  
📱 WhatsApp: [+91 81222 29652](https://wa.me/918122229652)  
📧 Email: genzrecreations@gmail.com
