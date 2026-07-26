# MyPrivacy Hub 🔐

**PDPA Hackathon 2026 — Track 2: Data Subject Engagement**

A centralized platform that turns PDPA rights from complex legal language into a digital service anyone can understand, use, and track — while giving organizations a single, auditable system to receive, route, and resolve Data Subject Requests (DSR).

> **One-sentence pitch:** MyPrivacy Hub เปลี่ยนสิทธิ PDPA จากภาษากฎหมายที่ซับซ้อน ให้เป็นบริการดิจิทัลที่ทุกคนเข้าใจ ใช้งาน และติดตามได้จริง

---

## The journey we cover

```
Understand → Decide → Request → Verify → Process → Track → Respond
```

Most DSR portals only do the "Request" step. MyPrivacy Hub covers the whole journey — front-of-house (citizen) and back-of-house (DPO) connected in one system.

## Two portals

| Portal | For | Purpose |
|--------|-----|---------|
| **Data Subject Portal** | Citizens / customers | Understand their data, get the right recommended, preview impact, submit & track requests, manage consent |
| **DPO Operations Portal** | DPO, Legal, CS, IT, Data Owners | Intake from all channels, verify identity, classify, route to data owners, human-in-the-loop decisions, audit trail |

## Key features

1. **Rights Wizard** — asks about real situations, not legal terms ("I want to know what data you hold about me")
2. **Impact Preview** — shows what will and won't change *before* submitting
3. **Centralized DSR intake** — web, mobile, call center, branch, email → one Case ID
4. **Parcel-style tracking** — 6 clear stages, responsible owner, ETA
5. **Smart routing** — auto-assigns tasks to the right data owners (CRM, Marketing, HR, Core system…)
6. **Human-in-the-loop decisions** — approve / partial / request more / reject with reason
7. **Consent Center** — full consent history, equal-weight accept/withdraw
8. **My Data Map** — what data, from where, why, shared with whom, retained how long

---

## Tech stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express (in-memory mock data — no DB needed for the demo)
- **No external services required** — runs fully offline for the demo

## Quick start

```bash
# 1. Backend (terminal 1)
cd backend
npm install
npm run dev        # -> http://localhost:4000

# 2. Frontend (terminal 2)
cd frontend
npm install
npm run dev        # -> http://localhost:5173
```

Open **http://localhost:5173** — the landing page lets you enter either portal.

### Demo shortcuts
- **Data Subject Portal:** seeded user *Somchai* is auto-loaded
- **DPO Portal:** demo DPO account is pre-loaded — just open `/dpo`

## Project layout

```
PrivacyHub/
├── README.md
├── docs/
│   ├── PROJECT_PLAN.md        # roadmap, team split, hackathon timeline
│   ├── ARCHITECTURE.md        # system design, data model, API map
│   └── PITCH_NOTES.md         # demo script & judging talking points
├── backend/                   # Node/Express API
│   ├── server.js
│   └── src/
│       ├── data.js            # seed data + wizard/impact rules
│       └── routes.js          # all API endpoints
└── frontend/                  # React + Vite
    ├── index.html
    └── src/
        ├── App.jsx            # router
        ├── api.js             # API client
        ├── styles.css
        └── pages/             # subject + DPO screens
```

## Note
Prototype built for PDPA Hackathon 2026. Recommendations are guidance only; organizations must verify against the law before acting.
