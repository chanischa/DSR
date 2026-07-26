# MyPrivacy Hub — Project Plan

**Track 2: Data Subject Engagement** · PDPA Hackathon 2026

## 1. Problem

PDPA gives every person rights over their data, but in practice those rights are hard to use.

**For data subjects (citizens):**
- Don't know what rights they have or who to contact
- Forms use legal language that's hard to understand
- Requests scattered across email / multiple channels
- No visibility into request status; asked for the same documents repeatedly
- Unsure whether withdrawing consent breaks a service

**For organizations:**
- Requests arrive via email, call center, branches, website — no single inbox
- Staff forward requests manually; unclear which team owns the data
- Risk of missing the statutory deadline
- No clear audit trail; inconsistent responses per case

## 2. Solution

A two-sided platform:

1. **Data Subject Portal** — situation-first Rights Wizard, Impact Preview, one-click submission, parcel-style tracking, Consent Center, My Data Map.
2. **DPO Operations Portal** — unified intake, identity verification, classification, smart routing to data owners, human-in-the-loop decisions, full audit trail.

Design principle: **Understand → Decide → Request → Verify → Process → Track → Respond.**

## 3. Scope for the hackathon (MVP)

| Must have (demo) | Nice to have | Out of scope |
|---|---|---|
| Rights Wizard (situation → right) | Real OTP / e-KYC | Production auth & RBAC |
| Impact Preview | Multi-org tenancy | Live system integrations |
| Create + track DSR (Case ID, 6 stages) | Email/SMS notifications | Legal-grade audit signing |
| Smart routing to data owners | Consent receipt PDF export | Payment / billing |
| DPO dashboard + decision actions | Analytics dashboard | Mobile native app |
| Consent Center + My Data Map | | |

## 4. Demo flow (what judges see)

1. Land on portal → pick a real-life situation ("I want to know what data you hold about me").
2. Wizard recommends **Right of Access** and explains it in plain language.
3. **Impact Preview** shows what will / won't change.
4. Verify identity (mock OTP) → submit → get **Case ID DSR-2026-0148**.
5. **Parcel tracker** shows live status and ETA.
6. Switch to **DPO Portal**: the new case appears, auto-routed to CRM + Marketing + Core.
7. DPO verifies, collects data, and **approves** — subject sees status flip to "Completed", audit log records everything.

## 5. Team split (suggested)

| Role | Owns |
|---|---|
| Frontend A | Data Subject Portal (wizard, impact, tracking) |
| Frontend B | DPO Portal + Consent Center + Data Map |
| Backend | API, routing engine, data model, audit log |
| PM / Design | Pitch deck, demo script, plain-language copy, UX polish |

## 6. Timeline (48h hackathon)

- **H0–4:** Lock scope, finalize wizard rules & impact copy, scaffold repo (done — this project).
- **H4–20:** Build core flows (wizard → request → tracking → DPO decision).
- **H20–32:** Consent Center, Data Map, smart routing polish, seed realistic data.
- **H32–40:** Impact Preview copy, accessibility pass (Track 5 crossover), bug fixing.
- **H40–46:** Demo script rehearsal, pitch deck, record backup video.
- **H46–48:** Buffer + submit.

## 7. Success metrics (story for judges)

- Time to submit a valid request: minutes, not days.
- % of requests correctly routed on first pass.
- 0 requests lost — every case has an ID and audit trail.
- Reduced follow-up contacts (self-service tracking).

## 8. Risks & mitigations

- **Over-scoping** → strict MVP list above; mock everything non-core.
- **Legal accuracy** → all recommendations labeled "guidance only, org must verify".
- **Demo fragility** → seeded deterministic data; offline-capable (no external APIs).
