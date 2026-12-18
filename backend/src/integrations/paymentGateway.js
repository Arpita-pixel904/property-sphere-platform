export function createRentPaymentOrder({ leaseId, amountInr, tenantEmail }) {
  if (!leaseId || amountInr <= 0 || !tenantEmail) {
    throw new Error("leaseId, positive amountInr, and tenantEmail are required");
  }
  return {
    orderId: `ORD-${Date.now().toString().slice(-6)}`,
    provider: "razorpay_sandbox",
    leaseId,
    amountInr,
    currency: "INR",
    status: "CREATED",
    createdAt: new Date().toISOString(),
  };
}

export function verifyPaymentWebhook({ orderId, paymentId, status }) {
  const validStatuses = ["CAPTURED", "FAILED"];
  if (!orderId || !paymentId || !validStatuses.includes(status)) {
    throw new Error("Invalid payment webhook payload");
  }
  return {
    orderId,
    paymentId,
    verified: status === "CAPTURED",
    status,
    processedAt: new Date().toISOString(),
  };
}