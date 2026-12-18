import { Router } from "express";

const router = Router();

const INCIDENT_PLAYBOOKS = {
  db_outage: {
    severity: "SEV-1",
    impact: "PostgreSQL pool exhausted; lease and property writes paused.",
    mitigation: [
      "Switch read endpoints to in-memory fallback store",
      "Restart propertysphere-db container or verify Render DB status",
      "Drain stuck connections and restore normal traffic",
    ],
  },
  payment_webhook_delay: {
    severity: "SEV-2",
    impact: "Rent payment confirmations delayed beyond 5 minutes.",
    mitigation: [
      "Queue unverified webhooks for exponential backoff retry",
      "Notify tenants that payment confirmation is processing",
      "Reconcile order IDs against razorpay_sandbox logs",
    ],
  },
  geo_service_down: {
    severity: "SEV-3",
    impact: "Nearby Haversine distance search temporarily unavailable.",
    mitigation: [
      "Fallback to text-based location search in /api/v1/properties?q=",
      "Redeploy propertysphere-geo-search on Render",
    ],
  },
};

router.post("/simulate", (req, res) => {
  const { scenario } = req.body;
  const playbook = INCIDENT_PLAYBOOKS[scenario];
  if (!playbook) {
    return res.status(400).json({
      error: "UNKNOWN_SCENARIO",
      availableScenarios: Object.keys(INCIDENT_PLAYBOOKS),
    });
  }

  res.status(200).json({
    incidentId: `INC-${Date.now().toString().slice(-5)}`,
    scenario,
    status: "SIMULATED",
    triggeredAt: new Date().toISOString(),
    ...playbook,
  });
});

export default router;