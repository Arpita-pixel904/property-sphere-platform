import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "propertysphere-dev-secret-2026";

const DEMO_USERS = [
  { id: "USR-1", name: "Rajesh Deshmukh", email: "owner@propertysphere.com", role: "owner" },
  { id: "USR-2", name: "Amit Kulkarni", email: "broker@propertysphere.com", role: "broker" },
  { id: "USR-3", name: "Rohan Sharma", email: "tenant@propertysphere.com", role: "tenant" },
  { id: "USR-4", name: "Admin User", email: "admin@propertysphere.com", role: "admin" },
];

router.post("/login", (req, res) => {
  const { email } = req.body;
  const user = DEMO_USERS.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "INVALID_CREDENTIALS", message: "Demo user not found" });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.json({ token, user });
});

export default router;