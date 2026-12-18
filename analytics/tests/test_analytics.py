import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from property_analytics import (
    calculate_occupancy_rate,
    calculate_avg_rent_per_sqft,
    summarize_maintenance,
    generate_portfolio_report,
)


def test_calculate_occupancy_rate():
    props = [
        {"status": "Occupied"},
        {"status": "Available"},
        {"status": "Occupied"},
        {"status": "Maintenance"},
    ]
    assert calculate_occupancy_rate(props) == 50.0
    assert calculate_occupancy_rate([]) == 0.0


def test_calculate_avg_rent_per_sqft():
    props = [
        {"rent": 30000, "area_sqft": 1000},
        {"rent": 40000, "area_sqft": 2000},
    ]
    assert calculate_avg_rent_per_sqft(props) == 25.0


def test_summarize_maintenance():
    tickets = [
        {"status": "Open"},
        {"status": "In Progress"},
        {"status": "Open"},
    ]
    summary = summarize_maintenance(tickets)
    assert summary["Open"] == 2
    assert summary["In Progress"] == 1
    assert summary["Resolved"] == 0


def test_generate_portfolio_report():
    props = [{"rent": 30000, "area_sqft": 1000, "status": "Occupied"}]
    tickets = [{"status": "Resolved"}]
    report = generate_portfolio_report(props, tickets)
    assert report["total_properties"] == 1
    assert report["occupancy_rate_pct"] == 100.0
    assert report["total_monthly_rent_potential"] == 30000