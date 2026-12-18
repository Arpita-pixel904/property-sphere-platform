from typing import List, Dict, Any


def calculate_occupancy_rate(properties: List[Dict[str, Any]]) -> float:
    """Calculate percentage of occupied properties."""
    if not properties:
        return 0.0
    occupied = sum(1 for p in properties if p.get("status") == "Occupied")
    return round((occupied / len(properties)) * 100, 2)


def calculate_avg_rent_per_sqft(properties: List[Dict[str, Any]]) -> float:
    """Calculate average monthly rent per square foot."""
    valid = [p for p in properties if p.get("area_sqft", 0) > 0 and p.get("rent", 0) > 0]
    if not valid:
        return 0.0
    ratios = [p["rent"] / p["area_sqft"] for p in valid]
    return round(sum(ratios) / len(ratios), 2)


def summarize_maintenance(tickets: List[Dict[str, Any]]) -> Dict[str, int]:
    """Summarize maintenance tickets by status."""
    summary = {"Open": 0, "In Progress": 0, "Resolved": 0}
    for t in tickets:
        status = t.get("status", "Open")
        summary[status] = summary.get(status, 0) + 1
    return summary


def generate_portfolio_report(
    properties: List[Dict[str, Any]],
    tickets: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """Generate a combined analytics report for PropertySphere."""
    total_rent_potential = sum(p.get("rent", 0) for p in properties)
    return {
        "total_properties": len(properties),
        "occupancy_rate_pct": calculate_occupancy_rate(properties),
        "avg_rent_per_sqft": calculate_avg_rent_per_sqft(properties),
        "total_monthly_rent_potential": total_rent_potential,
        "maintenance_summary": summarize_maintenance(tickets),
    }


if __name__ == "__main__":
    sample_properties = [
        {"id": "PROP-101", "rent": 38000, "area_sqft": 1450, "status": "Available"},
        {"id": "PROP-102", "rent": 65000, "area_sqft": 2600, "status": "Occupied"},
        {"id": "PROP-103", "rent": 28000, "area_sqft": 850, "status": "Available"},
    ]
    sample_tickets = [
        {"id": "MNT-301", "status": "In Progress"},
        {"id": "MNT-302", "status": "Open"},
    ]
    print(generate_portfolio_report(sample_properties, sample_tickets))