import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createPropertySchema } from "../validators/schemas.js";
import { generateId } from "../services/rentalService.js";

const router = Router();

router.get("/", (req, res) => {
  const { q, status } = req.query;
  let results = [...db.properties];

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query)
    );
  }
  if (status) {
    results = results.filter((p) => p.status.toLowerCase() === String(status).toLowerCase());
  }

  res.json({ count: results.length, data: results });
});

router.get("/:id", (req, res) => {
  const item = db.properties.find((p) => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Property not found" });
  res.json({ data: item });
});

router.post("/", (req, res) => {
  const parsed = createPropertySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", details: parsed.error.flatten() });
  }
  const newProperty = { id: generateId("PROP", db.properties), ...parsed.data };
  db.properties.push(newProperty);
  res.status(201).json({ data: newProperty });
});

export default router;