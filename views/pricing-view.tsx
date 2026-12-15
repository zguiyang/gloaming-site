import Link from 'next/link';

import { FaqItem } from '@/components/faq-item';
import { ArrowDownIcon, ArrowUpRightIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { PricingPlans } from '@/components/pricing-plans';
import { badgeSoft, bulletDot, pageTitle, textLink } from '@/components/ui';
import { PRICING_TEXT } from '@/content/pricing';
import { pick, type Locale } from '@/lib/i18n';
import { PAID_PLAN_IDS, PLAN_PRICES, formatUsd } from '@/lib/pricing';
import { routePath } from '@/lib/routes';
import { APP_PRICING_URL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

export function PricingView({ locale }: { locale: Locale }) {
  const text = pick(PRICING_TEXT, locale);
  const eb = text.earlyBird;

  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbNode(locale, 'pricing')])} />

      {/* Masthead — title and lead share a line; no running head */}
      <section className="container pt-10 pb-10 sm:pt-12 lg:pt-14 lg:pb-12">
        <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h1 id="pricing-title" className={cn(pageTitle, 'lg:col-span-7')}>
            {text.title}
          </h1>
          <div className="lg:col-span-5">
            <p className="type-lead text-muted-foreground">{text.lead}</p>
            <p className="mt-4">
              <a href="#early-bird" className={cn(textLink, 'inline-flex items-center gap-1.5 text-sm')}>
                {eb.badge}
                <ArrowDownIcon className="size-4" />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/70" aria-labelledby="plans-title">
        <div className="container py-10 lg:py-14">
          <h2 id="plans-title" className="sr-only">
            {text.plansTitle}
          </h2>
          <PricingPlans locale={locale} />
          <p className="type-caption mt-8 max-w-2xl text-muted-foreground">{text.billingNote}</p>
          <p className="mt-3">
            <a
              href={APP_PRICING_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(textLink, 'inline-flex items-center gap-1 text-sm')}
            >
              {text.appLinkLabel}
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </p>
        </div>
      </section>

      <section
        className="border-b border-outline-variant/70 bg-paper/30 py-16 lg:py-20"
        aria-labelledby="included-title"
      >
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <div className="lg:col-span-4">
            <h2 id="included-title" className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              {text.includedTitle}
            </h2>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {text.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className={bulletDot} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">{text.faqTitle}</h2>
            <div className="mt-4">
              {text.faq.map((item) => (
                <FaqItem key={item.question} question={item.question}>
                  <p>{item.answer}</p>
                  {item.link ? (
                    <p className="mt-2">
                      <Link href={routePath(locale, item.link.route)} className={cn(textLink, 'text-sm')}>
                        {item.link.label}
                      </Link>
                    </p>
                  ) : null}
                </FaqItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Early-bird notice — the one featured (ring) card on the page, kept at the bottom. */}
      <section id="early-bird" aria-labelledby="early-bird-title" className="scroll-mt-24 py-16 lg:py-20">
        <div className="container">
          <div className="rounded-2xl border border-primary/40 bg-card shadow-card ring-1 ring-primary/30">
            <div className="grid gap-8 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-10">
              <div className="lg:col-span-5">
                <p>
                  <span className={badgeSoft}>{eb.badge}</span>
                </p>
                <h2
                  id="early-bird-title"
                  className="font-heading mt-4 text-2xl font-bold tracking-tight text-balance text-foreground sm:text-[1.75rem]"
                >
                  {eb.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{eb.body}</p>
              </div>

              <div className="lg:col-span-7">
                {/* Narrow screens: stacked rows so the regular price stays visible without horizontal scrolling. */}
                <ul className="flex flex-col gap-6 sm:hidden">
                  {PAID_PLAN_IDS.map((plan) => {
                    const price = PLAN_PRICES[plan];
                    return (
                      <li key={plan}>
                        <p className="font-heading text-lg font-semibold text-foreground">{text.plans[plan].name}</p>
                        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                          <dt className="type-meta self-center text-muted-foreground">{eb.earlyLabel}</dt>
                          <dd className="text-right font-medium text-foreground tabular-nums">
                            ${formatUsd(price.monthly)}/{eb.monthShort} · ${formatUsd(price.yearly)}/{eb.yearShort}
                          </dd>
                          <dt className="type-meta self-center text-muted-foreground">{eb.regularLabel}</dt>
                          <dd className="text-right text-muted-foreground tabular-nums">
                            ${formatUsd(price.regularMonthly)}/{eb.monthShort} · ${formatUsd(price.regularYearly)}/
                            {eb.yearShort}
                          </dd>
                        </dl>
                      </li>
                    );
                  })}
                </ul>

                <div className="hidden sm:block">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="type-meta border-b border-border text-muted-foreground">
                        <th scope="col" className="pb-2.5 pr-4 font-semibold">
                          {eb.planLabel}
                        </th>
                        <th scope="col" className="pb-2.5 pr-4 font-semibold">
                          {eb.earlyLabel}
                        </th>
                        <th scope="col" className="pb-2.5 font-semibold">
                          {eb.regularLabel}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {PAID_PLAN_IDS.map((plan) => {
                        const price = PLAN_PRICES[plan];
                        return (
                          <tr key={plan} className="border-b border-border/60 last:border-b-0">
                            <th scope="row" className="py-4 pr-4 font-heading text-lg font-semibold text-foreground">
                              {text.plans[plan].name}
                            </th>
                            <td className="py-4 pr-4 tabular-nums">
                              <span className="block font-semibold text-foreground">
                                ${formatUsd(price.monthly)}/{eb.monthShort}
                              </span>
                              <span className="block text-foreground">
                                ${formatUsd(price.yearly)}/{eb.yearShort}
                              </span>
                            </td>
                            <td className="py-4 text-muted-foreground tabular-nums">
                              <span className="block">
                                ${formatUsd(price.regularMonthly)}/{eb.monthShort}
                              </span>
                              <span className="block">
                                ${formatUsd(price.regularYearly)}/{eb.yearShort}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
