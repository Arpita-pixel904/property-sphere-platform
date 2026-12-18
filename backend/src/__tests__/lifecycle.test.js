import test from "node:test";
import assert from "node:assert/strict";
import {
  canTransition,
  transitionState,
  calculateProratedRent,
  calculateDepositSettlement,
} from "../services/lifecycleEngine.js";

test("lifecycle state machine allows valid transitions and blocks invalid ones", () => {
  assert.equal(canTransition("New", "Visit Scheduled"), true);
  assert.equal(canTransition("Visit Scheduled", "Application Submitted"), true);
  assert.equal(canTransition("New", "Lease Active"), false);
  assert.equal(transitionState("Application Submitted", "Lease Active"), "Lease Active");
  assert.throws(() => transitionState("Terminated", "Lease Active"));
});

test("calculateProratedRent computes accurate mid-month rent", () => {
  assert.equal(calculateProratedRent(30000, 15, 30), 15000);
  assert.equal(calculateProratedRent(30000, 0, 30), 0);
});

test("calculateDepositSettlement computes refund and dues properly", () => {
  const refund = calculateDepositSettlement(100000, 10000, 5000);
  assert.equal(refund.refundAmount, 85000);
  assert.equal(refund.amountDue, 0);

  const due = calculateDepositSettlement(20000, 25000, 5000);
  assert.equal(due.refundAmount, 0);
  assert.equal(due.amountDue, 10000);
});