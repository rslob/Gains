# GAINS — Personal Gym & Nutrition Tracker

Dark-mode gym tracking app built for clean bulking. Tracks workouts with progressive overload suggestions, daily nutrition check-ins, weekly weight logs, and lifetime PRs.

---

## Deploy to Render (free, ~5 minutes)

### Step 1 — Push to GitHub
1. Create a new repo on github.com (call it `gains`)
2. In your terminal, inside this folder:
```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gains.git
git push -u origin main
```

### Step 2 — Deploy on Render
1. Go to **render.com** and sign up (free)
2. Click **New → Web Service**
3. Connect your GitHub account and select the `gains` repo
4. Render will auto-detect settings from `render.yaml`
5. Click **Create Web Service**
6. Wait ~2 minutes for deploy — you'll get a URL like `https://gains-xxxx.onrender.com`

### Step 3 — Add to iPhone home screen
1. Open the Render URL in **Safari** on your iPhone
2. Tap the **Share** button (box with arrow)
3. Scroll down → tap **Add to Home Screen**
4. Name it **GAINS** → tap **Add**

Done. Opens full screen like a native app.

---

## ⚠️ Important: Data persistence on Render free tier

Render's free tier uses ephemeral storage — your `data/` folder **resets when the server restarts** (happens after ~15 min of inactivity).

**To keep your data permanently**, upgrade to Render's $7/month paid plan, OR after each session export your data manually.

For now during the summer, the free tier is fine for daily use — just know a restart wipes data. If this bothers you, let Claude know and we can swap to a proper database.

---

## Local development (optional)
```bash
npm install
node server.js
# Open http://localhost:3000
```

---

## Features
- **Home** — daily calorie + protein progress, weekly session streak, next session suggestion, bulk rate monitor
- **Workout** — full Push/Pull/Legs/Abs routine with your starting weights, 3-set logging, progressive overload suggestions (+2.5lbs when you hit top of rep range), RDL form warning, PR detection with badge
- **Fuel** — tap meals from your full food list, custom add anything, running calorie + protein totals with status messages
- **Progress** — weekly weight chart, history with week-over-week diff, lifetime PRs grouped by workout type with previous PR comparison

## Your routine
- **Schedule:** Push → Pull → Push → Pull → Legs (4-5 days/week)
- **Weigh-in:** Every Sunday (app shows reminder)
- **Calorie target:** 3,200/day healthy · 2,200/day minimum
- **Protein target:** 160g/day
- **Surplus goal:** +0.5–1 lb/week
