# Prahaspathi V S — Portfolio

Personal site for **Prahaspathi V S**, B.Tech Artificial Intelligence & Data Science (KIT). The product is a content-driven React SPA with an optional Flask API for contact delivery and an in-browser NLP demo.

**Stack:** React 19 · Vite 6 · Tailwind CSS 4 · Three.js / R3F · Framer Motion · GSAP · Lenis · Flask · gunicorn

---

## What this repository contains

| Layer | Responsibility |
| --- | --- |
| `frontend/` | Single-page portfolio: sections, theming, motion, 3D hero, contact UI |
| `backend/` | Small JSON API: health, contact (SMTP), sentiment (VADER / TextBlob / NRCLex) |
| `frontend/src/data/` | All copy, metrics, and external URLs — edit here, not in components |

The UI degrades cleanly when the API is offline: contact falls back to `mailto:`, and the Digital Lab sentiment panel uses a labeled client-side demo.

---

## Architecture

```text
Browser (Vite / static host)
  │  GET  /                  React SPA
  │  POST /api/contact       proxied in dev → Flask
  │  POST /api/sentiment
  │  GET  /api/health
  ▼
Flask (optional)
  ├── routes/contact.py      validation → SMTP
  ├── routes/sentiment.py    lexicon NLP
  └── routes/health.py       SMTP + engine status
```

```text
portfolio/
├── frontend/
│   ├── public/              resume.pdf, favicons, optional images
│   └── src/
│       ├── animations/      scroll reveal, magnetic controls, count-up
│       ├── components/      navbar, loader, cursor, 3D hero canvas
│       ├── data/            siteConfig.js + portfolioContent.json
│       ├── hooks/           theme, reduced motion, Lenis
│       ├── sections/        page composition (hero → footer)
│       └── styles/          Tailwind v4 tokens (dark / light)
└── backend/
    ├── app.py               factory, CORS, security headers
    ├── routes/
    ├── services/            mail + sentiment
    ├── .env.example
    └── requirements.txt
```

**Frontend notes**

- Vite proxies `/api/*` to `http://127.0.0.1:5000` in development.
- Production bundles split `vendor`, `motion`, `three`, and `icons` via Rollup `manualChunks`.
- `prefers-reduced-motion` disables Lenis, custom cursor, and heavy GSAP/R3F motion.
- Skip-to-content link is present for keyboard users.

---

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+
- Python 3.10+ (only if you run the API)
- SMTP credentials (only if you want live contact email)

---

## Run locally

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: [http://localhost:5173](http://localhost:5173)

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server with `/api` proxy |
| `npm run build` | Production build → `frontend/dist` |
| `npm run preview` | Serve the production build locally |

### Backend (optional)

```bash
cd backend
python -m venv .venv
```

Windows (PowerShell):

```powershell
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

macOS / Linux:

```bash
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

API: [http://127.0.0.1:5000](http://127.0.0.1:5000)

---

## Environment

Copy `backend/.env.example` → `backend/.env`. Never commit `.env`.

| Variable | Required | Description |
| --- | --- | --- |
| `FLASK_ENV` | no | `development` enables Flask debug |
| `PORT` | no | Default `5000` |
| `CORS_ORIGINS` | production | Comma-separated allowed origins |
| `SMTP_HOST` | for live mail | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | no | Default `587` (STARTTLS) |
| `SMTP_USER` / `SMTP_PASS` | for live mail | SMTP credentials |
| `CONTACT_RECIPIENT` | no | Inbox for form submissions |

Frontend (production only):

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Absolute origin of the Flask host, e.g. `https://api.example.com`. Empty string uses same-origin `/api`. |

---

## HTTP API

All responses are JSON. Errors use `{ "ok": false, "message": "..." }`.

### `GET /api/health`

Liveness plus capability flags (`smtpConfigured`, `sentimentEngine`).

### `POST /api/contact`

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "subject": "Internship inquiry",
  "message": "Short note about the role and timeline."
}
```

| Status | When |
| --- | --- |
| `200` | SMTP sent |
| `400` | Field validation failed (`errors` map) |
| `503` | SMTP not configured — client should use `mailto:` |
| `500` | Dispatch failure — same fallback |

Constraints: name 2–100, email ≤ 160, subject 2–160, message 10–3000 characters.

### `POST /api/sentiment`

```json
{ "text": "The model is stable and the dashboard is clear." }
```

Text is required, max 2000 characters. Returns combined lexicon scores from VADER, TextBlob, and NRCLex when the process has those packages.

---

## Content and assets

Keep presentation components dumb. Change copy and links in data files.

| File | Owns |
| --- | --- |
| [`frontend/src/data/portfolioContent.json`](frontend/src/data/portfolioContent.json) | Headlines, about, metrics, experience, projects, CP stats, certifications |
| [`frontend/src/data/siteConfig.js`](frontend/src/data/siteConfig.js) | Social URLs, GitHub/demo links, certificate assets, profile photo, API base |
| [`frontend/public/resume.pdf`](frontend/public/resume.pdf) | Downloadable resume (keep this filename) |

Empty `githubUrl` / `liveDemoUrl` / certificate URLs are omitted from the UI. Fill them when the repos and certs are public.

Suggested `siteConfig` keys:

- `projects['datapilot-ai']`, `projects['senti-ai']`
- `certifications['coursera-ai-essentials']`, `google-cloud-data-analytics`, `aws-cloud-computing`
- `brand.profilePhotoUrl` (e.g. `/images/profile.jpg`)

---

## Deploy

**Frontend** — build `frontend` and publish `dist` to Vercel, Netlify, or Cloudflare Pages.

```bash
cd frontend
npm ci
npm run build
```

Set `VITE_API_BASE_URL` if the API is on another origin. Restrict that origin in `CORS_ORIGINS`.

**Backend** — deploy `backend/` to Render, Railway, or Fly.io:

```bash
gunicorn app:app --bind 0.0.0.0:$PORT
```

Store SMTP secrets in the host’s secret manager, not in the repo.

---

## License

Private personal project. Source is provided for review of this site; reuse of copy, resume, or personal data is not granted.
