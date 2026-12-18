# Assessment 07 — Rental Lifecycle Engine

## Implemented Features
- Rental state machine (`New` -> `Visit Scheduled` -> `Application Submitted` -> `Lease Active` -> `Renewed` / `Terminated`)
- `POST /api/v1/lifecycle/transition` — Validate state transitions
- `POST /api/v1/lifecycle/prorated-rent` — Calculate mid-month prorated rent
- `POST /api/v1/lifecycle/deposit-settlement` — Compute security deposit refund or balance due

## Run Tests
```bash
cd backend
node --test src/__tests__/lifecycle.test.js