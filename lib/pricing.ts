export type PaidPlanId = 'pro' | 'max';
export type PlanId = 'free' | PaidPlanId;
export type BillingCycle = 'monthly' | 'yearly';

export const PLAN_IDS: readonly PlanId[] = ['free', 'pro', 'max'] as const;
export const PAID_PLAN_IDS: readonly PaidPlanId[] = ['pro', 'max'] as const;

/**
 * Display prices mirror `shared/billing/plans.ts` (PLAN_DISPLAY_PRICES) in the
 * gloaming-reader repository. Real charges live in the payment platform.
 */
export const PLAN_PRICES: Record<
  PlanId,
  { monthly: number; yearly: number; regularMonthly: number; regularYearly: number }
> = {
  free: { monthly: 0, yearly: 0, regularMonthly: 0, regularYearly: 0 },
  pro: { monthly: 6.9, yearly: 59, regularMonthly: 8.9, regularYearly: 69 },
  max: { monthly: 14.9, yearly: 119, regularMonthly: 17.9, regularYearly: 149 },
};

/** Default quotas mirror DEFAULT_PLAN_QUOTAS in gloaming-reader. */
export const PLAN_QUOTAS: Record<PlanId, { aiPerDay: number; ttsPerDay: number; ttsPerMonth: number; books: number }> =
  {
    free: { aiPerDay: 40, ttsPerDay: 15_000, ttsPerMonth: 60_000, books: 20 },
    pro: { aiPerDay: 300, ttsPerDay: 50_000, ttsPerMonth: 200_000, books: 300 },
    max: { aiPerDay: 1_000, ttsPerDay: 100_000, ttsPerMonth: 500_000, books: 1_000 },
  };

/** `$6.9` style display for early-bird / regular prices. */
export function formatUsd(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

/** Yearly price broken down per month, e.g. `$4.92`. */
export function yearlyMonthlyEquivalent(plan: PaidPlanId): string {
  return (PLAN_PRICES[plan].yearly / 12).toFixed(2);
}

/** Percentage saved by paying yearly instead of 12 monthly payments. Pro ≈ 29%, Max ≈ 33%. */
export function yearlySavingsPercent(plan: PaidPlanId): number {
  const { monthly, yearly } = PLAN_PRICES[plan];
  return Math.round((1 - yearly / (monthly * 12)) * 100);
}

export function formatNumber(value: number, locale: 'zh' | 'en'): string {
  return value.toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US');
}
