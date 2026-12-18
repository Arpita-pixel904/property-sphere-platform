import { Router } from "express";
import { createRentPaymentOrder, verifyPaymentWebhook } from "../integrations/paymentGateway.js";
import { sendNotification } from "../integrations/notificationService.js";

const router = Router();

router.post("/payments/order", (req, res) => {
  try {
    const order = createRentPaymentOrder(req.body);
    res.status(201).json({ data: order });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/payments/webhook", (req, res) => {
  try {
    const result = verifyPaymentWebhook(req.body);
    res.json({ data: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/notifications/send", (req, res) => {
  try {
    const receipt = sendNotification(req.body);
    res.status(201).json({ data: receipt });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;