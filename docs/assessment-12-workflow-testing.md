# Assessment 12 — Property Workflow Testing

## End-to-End Test Scenario (`workflow.e2e.test.js`)
1. Create a new property listing (`POST /api/v1/properties`)
2. Submit a prospect inquiry (`POST /api/v1/inquiries`)
3. Verify valid (`200`) and invalid (`409`) lifecycle state transitions
4. Activate a lease agreement (`POST /api/v1/leases`)
5. Log a maintenance request (`POST /api/v1/maintenance`)
6. Generate a sandbox rent payment order (`POST /api/v1/integrations/payments/order`)

## Run Test
```bash
node --test backend/src/__tests__/workflow.e2e.test.js