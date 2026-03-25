# Finance Tracker

Personal finance tracker — venituri, facturi, cheltuieli, imprumuturi. Built with React + Vite + Supabase.

## Features

- Magic link (passwordless) + email/password login
- Tabs: Venituri, Facturi, Cheltuieli, Imprumuturi, Prezentare generala
- Facturi recurente (auto-copiate in luna urmatoare)
- Dark mode (salvat in Supabase)
- Export CSV
- Cautare globala
- Grafic evolutie 6 luni (Recharts)
- PWA — instalabil pe telefon ca o aplicatie nativa
- Real-time sync intre dispozitive (Supabase Realtime)

---

## Run locally

```bash
git clone <your-repo>
cd finance-tracker
npm install
cp .env.example .env   # fill in your Supabase keys
npm run dev
```

---

## Supabase setup

1. Create a project at https://supabase.com
2. Go to **SQL Editor** and run `supabase/schema.sql`
3. Copy **Project URL** and **anon public key** from **Settings > API**
4. Paste into `.env`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhb...
   ```
5. In **Authentication > URL Configuration**: add your deployed URL to Redirect URLs

---

## Deploy to Vercel

1. Push to GitHub
2. Import repo on https://vercel.com
3. Add Environment Variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
4. Deploy (Vite is auto-detected)

---

## Install as PWA on phone

- **Android (Chrome)**: Menu > "Add to Home Screen"
- **iOS (Safari)**: Share button > "Add to Home Screen"

### Generate PNG icons

```bash
npm install -D sharp
node -e "
const sharp = require('sharp');
const fs = require('fs');
const svg = fs.readFileSync('public/icons/icon.svg');
sharp(svg).resize(192).png().toFile('public/icons/icon-192.png', () => console.log('192 done'));
sharp(svg).resize(512).png().toFile('public/icons/icon-512.png', () => console.log('512 done'));
"
```

---

## Project structure

```
src/
  components/   Layout, Background, MonthSelector, SearchBar, ExportButton
  pages/        Overview, Income, Bills, Expenses, Loans
  hooks/        useIncome, useBills, useExpenses, useLoans
  contexts/     AuthContext, AppContext
  lib/          supabase.js, utils.js
supabase/
  schema.sql    all tables + RLS policies
public/
  manifest.json PWA manifest
  sw.js         service worker
  icons/        app icons (SVG + PNG)
```
