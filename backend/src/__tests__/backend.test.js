import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

test("PropertySphere API health & properties endpoint", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.status, "ok");

    const propRes = await fetch(`${baseUrl}/api/v1/properties`);
    assert.equal(propRes.status, 200);
    const props = await propRes.json();
    assert.ok(props.count >= 2);
  } finally {
    server.close();
  }
});