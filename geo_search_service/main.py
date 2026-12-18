import math
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, Query

app = FastAPI(title="PropertySphere Geospatial Search API", version="1.0.0")

PROPERTIES: List[Dict[str, Any]] = [
    {
        "id": "PROP-101",
        "title": "Skyline Residency 3BHK",
        "location": "Baner, Pune",
        "lat": 18.5590,
        "lon": 73.7868,
        "rent": 38000,
        "status": "Available",
    },
    {
        "id": "PROP-102",
        "title": "Greenwood Villa",
        "location": "Kothrud, Pune",
        "lat": 18.5074,
        "lon": 73.8077,
        "rent": 65000,
        "status": "Occupied",
    },
    {
        "id": "PROP-103",
        "title": "TechPark Studio Office",
        "location": "Hinjawadi Phase 2, Pune",
        "lat": 18.5913,
        "lon": 73.7389,
        "rent": 28000,
        "status": "Available",
    },
]


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate distance in kilometers between two lat/lon points."""
    r = 6371.0
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lon / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(r * c, 2)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "propertysphere-geo-search"}


@app.get("/api/v1/geo/nearby")
def find_nearby_properties(
    lat: float = Query(..., description="Latitude of search center"),
    lon: float = Query(..., description="Longitude of search center"),
    radius_km: float = Query(10.0, gt=0, description="Search radius in km"),
    status: Optional[str] = Query(None, description="Optional property status filter"),
):
    results = []
    for prop in PROPERTIES:
        if status and prop["status"].lower() != status.lower():
            continue
        dist = haversine_km(lat, lon, prop["lat"], prop["lon"])
        if dist <= radius_km:
            results.append({**prop, "distance_km": dist})

    results.sort(key=lambda x: x["distance_km"])
    return {"count": len(results), "radius_km": radius_km, "data": results}