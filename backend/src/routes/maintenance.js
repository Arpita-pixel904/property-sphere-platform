import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createMaintenanceSchema } from "../validators/schemas.js";
import { findPropertyById, generateId } from "../services/rentalService.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ count: db.maintenance.length, data: db.maintenance });
});

router.post("/", (req, res) => {
  const parsed = createMaintenanceSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", details: parsed.error.flatten() });
  }
  const property = findPropertyById(parsed.data.propertyId);
  if (!property) return res.status(404).json({ error: "Property not found" });

  const ticket = {
    id: generateId("MNT", db.maintenance),
    ...parsed.data,
    propertyTitle: property.title,
    status: "Open",
  };
  db.maintenance.push(ticket);
  res.status(201).json({ data: ticket });
});

export default router;