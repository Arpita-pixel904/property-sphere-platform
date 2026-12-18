# Assessment 02 — Property Backend APIs

## Endpoints
- `GET /api/v1/health` — Service health check
- `GET /api/v1/properties?q=&status=` — Search & filter properties
- `POST /api/v1/properties` — Create property listing (Zod validated)
- `GET /api/v1/leases` | `POST /api/v1/leases` — Manage leases
- `GET /api/v1/maintenance` | `POST /api/v1/maintenance` — Maintenance tickets
- `GET /api/v1/inquiries` | `POST /api/v1/inquiries` — Prospect inquiries

## Run & Test
```bash
cd backend
npm install
npm test
npm run dev