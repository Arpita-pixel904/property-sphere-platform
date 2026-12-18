import test from "node:test";
import assert from "node:assert/strict";
import { createRentPaymentOrder, verifyPaymentWebhook } from "../integrations/paymentGateway.js";
import { sendNotification } from "../integrations/notificationService.js";

test("createRentPaymentOrder generates sandbox INR order", () => {
  const order = createRentPaymentOrder({
    leaseId: "LS-501",
    amountInr: 65000,
    tenantEmail: "rohan@example.com",
  });
  assert.equal(order.currency, "INR");
  assert.equal(order.status, "CREATED");
});

test("verifyPaymentWebhook marks CAPTURED payment as verified", () => {
  const res = verifyPaymentWebhook({
    orderId: "ORD-123456",
    paymentId: "PAY-987654",
    status: "CAPTURED",
  });
  assert.equal(res.verified, true);
});

test("sendNotification dispatches email/sms/whatsapp alerts", () => {
  const res = sendNotification({
    channel: "whatsapp",
    recipient: "+919876543210",
    message: "Your rent receipt for June 2026 is ready.",
  });
  assert.equal(res.status, "SENT");
  assert.throws(() =>
    sendNotification({ channel: "pigeon", recipient: "test", message: "hi" })
  );
});