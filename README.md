# Clearway Flight Planner

The site is in `public/`. The flight-number lookup runs as a small Netlify Function in `netlify/functions/flight.mjs`.

## 1. Get a flight-data key (free tier)
1. Sign up at rapidapi.com and open the **AeroDataBox** API.
2. Subscribe to the free **Basic** plan (a few hundred lookups a month).
3. Copy your key (shown as `X-RapidAPI-Key`).

## 2. Deploy. Pick ONE option.

### Option A: GitHub + Netlify (recommended; keeps your key private)
1. Create a GitHub repository and upload everything in this folder, keeping the folder structure.
2. In Netlify: Add new site, then Import an existing project, then pick the repo. Leave the build command empty. The publish directory is read from netlify.toml.
3. In Netlify: Site configuration, then Environment variables. Add `AERODATABOX_KEY` = your key, then redeploy.
4. "Find flight" and live status now work for everyone who uses the site, and the key is never in the page.

### Option B: Drag and drop (no GitHub)
1. Drag only the **`public`** folder onto Netlify's manual deploy page.
   Drag-and-drop deploys can't run functions, so the server lookup is skipped.
2. On the site, open **Add a flight**, then **Lookup settings**. Paste your RapidAPI key and save.
   The key is stored only in that browser, so you'd repeat this on each device.

## Notes
- Saved flights and checklists are stored in the visitor's browser (localStorage).
- Within 24 hours of departure, the dashboard checks live status (delays, cancellations, gate) about every 20 minutes while it's open. You can also tap "Refresh status".
- Crowd, security and parking figures are modeled estimates.
