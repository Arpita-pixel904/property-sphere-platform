import { z } from "zod";

export const createPropertySchema = z.object({
  title: z.string().min(3),
  location: z.string().min(3),
  type: z.enum(["Apartment", "Villa", "Commercial"]),
  bhk: z.number().int().min(1).max(10),
  rent: z.number().positive(),
  deposit: z.number().nonnegative(),
  areaSqFt: z.number().positive(),
  status: z.enum(["Available", "Occupied", "Maintenance"]).default("Available"),
  ownerName: z.string().min(2),
  brokerName: z.string().min(2),
});

export const createLeaseSchema = z.object({
  propertyId: z.string().min(1),
  tenantName: z.string().min(2),
  startDate: z.string().min(8),
  endDate: z.string().min(8),
  monthlyRent: z.number().positive(),
});

export const createMaintenanceSchema = z.object({
  propertyId: z.string().min(1),
  issue: z.string().min(5),
  priority: z.enum(["Low", "Medium", "High"]).default("Medium"),
  reportedBy: z.string().min(2),
});

export const createInquirySchema = z.object({
  propertyId: z.string().min(1),
  prospectName: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(5),
});