# Assessment 09 — Docker Property Stack

## Services in `docker-compose.yml`
- `postgres` (PostgreSQL 16) on port `5432` — auto-initializes `schema.sql` and `seed.sql`
- `backend` (Node.js/Express) on port `4000`
- `geo-search` (FastAPI) on port `8000`
- `frontend` (Next.js) on port `3000`

## Run Full Stack
```bash
docker compose up --build