import { Router } from "express";
import {
  canTransition,
  calculateProratedRent,
  calculateDepositSettlement,
} from "../services/lifecycleEngine.js";

const router = Router();

router.post("/transition", (req, res) => {
  const { currentState, nextState } = req.body;
  if (!currentState || !nextState) {
    return res.status(400).json({ error: "currentState and nextState are required" });
  }
  const valid = canTransition(currentState, nextState);
  if (!valid) {
    return res.status(409).json({
      error: "INVALID_TRANSITION",
      message: `Cannot transition from '${currentState}' to '${nextState}'`,
    });
  }
  res.json({ from: currentState, to: nextState, status: "TRANSITIONED" });
});

router.post("/prorated-rent", (req, res) => {
  const { monthlyRent, activeDays, totalDaysInMonth } = req.body;
  const amount = calculateProratedRent(
    Number(monthlyRent),
    Number(activeDays),
    Number(totalDaysInMonth || 30)
  );
  res.json({ monthlyRent, activeDays, proratedAmount: amount });
});

router.post("/deposit-settlement", (req, res) => {
  const { depositAmount, unpaidRent = 0, damageDeduction = 0 } = req.body;
  const settlement = calculateDepositSettlement(
    Number(depositAmount),
    Number(unpaidRent),
    Number(damageDeduction)
  );
  res.json(settlement);
});

export default router;