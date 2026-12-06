# XTREME LAW – Full-Stack Law Firm Website

**Domain:** `xtreme-law.com`  
**Regional Focus:** Punjab, Haryana & Chandigarh, India  
**Tagline:** *XTREME LAW – Legal Clarity. Professional Guidance.*

---

## Architecture Overview

This project is split into two independent, TypeScript-first applications with **zero database** and **zero browser `localStorage` inquiry persistence**:

1. **`frontend/`** — React 18 + Vite + TypeScript + Tailwind CSS + React Router + Framer Motion + Lucide React
2. **`backend/`** — Node.js + Express + TypeScript + Zod + Helmet + CORS + Rate Limiter + Nodemailer

All consultation inquiries submitted on `/contact-us` are validated client-side and server-side, protected by rate limiting and a hidden honeypot field, and dispatched directly via Nodemailer SMTP to your configured official business email (`BUSINESS_EMAIL`) with subject:

> `New Legal Inquiry – XTREME LAW`

No SMTP credentials or private keys are ever exposed in the React frontend.

---

## Directory Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── app.ts           # Express app, Helmet, CORS, rate limiting, /api/contact
│   │   ├── config.ts        # Environment loader & SMTP readiness check
│   │   ├── mailer.ts        # HTML-escaped email formatter & Nodemailer transporter
│   │   ├── server.ts        # Production HTTP entrypoint
│   │   └── validation.ts    # Zod schema for all inquiry form fields
│   ├── tests/
│   │   └── contact.test.ts  # Automated API validation, honeypot & email formatting tests
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/      # Navbar, Footer, ContactForm, ServiceCard, SeoHead, BciDisclaimerModal, FloatingWhatsApp
│   │   ├── config/          # firmConfig.ts (env-driven WhatsApp, email, advocate placeholders)
│   │   ├── data/            # services.ts (9 practice areas) & regions.ts (Punjab, Haryana, Chandigarh)
│   │   └── pages/           # Home, About Us, Our Services, Service Detail, Contact Us, Privacy Policy, Disclaimer
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── README.md
```

---

## Local Setup Instructions

### Prerequisites
- Node.js `v20+` (verified with `v22.14.0`)
- npm `v10+`
- An SMTP account (e.g., Google Workspace / Gmail App Password, Zoho Mail, Amazon SES, or custom domain SMTP)

### 1. Configure & Run the Backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env` with your actual SMTP and recipient settings:

```env
PORT=5050
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-account@xtreme-law.com
SMTP_PASS=your-smtp-app-password
SMTP_FROM_NAME=XTREME LAW Website
SMTP_FROM_EMAIL=no-reply@xtreme-law.com
BUSINESS_EMAIL=consultations@xtreme-law.com
```

Run backend tests and start the dev server:

```bash
npm test
npm run dev
```

The backend runs on `http://localhost:5050` with healthcheck at `GET /api/health` and inquiry endpoint at `POST /api/contact`.

### 2. Configure & Run the Frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
```

Edit `frontend/.env` with your verified public details (no private secrets):

```env
VITE_API_BASE_URL=
VITE_SITE_URL=https://xtreme-law.com
VITE_WHATSAPP_NUMBER=919800000000
VITE_FIRM_EMAIL=consultations@xtreme-law.com
VITE_FIRM_PHONE=+91 98000 00000
VITE_OFFICE_ADDRESS=Your Verified Chamber Address, Chandigarh
VITE_ADVOCATE_NAME=Verified Advocate Name
VITE_ADVOCATE_QUALIFICATION=LL.B. / LL.M.
VITE_BAR_COUNCIL_REG=Bar Council Enrolment Number
```

Start the frontend development server:

```bash
npm run dev
```

Visit `http://localhost:5173`. Vite proxies `/api/*` requests directly to `http://localhost:5050`.

---

## Production Build & Deployment

### Build Both Apps

```bash
# Backend production compilation
cd backend
npm run build   # Outputs compiled JS to backend/dist/
npm start

# Frontend production bundle
cd ../frontend
npm run build   # Outputs static assets to frontend/dist/
```

### Deployment Options

1. **Single VPS / Nginx Reverse Proxy (Recommended)**
   - Serve `frontend/dist/` via Nginx (`try_files $uri $uri/ /index.html;` for React Router SPA routes).
   - Run `backend/dist/server.js` using `pm2` or `systemd` on port `5050`.
   - Proxy `/api/` requests in Nginx to `http://127.0.0.1:5050`.
   - Keep `VITE_API_BASE_URL=` empty so the frontend uses same-origin `/api/contact`.

2. **Render Deployment (Blueprint or Manual Setup)**
   - A ready-to-use [`render.yaml`](./render.yaml) Blueprint is included at the repository root for deploying both `xtreme-law-backend` (Node Web Service) and `xtreme-law-frontend` (Static Site) on Render.
   - **If setting up services manually in Render Dashboard:**
     - **Backend Web Service:**
       - Root Directory: `backend`
       - Build Command: `npm install --include=dev && npm run build`
       - Start Command: `npm start`
       - Health Check Path: `/api/health`
       - Env Vars: `NODE_ENV=production`, `FRONTEND_ORIGIN=https://<your-frontend-url>`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_NAME`, `SMTP_FROM_EMAIL`, `BUSINESS_EMAIL`
     - **Frontend Static Site:**
       - Root Directory: `frontend`
       - Build Command: `npm install --include=dev && npm run build`
       - Publish Directory: `dist`
       - Redirects / Rewrites Rule: Source `/*` → Destination `/index.html` (Action: **Rewrite**) so React Router routes (`/about-us`, `/services/...`, `/contact-us`) work on refresh.
       - Env Vars: `VITE_API_BASE_URL=https://<your-backend-service>.onrender.com`, `VITE_SITE_URL`, `VITE_WHATSAPP_NUMBER`, `VITE_FIRM_EMAIL`, `VITE_FIRM_PHONE`, `VITE_OFFICE_ADDRESS`

---

## Bar Council of India (BCI) Pre-Launch Compliance Checklist

Before publishing `xtreme-law.com` live, verify:
- Replace all `[Placeholder]` environment values (`VITE_ADVOCATE_NAME`, `VITE_ADVOCATE_QUALIFICATION`, `VITE_BAR_COUNCIL_REG`, `VITE_OFFICE_ADDRESS`, `VITE_WHATSAPP_NUMBER`, `VITE_FIRM_PHONE`) with verified facts only.
- Confirm you do not add superlative claims ("Best", "No. 1", "Guaranteed success") or unverified city branch office claims.
- Keep the first-visit **Bar Council of India Disclaimer Modal** (`BciDisclaimerModal.tsx`) and `/disclaimer` route active.
- Test end-to-end email delivery in staging using real SMTP credentials before switching DNS live.
