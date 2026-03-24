# HireLens — AI Resume Intelligence

> Know if your resume will get rejected — before you apply.

A premium SaaS frontend built with React + Vite, designed with Apple-grade aesthetics. Fully responsive across all devices.

---

## 🚀 Quick Start

### Prerequisites
- Node.js **18+** (download from [nodejs.org](https://nodejs.org))
- npm (comes with Node.js)

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

App opens at **http://localhost:3000**

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/` — ready to deploy.

---

## 📁 Project Structure

```
hirelens/
├── public/
│   └── favicon.svg          # App icon
├── src/
│   ├── components/          # Reusable UI atoms
│   │   ├── AuthModal.jsx    # Login / Sign-up modal
│   │   ├── Badge.jsx        # Status pill badges
│   │   ├── Btn.jsx          # Button component
│   │   ├── Divider.jsx      # Horizontal rule
│   │   ├── Icon.jsx         # SVG icon library
│   │   ├── Navbar.jsx       # Top navigation + mobile menu
│   │   ├── ProgressRow.jsx  # Animated progress bar row
│   │   └── ScoreRing.jsx    # Animated SVG score ring
│   ├── hooks/
│   │   └── useMedia.js      # Responsive breakpoint hook
│   ├── pages/
│   │   ├── Landing.jsx      # Home / marketing page
│   │   ├── Upload.jsx       # Resume upload page
│   │   ├── Results.jsx      # Score report page
│   │   ├── Pricing.jsx      # Pricing plans
│   │   └── Dashboard.jsx    # User dashboard
│   ├── styles/
│   │   └── global.css       # Design tokens + global styles
│   ├── App.jsx              # Root component + router state
│   └── main.jsx             # React entry point
├── index.html               # HTML shell
├── vite.config.js           # Vite config
├── package.json
└── .gitignore
```

---

## 🌐 Deploy to GitHub Pages

### Step 1 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `hirelens` (or anything you like)
3. Keep it **Public**, click **Create repository**

### Step 2 — Push your code

```bash
git init
git add .
git commit -m "initial commit: HireLens SaaS frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hirelens.git
git push -u origin main
```

### Step 3 — Configure Vite for GitHub Pages

In `vite.config.js`, add your repo name as the base:

```js
export default defineConfig({
  base: '/hirelens/',   // ← your repo name here
  plugins: [react()],
  // ...
})
```

### Step 4 — Install gh-pages and deploy

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then run:

```bash
npm run deploy
```

### Step 5 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select `gh-pages` branch
3. Click **Save**

Your site will be live at:
`https://YOUR_USERNAME.github.io/hirelens/`

---

## ☁️ Deploy to Vercel (Recommended — Easier)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `hirelens` repository
4. Leave all settings as default (Vite is auto-detected)
5. Click **Deploy**

Done — live in ~30 seconds with a custom `*.vercel.app` URL.

---

## ☁️ Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) → **"Add new site"** → **"Import from Git"**
2. Connect your GitHub and select the repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site**

---

## 🎨 Design System

| Token | Value |
|---|---|
| Font | Instrument Sans + Instrument Serif |
| Near-black | `#0A0A0A` |
| Surface 1 | `#F5F5F7` |
| Text secondary | `#6E6E73` |
| Red (danger) | `#FF3B30` |
| Amber (warning) | `#FF9F0A` |
| Green (success) | `#30D158` |
| Nav height | `52px` |

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|---|---|
| `≥ 960px` | Desktop: sidebar visible, 2-col hero, full nav |
| `< 960px` | Tablet: nav collapses to hamburger, grids stack |
| `< 640px` | Mobile: single column, full-width CTAs, compact spacing |
| `< 380px` | Small mobile: single-column KPIs, reduced font sizes |

---

## 📄 License

MIT — free to use and modify.
