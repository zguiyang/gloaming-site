'use client';

import { useState, type ReactNode } from 'react';

import { PRICING_TEXT } from '@/content/pricing';
import { pick, type Locale } from '@/lib/i18n';
import {
  PLAN_IDS,
  PLAN_PRICES,
  PLAN_QUOTAS,
  formatNumber,
  formatUsd,
  yearlyMonthlyEquivalent,
  yearlySavingsPercent,
  type BillingCycle,
} from '@/lib/pricing';
import { APP_LIBRARY_URL, APP_PRICING_URL } from '@/lib/site-config';
import { cn } from '@/lib/utils';

import { ArrowUpRightIcon } from './icons';
import { badgeSoft, buttonPrimary, buttonSecondary, cardPricing, cardPricingFeatured } from './ui';

const CYCLES: readonly BillingCycle[] = ['monthly', 'yearly'];

export function PricingPlans({ locale }: { locale: Locale }) {
  const text = pick(PRICING_TEXT, locale);
  const [cycle, setCycle] = useState<BillingCycle>('monthly');

  return (
    <div>
      {/* Billing switch — workbench segmented pill */}
      <div
        role="group"
        aria-label={text.toggleLabel}
        className="inline-flex rounded-full border border-border bg-card p-1"
      >
        {CYCLES.map((option) => {
          const active = cycle === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setCycle(option)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-colors',
                active ? 'bg-btn-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {option === 'monthly' ? text.monthly : text.yearly}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid items-stretch gap-6 md:grid-cols-3">
        {PLAN_IDS.map((plan) => {
          const featured = plan === 'pro';
          const price = PLAN_PRICES[plan];
          const quotas = PLAN_QUOTAS[plan];
          const paid = plan !== 'free';
          const amount = cycle === 'monthly' ? price.monthly : price.yearly;
          const suffix = paid ? (cycle === 'monthly' ? text.perMonth : text.perYear) : '';
          const ctaHref = paid ? APP_PRICING_URL : APP_LIBRARY_URL;

          let priceHint: ReactNode = null;
          if (plan !== 'free') {
            priceHint =
              cycle === 'yearly' ? (
                <>
                  {text.yearlyEquivalent(yearlyMonthlyEquivalent(plan))}{' '}
                  <span className="font-medium text-accent-foreground">
                    {text.yearlySaveNote(yearlySavingsPercent(plan))}
                  </span>
                </>
              ) : (
                text.monthlyAnnualHint(`$${formatUsd(price.yearly)}${text.perYear}`, yearlySavingsPercent(plan))
              );
          }

          const quotaLines = [
            text.quotaLabels.aiPerDay(formatNumber(quotas.aiPerDay, locale)),
            text.quotaLabels.ttsPerDay(formatNumber(quotas.ttsPerDay, locale)),
            text.quotaLabels.ttsPerMonth(formatNumber(quotas.ttsPerMonth, locale)),
            text.quotaLabels.books(formatNumber(quotas.books, locale)),
          ];

          return (
            <li key={plan} className={cn('flex flex-col', cardPricing, featured && cardPricingFeatured)}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-xl font-semibold text-foreground">{text.plans[plan].name}</h3>
                {featured ? <span className={badgeSoft}>{text.featuredBadge}</span> : null}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text.plans[plan].description}</p>

              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="font-heading text-4xl font-bold tracking-tight text-foreground tabular-nums">
                  ${formatUsd(amount)}
                </span>
                {suffix ? <span className="text-sm text-muted-foreground">{suffix}</span> : null}
              </p>
              <p className="mt-3 min-h-10 text-sm leading-6 text-muted-foreground">
                {paid ? (
                  <>
                    <span className="font-medium text-accent-foreground">{text.earlyBird.badge}</span>
                    <span aria-hidden="true"> · </span>
                  </>
                ) : null}
                {priceHint}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm text-muted-foreground">
                {quotaLines.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>

              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className={cn('mt-8 w-full', featured ? buttonPrimary : buttonSecondary)}
              >
                {text.plans[plan].cta}
                <ArrowUpRightIcon className="size-4" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
