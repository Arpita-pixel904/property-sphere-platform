const ALLOWED_TRANSITIONS = {
  New: ["Visit Scheduled", "Closed"],
  "Visit Scheduled": ["Application Submitted", "Closed"],
  "Application Submitted": ["Lease Active", "Rejected"],
  "Lease Active": ["Renewed", "Terminated"],
  Renewed: ["Renewed", "Terminated"],
  Rejected: [],
  Closed: [],
  Terminated: [],
};

export function canTransition(currentState, nextState) {
  const allowed = ALLOWED_TRANSITIONS[currentState] || [];
  return allowed.includes(nextState);
}

export function transitionState(currentState, nextState) {
  if (!canTransition(currentState, nextState)) {
    throw new Error(`Invalid lifecycle transition from '${currentState}' to '${nextState}'`);
  }
  return nextState;
}

export function calculateProratedRent(monthlyRent, activeDays, totalDaysInMonth = 30) {
  if (monthlyRent <= 0 || activeDays <= 0 || totalDaysInMonth <= 0) return 0;
  const clampedDays = Math.min(activeDays, totalDaysInMonth);
  return Math.round((monthlyRent / totalDaysInMonth) * clampedDays * 100) / 100;
}

export function calculateDepositSettlement(depositAmount, unpaidRent = 0, damageDeduction = 0) {
  const totalDeductions = Math.max(0, unpaidRent) + Math.max(0, damageDeduction);
  const refundAmount = Math.max(0, depositAmount - totalDeductions);
  const amountDue = Math.max(0, totalDeductions - depositAmount);
  return {
    depositAmount,
    totalDeductions,
    refundAmount,
    amountDue,
  };
}