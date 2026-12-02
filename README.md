# The Digital Universe of Prahaspathi V S

A next-generation personal portfolio built for **Prahaspathi V S** — Artificial Intelligence & Data Science Engineer, Aspiring Data Analyst, AI Application Developer, and Full-Stack Developer.

## Architecture

```text
portfolio/
├── frontend/                  # React + Vite + Tailwind CSS + R3F + Framer Motion + GSAP
│   ├── public/
│   │   ├── resume.pdf         # Downloadable resume PDF
│   │   ├── favicon.svg        # Vector favicon
│   │   ├── favicon.ico        # Classic ICO favicon
│   │   └── images/            # OG preview & optional profile/certificate assets
│   └── src/
│       ├── animations/        # Scroll reveal, magnetic buttons, count-up animations
│       ├── components/        # Navbar, 3D Hero Neural Canvas, Project Visuals, Cursor, Loader
│       ├── data/              # Reusable JSON content & editable URL/config placeholders
│       ├── hooks/             # Theme switcher, reduced motion, Lenis smooth scrolling
│       ├── sections/          # Hero, Intro, About, Counters, Expertise, Experience, Projects, Coding, Achievements, Lab, Contact, Footer
│       ├── styles/            # Tailwind v4 + dark/light theme CSS variables
│       ├── App.jsx
│       └── main.jsx
└── backend/                   # Python Flask API for contact email dispatch & Digital Lab sentiment inference
    ├── app.py
    ├── routes/
    │   ├── contact.py
    │   ├── health.py
    │   └── sentiment.py
    ├── services/
    │   ├── mail_service.py
    │   └── sentiment_service.py
    ├── .env.example
    └── requirements.txt
```

## Local Setup & Execution

### 1. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.
To create an optimized production bundle:

```bash
cd frontend
npm run build
npm run preview
```

### 2. Backend (Python Flask — Optional for Live Contact SMTP & NLP API)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
python app.py
```

The Flask API runs at `http://127.0.0.1:5000` (Vite proxies `/api/*` automatically during development).

- **Contact Form**: If `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are configured in `backend/.env`, `POST /api/contact` sends email via TLS SMTP. When SMTP is not configured, the frontend automatically provides a clean `mailto:` fallback.
- **Digital Lab Sentiment Demo**: `POST /api/sentiment` uses `vaderSentiment`, `TextBlob`, and `NRCLex` when running; if the backend is offline, the frontend transparently uses a clearly labeled client-side demo fallback.

## Editable Placeholders & Resume Sync

Update links, profile photo, and certificate assets in [siteConfig.js](frontend/src/data/siteConfig.js):
- `projects['datapilot-ai'].githubUrl` / `liveDemoUrl`
- `projects['senti-ai'].githubUrl` / `liveDemoUrl`
- `certifications['...'].certificateUrl` / `certificateImage`
- `brand.profilePhotoUrl`
- Replace `frontend/public/resume.pdf` with an updated resume PDF anytime while keeping the same filename.

Update portfolio text and metrics in [portfolioContent.json](frontend/src/data/portfolioContent.json).

## Deployment

- **Frontend**: Deploy `frontend/dist` (`npm run build`) to Vercel, Netlify, or Cloudflare Pages. Set `VITE_API_BASE_URL` if hosting the Flask backend on a separate domain.
- **Backend**: Deploy `backend/` to Render, Railway, or Fly.io using:
  ```bash
  gunicorn app:app --bind 0.0.0.0:$PORT
  ```
  Configure `CORS_ORIGINS` and SMTP environment variables in your host's secret manager.
