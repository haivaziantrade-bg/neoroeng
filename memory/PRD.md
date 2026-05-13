# NeuroEnglish Landing Page — PRD

## Problem Statement (original)
Bulgarian one-page landing page for the NeuroEnglish online English course. ReactJS + SCSS, sticky header with section nav, 9 content blocks, premium tech / neuro dark aesthetic with neon accents (purple, electric blue, cyan), glassmorphism, glow effects. Every CTA opens the same lead-capture form (Name, English Level, Phone, Email + hidden `source_button` flag). Form data is sent to an external website (placeholder for now) AND stored in MongoDB.

## User Personas
- **Adult Bulgarian learners** who "understand but can't speak" English — primary lead target.
- **Course owner / admin** — collects leads via the external CRM endpoint + Mongo backup.

## Core Requirements
- React 19 + SCSS (sass) + Tailwind utility classes + shadcn primitives (Dialog, Select).
- Sticky header (logo left, nav center, "Запиши се" CTA right) + mobile menu.
- 9 sections: Hero · Problem · Memory · Solution · Process (6-step timeline) · Audio 14/4 Hz · Platform · Author · Final CTA.
- Every page CTA opens the same lead modal and tags submissions with the originating button label.
- POST `/api/leads` → save to MongoDB AND forward JSON to `EXTERNAL_FORM_URL` env var; external failure must NOT break the API.
- English level options: Начинаещ / Средно ниво / Напреднал / Не знам нивото си.

## Architecture
- Frontend (`/app/frontend/src/`)
  - `App.js` — providers + sections
  - `context/LeadFormContext.jsx` — `openForm(sourceLabel)`
  - `components/Header.jsx`, `components/LeadFormModal.jsx`
  - `components/sections/*` — Hero, Problem, Memory, Solution, Process, Audio, Platform, Author, FinalCTA
  - `styles/landing.scss` — premium tech / neuro design system
- Backend (`/app/backend/server.py`)
  - `POST /api/leads` — create + forward
  - `GET /api/leads/count`
  - `EXTERNAL_FORM_URL` in `/app/backend/.env` (currently `https://example.com/submit`)

## What's Been Implemented (2026-05-13)
- Sticky glassmorphism header with scroll-aware state.
- Hero with animated orb glows, grid overlay, gradient title, stats row, dual CTA.
- All 9 sections with user-provided imagery (block 2, 3, 4, 6, 8).
- 6-step process bento timeline with lucide icons.
- Platform feature grid (6 features).
- Author block with neon ring around portrait.
- Final CTA with radial glow background.
- Lead modal: shadcn Dialog + Select, inline validation, source tag, success state.
- Backend `POST /api/leads` saves to Mongo, forwards to external URL (async httpx, 10s timeout), tolerates external failure.
- Tested end-to-end via testing agent: 100% pass on backend (9/9) and frontend (15+ assertions).

## Prioritized Backlog
- **P1** Replace placeholder `EXTERNAL_FORM_URL` with the customer's real CRM endpoint.
- **P2** Add `/api/leads` GET (paginated) + simple admin view to inspect captured leads.
- **P2** Add Google Analytics / Meta Pixel events on `openForm` and on successful submit.
- **P2** Add scroll-reveal animations (fade-up on intersection) — utility class `.reveal.in` already in SCSS.
- **P3** A/B test alternative hero copy and a sticky bottom-bar CTA on mobile.
- **P3** Add a thank-you page or email confirmation (Resend / SendGrid).

## Next Tasks
1. Provide real `EXTERNAL_FORM_URL` from the user; flip the placeholder.
2. (Optional) Add lead admin endpoint + tiny dashboard.
3. (Optional) Add tracking pixel for conversion measurement.
