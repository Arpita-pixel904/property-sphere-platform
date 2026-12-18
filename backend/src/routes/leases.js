import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createLeaseSchema } from "../validators/schemas.js";
import { findPropertyById, generateId } from "../services/rentalService.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ count: db.leases.length, data: db.leases });
});

router.post("/", (req, res) => {
  const parsed = createLeaseSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", details: parsed.error.flatten() });
  }
  const property = findPropertyById(parsed.data.propertyId);
  if (!property) return res.status(404).json({ error: "Property not found" });

  const newLease = {
    id: generateId("LS", db.leases),
    ...parsed.data,
    propertyTitle: property.title,
    status: "Active",
  };
  property.status = "Occupied";
  db.leases.push(newLease);
  res.status(201).json({ data: newLease });
});

export default router;