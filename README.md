# CropGuard AI

CropGuard AI is a web app that helps smallholder farmers detect crop diseases using AI, track scan history per device, and view community disease reports and weather-based risk alerts.

---

## 🚀 Features

- 📸 Upload or take a photo of a crop leaf and receive an AI diagnosis
- 🧠 Per-device scan history stored locally (so your history stays with your device)
- 🌍 Community disease map with recent reports from all users
- 🌦️ Weather-based disease risk alerts (based on location)
- 🛠️ Built with modern frontend tooling (React, Vite, Tailwind)

---

## 🧰 Tech stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **API:** Supabase (database + edge functions)
- **Local state:** LocalStorage for device-specific scan history

---

## ▶️ Getting started (local development)

### 1) Install dependencies

```bash
npm install
```

### 2) Start dev server

```bash
npm run dev
```

Then open the URL printed in the terminal (usually http://localhost:5173).

### 3) Build for production

```bash
npm run build
```

### 4) Run tests

```bash
npm test
```

---

## 🧩 Configuration (Supabase)

This project expects a Supabase backend for:

- Storing scans into `scan_history`
- Running edge functions (e.g., `detect-disease`, `weather-alerts`)

Configure your Supabase URL and anon key in the `.env` file (for local development) and in your deployment environment (e.g., Netlify Environment Variables).

This repo includes a template file: `.env.example`. Copy it to `.env` and fill in your project values.

✅ **Do not commit `.env`** — it is gitignored because it can contain secrets.

Example `.env`:

```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

The repo also includes `supabase/config.toml.example` for local Supabase CLI use.
- Copy it to `supabase/config.toml` and fill in `project_id`.
- **Do not commit** the real `supabase/config.toml` file (it contains your Supabase project id).

✅ On Netlify: go to **Site settings → Build & deploy → Environment → Environment variables** and add `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`.

> ⚠️ If Netlify fails the build due to secrets scanning (a common false positive for public keys), you can add `SECRETS_SCAN_OMIT_KEYS` with the value `VITE_SUPABASE_URL,VITE_SUPABASE_ANON_KEY` in the same place.

---

## 📁 Project structure (key areas)

- `src/pages/` — main screens (scan, history, map, results)
- `src/integrations/supabase/` — Supabase client + types
- `src/lib/scanHistory.ts` — local device scan history (LocalStorage)
- `src/supabase/functions/` — edge functions used by the app

---

## 📝 Notes & customization

- Scan history is stored per-device in localStorage. If you open the app in a different browser or device, history will start empty.
- Community map uses recent scans from Supabase and includes entries from all users.

---

## ❤️ Contributing

Feel free to open issues or PRs if you want to add features (e.g., user login, more analytics, exporting history, etc.).
