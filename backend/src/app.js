import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js";
import propertiesRouter from "./routes/properties.js";
import leasesRouter from "./routes/leases.js";
import maintenanceRouter from "./routes/maintenance.js";
import inquiriesRouter from "./routes/inquiries.js";
import lifecycleRouter from "./routes/lifecycle.js";
import integrationsRouter from "./routes/integrations.js";
import incidentsRouter from "./routes/incidents.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok", service: "propertysphere-backend", timestamp: new Date().toISOString() });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/properties", propertiesRouter);
app.use("/api/v1/leases", leasesRouter);
app.use("/api/v1/maintenance", maintenanceRouter);
app.use("/api/v1/inquiries", inquiriesRouter);
app.use("/api/v1/lifecycle", lifecycleRouter);
app.use("/api/v1/integrations", integrationsRouter);
app.use("/api/v1/incidents", incidentsRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "ROUTE_NOT_FOUND" });
});

export default app;