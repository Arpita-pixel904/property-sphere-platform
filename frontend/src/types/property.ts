export type PropertyStatus = "Available" | "Occupied" | "Maintenance";

export interface Property {
  id: string;
  title: string;
  location: string;
  type: "Apartment" | "Villa" | "Commercial";
  bhk: number;
  rent: number;
  deposit: number;
  areaSqFt: number;
  status: PropertyStatus;
  ownerName: string;
  brokerName: string;
}

export interface Lease {
  id: string;
  propertyTitle: string;
  tenantName: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  status: "Active" | "Expiring Soon" | "Pending";
}

export interface MaintenanceRequest {
  id: string;
  propertyTitle: string;
  issue: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved";
  reportedBy: string;
}