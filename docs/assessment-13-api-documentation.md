# Assessment 13 — Property API Documentation

## OpenAPI Specification
- File: `docs/openapi.yaml` (OpenAPI 3.0.3)
- Covers: Auth, Properties, Leases, Maintenance, Inquiries, Rental Lifecycle Engine, and Payment/Notification Integrations.

## Quick Reference (Base URL: `/api/v1`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Service health check |
| `POST` | `/auth/login` | Login with demo email to get JWT |
| `GET` / `POST` | `/properties` | Search/filter or create property |
| `GET` / `POST` | `/leases` | List or activate leases |
| `GET` / `POST` | `/maintenance` | List or create maintenance tickets |
| `GET` / `POST` | `/inquiries` | List or submit prospect inquiries |
| `POST` | `/lifecycle/transition` | Validate state transitions |
| `POST` | `/lifecycle/prorated-rent` | Calculate prorated rent |
| `POST` | `/lifecycle/deposit-settlement` | Calculate deposit refund/due |
| `POST` | `/integrations/payments/order` | Create sandbox INR order |
| `POST` | `/integrations/payments/webhook` | Verify payment webhook |
| `POST` | `/integrations/notifications/send` | Send notification alert |