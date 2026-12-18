import { Property, Lease, MaintenanceRequest } from "@/types/property";

export const PROPERTIES: Property[] = [
  {
    id: "PROP-101",
    title: "Skyline Residency 3BHK",
    location: "Baner, Pune",
    type: "Apartment",
    bhk: 3,
    rent: 38000,
    deposit: 100000,
    areaSqFt: 1450,
    status: "Available",
    ownerName: "Rajesh Deshmukh",
    brokerName: "Amit Kulkarni",
  },
  {
    id: "PROP-102",
    title: "Greenwood Villa",
    location: "Kothrud, Pune",
    type: "Villa",
    bhk: 4,
    rent: 65000,
    deposit: 200000,
    areaSqFt: 2600,
    status: "Occupied",
    ownerName: "Sunita Joshi",
    brokerName: "Neha Patil",
  },
  {
    id: "PROP-103",
    title: "TechPark Studio Office",
    location: "Hinjawadi Phase 2, Pune",
    type: "Commercial",
    bhk: 1,
    rent: 28000,
    deposit: 80000,
    areaSqFt: 850,
    status: "Available",
    ownerName: "Vikram Malhotra",
    brokerName: "Amit Kulkarni",
  },
];

export const LEASES: Lease[] = [
  {
    id: "LS-501",
    propertyTitle: "Greenwood Villa",
    tenantName: "Rohan Sharma",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    monthlyRent: 65000,
    status: "Expiring Soon",
  },
  {
    id: "LS-502",
    propertyTitle: "Skyline Residency 3BHK",
    tenantName: "Priya Nair",
    startDate: "2026-06-01",
    endDate: "2027-05-31",
    monthlyRent: 38000,
    status: "Active",
  },
];

export const MAINTENANCE_REQUESTS: MaintenanceRequest[] = [
  {
    id: "MNT-301",
    propertyTitle: "Greenwood Villa",
    issue: "Kitchen sink leakage",
    priority: "High",
    status: "In Progress",
    reportedBy: "Rohan Sharma",
  },
  {
    id: "MNT-302",
    propertyTitle: "TechPark Studio Office",
    issue: "AC filter cleaning",
    priority: "Low",
    status: "Open",
    reportedBy: "Facility Manager",
  },
];