# Assessment 15 — Property Incident Simulation

## Simulated Scenarios (`POST /api/v1/incidents/simulate`)
- `db_outage` (`SEV-1`): PostgreSQL connection exhaustion & fallback playbook
- `payment_webhook_delay` (`SEV-2`): Delayed payment webhook retry & reconciliation
- `geo_service_down` (`SEV-3`): FastAPI geo-search outage & text-search fallback

## Run Test
```bash
node --test backend/src/__tests__/incidents.test.js