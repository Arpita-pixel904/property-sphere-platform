CREATE TABLE IF NOT EXISTS properties (
    id VARCHAR(20) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('Apartment', 'Villa', 'Commercial')),
    bhk INT NOT NULL CHECK (bhk > 0),
    rent NUMERIC(12, 2) NOT NULL CHECK (rent > 0),
    deposit NUMERIC(12, 2) NOT NULL DEFAULT 0,
    area_sqft INT NOT NULL CHECK (area_sqft > 0),
    status VARCHAR(30) NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Occupied', 'Maintenance')),
    owner_name VARCHAR(100) NOT NULL,
    broker_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leases (
    id VARCHAR(20) PRIMARY KEY,
    property_id VARCHAR(20) NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    tenant_name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    monthly_rent NUMERIC(12, 2) NOT NULL CHECK (monthly_rent > 0),
    status VARCHAR(30) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Expiring Soon', 'Pending', 'Terminated')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS maintenance_requests (
    id VARCHAR(20) PRIMARY KEY,
    property_id VARCHAR(20) NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    issue TEXT NOT NULL,
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High')),
    status VARCHAR(30) NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'Resolved')),
    reported_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inquiries (
    id VARCHAR(20) PRIMARY KEY,
    property_id VARCHAR(20) NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    prospect_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Visit Scheduled', 'Closed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);