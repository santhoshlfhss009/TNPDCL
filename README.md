# TNPSC AE (Electrical) Study Hub

Frontend (HTML/CSS/JS, no build step) + a small Node/Express backend that serves it and syncs your progress between devices.

## Run locally
    npm install
    SYNC_PIN=mysecret npm start        # http://localhost:3000

## Deploy on Render (from GitHub)
1. Put everything in this folder at the **root** of your GitHub repo (index.html, css/, data/, js/, server.js, package.json, render.yaml).
2. Render dashboard → **New + → Blueprint** → choose the repo (or **New + → Web Service**: runtime Node, build `npm install`, start `npm start`).
3. When asked, set **SYNC_PIN** to a private password. That is what you type in *Settings → Cloud sync*.
4. Optional but recommended: set **DATABASE_URL** to a Postgres connection string (Neon or Supabase free tier, or Render Postgres).
   Without it, progress is kept in a file on Render's disk, which is wiped on every redeploy and whenever the free service restarts.
5. Open the `https://<name>.onrender.com` URL. The free plan sleeps after 15 minutes idle, so the first load can take about 50 seconds.

Your progress is always stored in the browser too. Cloud sync is an extra copy; you can still download a JSON backup in Settings.

## Study plan dates
The 90-day plan starts on Fri 25 Dec 2026. Settings → *Study plan schedule* lets you pick another start date, or press *Catch up* to make today your next unfinished day.

## API
- `GET /api/health`
- `GET /api/state` and `PUT /api/state` (header `x-sync-pin`)
