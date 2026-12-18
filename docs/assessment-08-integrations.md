# Assessment 08 — Property Integrations

## Endpoints
- `POST /api/v1/integrations/payments/order` — Create sandbox rent payment order
- `POST /api/v1/integrations/payments/webhook` — Verify payment webhook status (`CAPTURED`/`FAILED`)
- `POST /api/v1/integrations/notifications/send` — Send `email`, `sms`, or `whatsapp` notification

## Run Tests
```bash
node --test backend/src/__tests__/integrations.test.js