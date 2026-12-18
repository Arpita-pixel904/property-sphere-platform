# Assessment 06 — FastAPI Geospatial Search

## Endpoints
- `GET /health` — Service health check
- `GET /api/v1/geo/nearby?lat=18.5590&lon=73.7868&radius_km=10` — Find properties sorted by Haversine distance (km)

## Run & Test
```bash
cd geo_search_service
pip install -r requirements.txt
pytest
uvicorn main:app --reload --port 8000