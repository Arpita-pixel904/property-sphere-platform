import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createInquirySchema } from "../validators/schemas.js";
import { findPropertyById, generateId } from "../services/rentalService.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ count: db.inquiries.length, data: db.inquiries });
});

router.post("/", (req, res) => {
  const parsed = createInquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", details: parsed.error.flatten() });
  }
  const property = findPropertyById(parsed.data.propertyId);
  if (!property) return res.status(404).json({ error: "Property not found" });

  const inquiry = {
    id: generateId("INQ", db.inquiries),
    ...parsed.data,
    status: "New",
  };
  db.inquiries.push(inquiry);
  res.status(201).json({ data: inquiry });
});

export default router;