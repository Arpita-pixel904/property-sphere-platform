import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

test("E2E PropertySphere rental lifecycle workflow", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Create a new property
    const createPropRes = await fetch(`${baseUrl}/api/v1/properties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Emerald Heights 2BHK",
        location: "Wakad, Pune",
        type: "Apartment",
        bhk: 2,
        rent: 26000,
        deposit: 75000,
        areaSqFt: 1120,
        status: "Available",
        ownerName: "Meera Joshi",
        brokerName: "Amit Kulkarni",
      }),
    });
    assert.equal(createPropRes.status, 201);
    const { data: property } = await createPropRes.json();
    assert.ok(property.id);

    // 2. Submit prospect inquiry
    const inquiryRes = await fetch(`${baseUrl}/api/v1/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId: property.id,
        prospectName: "Siddharth Rao",
        email: "siddharth@example.com",
        message: "Interested in scheduling a visit tomorrow.",
      }),
    });
    assert.equal(inquiryRes.status, 201);

    // 3. Validate lifecycle transitions
    const validTransition = await fetch(`${baseUrl}/api/v1/lifecycle/transition`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentState: "New",
        nextState: "Visit Scheduled",
      }),
    });
    assert.equal(validTransition.status, 200);

    const invalidTransition = await fetch(`${baseUrl}/api/v1/lifecycle/transition`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentState: "New",
        nextState: "Lease Active",
      }),
    });
    assert.equal(invalidTransition.status, 409);

    // 4. Create lease (should mark property Occupied)
    const leaseRes = await fetch(`${baseUrl}/api/v1/leases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId: property.id,
        tenantName: "Siddharth Rao",
        startDate: "2026-12-20",
        endDate: "2027-12-19",
        monthlyRent: 26000,
      }),
    });
    assert.equal(leaseRes.status, 201);
    const { data: lease } = await leaseRes.json();

    // 5. Raise maintenance ticket
    const mntRes = await fetch(`${baseUrl}/api/v1/maintenance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId: property.id,
        issue: "Bathroom tap pressure is low",
        priority: "Medium",
        reportedBy: "Siddharth Rao",
      }),
    });
    assert.equal(mntRes.status, 201);

    // 6. Create rent payment order
    const payRes = await fetch(`${baseUrl}/api/v1/integrations/payments/order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leaseId: lease.id,
        amountInr: 26000,
        tenantEmail: "siddharth@example.com",
      }),
    });
    assert.equal(payRes.status, 201);
  } finally {
    server.close();
  }
});