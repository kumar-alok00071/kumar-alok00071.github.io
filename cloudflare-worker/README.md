# Cloudflare Worker — Portfolio Contact Email & WhatsApp API

A zero-server, globally fast API (free tier: 100k req/day on Cloudflare + 3,000 emails/month on Resend) that powers the contact form on `https://kumar-alok00071.github.io/`.

## 2-Minute Setup

### Step 1: Get a free Resend API Key
1. Sign up at **https://resend.com/** using `kumar.alok00071@gmail.com`
2. Go to **API Keys → Create API Key** → copy the key (`re_...`).

### Step 2: Deploy the Worker on Cloudflare
**Option A — Browser (No CLI needed):**
1. Go to **https://dash.cloudflare.com/** → **Workers & Pages → Create → Create Worker**
2. Name it `alok-portfolio-contact-api` → click **Deploy**
3. Click **Edit Code** → replace all code with **`worker.js`** → **Deploy**
4. Go to **Settings → Variables and Secrets** and add:
   - `RESEND_API_KEY` *(Secret)* = your `re_...` key from Resend
   - `WHATSAPP_NUMBER` *(Secret)* = `919315444804`
   - `CONTACT_EMAIL` *(Text)* = `kumar.alok00071@gmail.com`
   - `ALLOWED_ORIGIN` *(Text)* = `https://kumar-alok00071.github.io`

**Option B — CLI (`wrangler`):**
```powershell
cd "D:\WebX Products\ALOK-Portfolio-Static\cloudflare-worker"
npx wrangler login
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put WHATSAPP_NUMBER
npx wrangler deploy
```

### Step 3: Connect to GitHub Pages
Copy your deployed Worker URL (e.g. `https://alok-portfolio-contact-api.<subdomain>.workers.dev/api/enquiries`) and set it as `LARAVEL_API_URL` in `../app.js` (line ~266), then push!

## Test Your API
Open: `https://<your-worker-url>/health` → returns `{ "ok": true, "service": "alok-portfolio-contact-api" }`.
