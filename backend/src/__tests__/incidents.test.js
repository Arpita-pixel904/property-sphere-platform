import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

test("incident simulation returns SEV-1 playbook for db_outage", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const res = await fetch(`${baseUrl}/api/v1/incidents/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scenario: "db_outage" }),
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.severity, "SEV-1");
    assert.ok(Array.isArray(body.mitigation) && body.mitigation.length > 0);
  } finally {
    server.close();
  }
});