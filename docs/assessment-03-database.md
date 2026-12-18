# Assessment 03 — Property Relational Database

## Tables
- `properties` — Listings, rent, deposit, owner, broker, and availability status
- `leases` — Tenant agreements linked via `property_id` FK
- `maintenance_requests` — Facility tickets linked via `property_id` FK
- `inquiries` — Prospect site-visit requests linked via `property_id` FK

## Run in PostgreSQL (pgAdmin or psql)
1. Create a database named `propertysphere` in pgAdmin.
2. Execute `backend/src/db/schema.sql`.
3. Execute `backend/src/db/seed.sql`.