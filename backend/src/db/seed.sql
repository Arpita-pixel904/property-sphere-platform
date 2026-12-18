INSERT INTO properties (id, title, location, type, bhk, rent, deposit, area_sqft, status, owner_name, broker_name)
VALUES
  ('PROP-101', 'Skyline Residency 3BHK', 'Baner, Pune', 'Apartment', 3, 38000, 100000, 1450, 'Available', 'Rajesh Deshmukh', 'Amit Kulkarni'),
  ('PROP-102', 'Greenwood Villa', 'Kothrud, Pune', 'Villa', 4, 65000, 200000, 2600, 'Occupied', 'Sunita Joshi', 'Neha Patil'),
  ('PROP-103', 'TechPark Studio Office', 'Hinjawadi Phase 2, Pune', 'Commercial', 1, 28000, 80000, 850, 'Available', 'Vikram Malhotra', 'Amit Kulkarni')
ON CONFLICT (id) DO NOTHING;

INSERT INTO leases (id, property_id, tenant_name, start_date, end_date, monthly_rent, status)
VALUES
  ('LS-501', 'PROP-102', 'Rohan Sharma', '2026-01-01', '2026-12-31', 65000, 'Expiring Soon'),
  ('LS-502', 'PROP-101', 'Priya Nair', '2026-06-01', '2027-05-31', 38000, 'Active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO maintenance_requests (id, property_id, issue, priority, status, reported_by)
VALUES
  ('MNT-301', 'PROP-102', 'Kitchen sink leakage', 'High', 'In Progress', 'Rohan Sharma'),
  ('MNT-302', 'PROP-103', 'AC filter cleaning', 'Low', 'Open', 'Facility Manager')
ON CONFLICT (id) DO NOTHING;

INSERT INTO inquiries (id, property_id, prospect_name, email, message, status)
VALUES
  ('INQ-201', 'PROP-101', 'Ananya Verma', 'ananya@example.com', 'Looking to schedule a site visit this weekend.', 'New')
ON CONFLICT (id) DO NOTHING;