# MyPrivacy Hub — Architecture

## System overview

```
┌─────────────────────────┐        ┌──────────────────────────┐
│   Data Subject Portal    │        │   DPO Operations Portal   │
│   (React SPA)            │        │   (React SPA)             │
│  Wizard · Impact · Track │        │  Queue · Case · Decisions │
└───────────┬─────────────┘        └────────────┬─────────────┘
            │  REST/JSON                          │
            └───────────────┬─────────────────────┘
                            ▼
                ┌───────────────────────┐
                │   Node/Express API     │
                │  ┌──────────────────┐  │
                │  │ Wizard rules     │  │  situation → recommended right
                │  │ Impact engine    │  │  right → will/won't change
                │  │ Routing engine   │  │  right + data types → owners
                │  │ Case store       │  │  DSR lifecycle + stages
                │  │ Consent store    │  │  consents + receipts
                │  │ Audit log        │  │  append-only event trail
                │  └──────────────────┘  │
                └───────────────────────┘
                            │
                     (in-memory seed data;
                      swap for DB in prod)
```

For the hackathon everything is **in-memory** in `backend/src/data.js`, so the demo runs with zero infrastructure. In production the same API contract sits in front of a real database plus connectors to CRM, Core, Marketing, HR, etc.

## Core data model

**DataSubject** — `{ id, name, email, phone }`

**DataCategory** (My Data Map) — `{ id, label, source, purpose, sharedWith, retention }`

**Consent** — `{ id, subjectId, purpose, channel, status: granted|withdrawn, grantedAt, history[], required: bool }`

**DSRRequest (Case)**
```
{
  id: "DSR-2026-0148",
  subjectId,
  right: "access" | "rectification" | "erasure" | "objection" | "withdraw_consent" | "portability",
  situation,                 // the plain-language situation the user picked
  channel: "web" | "mobile" | "call_center" | "branch" | "email",
  status,                    // one of the 6 stages
  createdAt, dueAt,          // dueAt = createdAt + statutory window
  routedTo: [ "CRM", "Marketing", "Core" ],
  tasks: [ { owner, status, note } ],
  decision: { type, reason, decidedBy, decidedAt } | null,
  timeline: [ { stage, at, by } ]
}
```

## The 6 tracking stages (parcel-style)

| # | Key | Label (TH) | Label (EN) |
|---|-----|-----------|-----------|
| 1 | `submitted` | ส่งคำขอแล้ว | Submitted |
| 2 | `verified` | ยืนยันตัวตนแล้ว | Identity verified |
| 3 | `reviewing` | อยู่ระหว่างตรวจสอบ | Under review |
| 4 | `collecting` | กำลังรวบรวมข้อมูล | Collecting data |
| 5 | `preparing` | กำลังจัดเตรียมคำตอบ | Preparing response |
| 6 | `completed` | ดำเนินการเสร็จสิ้น | Completed |

## Rights Wizard rules (situation → right)

| Situation (plain language) | Recommended right |
|---|---|
| I want to know what data you hold about me | Access |
| My information is incorrect | Rectification |
| I don't want marketing anymore | Withdraw consent (marketing) |
| I want my data deleted | Erasure |
| I want to move my data elsewhere | Portability |
| I object to how my data is used | Objection |
| I'm not sure | Guided Q&A → best match |

Rules live in `WIZARD_RULES` in `data.js` — a data-driven table, easy to extend.

## Impact engine

Each right maps to `willChange[]` and `wontChange[]` copy blocks shown before submission (see `IMPACT` in `data.js`). This is the differentiator that reduces mismatched / regretted requests.

## Smart routing engine

`routeRequest(right, dataScope)` returns the set of data owners to notify. Example: an **Access** request for a customer touches **CRM + Core + Marketing**; a **marketing consent withdrawal** touches only **Marketing**.

## API map

```
# Reference / wizard
GET    /api/situations                 list situation cards
POST   /api/wizard/recommend           { situation } -> recommended right + explanation
GET    /api/impact/:right              impact preview for a right

# Data subject
GET    /api/me                         demo subject profile
GET    /api/me/data-map                My Data Map categories
GET    /api/me/consents                consent list + history
POST   /api/me/consents/:id/withdraw   withdraw a consent
GET    /api/requests?subjectId=        my requests
POST   /api/requests                   create a DSR (returns Case ID)
GET    /api/requests/:id               case detail + timeline
POST   /api/requests/:id/verify        mock OTP identity verification

# DPO
GET    /api/dpo/queue                  all cases (filter by status)
POST   /api/dpo/requests/:id/advance   move to next stage
POST   /api/dpo/requests/:id/decision  { type, reason } approve/partial/reject/more-info
GET    /api/audit?caseId=              audit trail
```

## Security & compliance notes (for the real thing)

- Identity verification before any data is released (mock OTP here → e-KYC / bank-grade in prod).
- Append-only audit log; every decision has a named owner + reason.
- Data minimization: routing only notifies owners actually holding relevant data.
- Statutory clock (`dueAt`) surfaced to DPO to prevent overdue handling.
- Recommendations are advisory; a human must approve every outcome (human-in-the-loop).
