# Assessment 11 — Property CI/CD Pipeline

## Workflow: `.github/workflows/ci.yml`
Triggers on pushes to `main`/`develop` and pull requests to `main`:
1. **Backend Tests:** Runs `npm test`, `lifecycle.test.js`, and `integrations.test.js` on Node 22.
2. **Python Tests:** Runs `pytest` for both `analytics/` and `geo_search_service/` on Python 3.12.
3. **Frontend Build:** Installs dependencies and runs `npm run build` for the Next.js app.