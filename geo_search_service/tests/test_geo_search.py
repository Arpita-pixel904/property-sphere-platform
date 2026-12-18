import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from main import haversine_km, find_nearby_properties, health_check


def test_health_check():
    res = health_check()
    assert res["status"] == "ok"


def test_haversine_km_same_point():
    assert haversine_km(18.5590, 73.7868, 18.5590, 73.7868) == 0.0


def test_find_nearby_properties():
    # Search around Baner, Pune within 10 km
    res = find_nearby_properties(lat=18.5590, lon=73.7868, radius_km=10.0, status=None)
    assert res["count"] >= 2
    assert res["data"][0]["id"] == "PROP-101"