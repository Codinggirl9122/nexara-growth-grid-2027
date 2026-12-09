# NEXARA NETWORK – GROWTH GRID 2027

Official interactive event registration web application for **NEXARA NETWORK – GROWTH GRID 2027** and the launch of **Nexara 360**.

- **Event Date:** 23 December 2026
- **Time:** 10:00 AM – 5:00 PM
- **Venue:** THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309
- **Contact:** +91 991150 6677 | info@nexaranetwork.in

---

## Architecture

```text
React + Vite Frontend
  └── POST /.netlify/functions/register
        └── Netlify Serverless Function (validation, Registration ID generation, idempotency)
              └── POST GOOGLE_APPS_SCRIPT_URL (with optional APPS_SCRIPT_SECRET)
                    └── Google Apps Script Web App (LockService + deduplication)
                          └── Private Google Sheet ("Registrations" tab)
```

- The Google Sheet remains **private**; no Google API keys, service account JSON, or Apps Script URLs are ever exposed to frontend JavaScript.
- Frontend registration only transitions to the `"You're on the Guest List!"` confirmation pass when the backend explicitly returns `{ success: true, registrationId }`.

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run frontend development server**
   ```bash
   npm run dev
   ```

3. **Run frontend + Netlify Functions locally (recommended for end-to-end testing)**
   Create a local `.env` file based on `.env.example`:
   ```env
   GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   APPS_SCRIPT_SECRET=your-optional-shared-secret
   ```
   Then run with Netlify CLI:
   ```bash
   npx netlify-cli dev
   ```

4. **Production build & lint**
   ```bash
   npm run lint
   npm run build
   ```

---

## Google Sheets + Apps Script Configuration

1. Create a new **Google Sheet** in your Google Drive (keep sharing restricted/private).
2. Open **Extensions → Apps Script**.
3. Replace the default script with the contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) and save.
4. *(Optional, recommended)* In Apps Script **Project Settings → Script Properties**, add:
   - Key: `REGISTRATION_SECRET`
   - Value: a strong random string (use the same value for `APPS_SCRIPT_SECRET` in Netlify).
5. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** *(allows your Netlify Function to POST server-to-server; the underlying Google Sheet remains private)*
6. Authorize the script when prompted and copy the **Web app URL** (ending in `/exec`).

---

## Cloudflare Pages Deployment Instructions (Recommended — No Hosting Badge)

1. Push this repository to GitHub (`Codinggirl9122/nexara-growth-grid-2027`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repository:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Settings → Environment variables** (Production & Preview), add:
   - `GOOGLE_APPS_SCRIPT_URL` = your Google Apps Script Web App `/exec` URL
   - `APPS_SCRIPT_SECRET` = *(optional, must match `REGISTRATION_SECRET` in Apps Script if set)*
4. Deploy! Cloudflare Pages automatically deploys `functions/api/register.js` at `/api/register`.

---

## Netlify Deployment Instructions

1. Push this repository to GitHub / GitLab / Bitbucket (or deploy directly via Netlify CLI).
2. In **Netlify → Add new site → Import an existing project**, build settings are automatically read from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
3. In **Site configuration → Environment variables**, add:
   - `GOOGLE_APPS_SCRIPT_URL` = your Google Apps Script Web App `/exec` URL
   - `APPS_SCRIPT_SECRET` = *(optional, must match `REGISTRATION_SECRET` in Apps Script if set)*
4. Trigger a deploy. Every verified submission will automatically append a formatted row to the `Registrations` sheet and return a unique `NXG27-XXXXXX` Registration ID.
   - Live Netlify URL: `https://nexara-growth-grid-2027.netlify.app`
