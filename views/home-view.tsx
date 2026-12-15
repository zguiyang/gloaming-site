import Link from 'next/link';

import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { LandingShot, SHOT_WIDTH } from '@/components/landing-shot';
import {
  SectionHead,
  badgeSoft,
  bulletDot,
  buttonPrimary,
  buttonSecondary,
  cardPaper,
  cardPricing,
  cardPricingFeatured,
  eyebrowPill,
  labelChip,
  sectionTitle,
  textLink,
} from '@/components/ui';
import { HOME_CONTENT } from '@/content/home';
import { PRICING_TEXT } from '@/content/pricing';
import { pick, type Locale } from '@/lib/i18n';
import { PLAN_IDS, PLAN_PRICES, formatUsd } from '@/lib/pricing';
import { routeAnchor, routePath } from '@/lib/routes';
import { APP_LIBRARY_URL, GITHUB_URL } from '@/lib/site-config';
import { jsonLdGraph, organizationNode, softwareApplicationNode, websiteNode } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

const HERO_SIZES = '(min-width: 1024px) 460px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 3rem)';
const PLATE_SIZES = '(min-width: 1024px) 640px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 3rem)';

function shotSrcSet(src: string): string {
  const base = src.replace(/\.webp$/, '');
  return `${base}-960.webp 960w, ${base}-1440.webp 1440w, ${src} ${SHOT_WIDTH}w`;
}

export function HomeView({ locale }: { locale: Locale }) {
  const content = pick(HOME_CONTENT, locale);
  const pricingText = pick(PRICING_TEXT, locale);
  const { hero, problem, features, boundaries, steps, selfHost, pricing, cta } = content;

  const jsonLd = jsonLdGraph([
    organizationNode(),
    websiteNode(locale, content.meta.description),
    softwareApplicationNode(locale),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. Opening spread — workbench hero: pill eyebrow (inside H1), title column, cropped reader plate */}
      <section aria-labelledby="hero-title" className="border-b border-outline-variant/70">
        <div className="container pt-10 pb-16 sm:pt-12 lg:pt-14 lg:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            <div className="lg:col-span-7">
              <h1 id="hero-title" className="type-display text-[2.5rem] text-balance text-foreground sm:text-[3rem]">
                <span className={cn(eyebrowPill, 'mb-6 flex w-fit max-w-full font-sans leading-4 tracking-normal')}>
                  <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span className="hidden sm:inline">{hero.brandPrefix} ·</span>
                  <span>{hero.eyebrow}</span>
                </span>
                <span className="block">{hero.titleLine1}</span>
                <span className="block">{hero.titleLine2}</span>
              </h1>
              <p className="type-lead mt-6 max-w-xl text-muted-foreground">{hero.lead}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={APP_LIBRARY_URL} target="_blank" rel="noreferrer" className={buttonPrimary}>
                  {hero.primaryCta}
                  <ArrowUpRightIcon className="size-4" />
                </a>
                <Link href={routeAnchor(locale, 'faq', 'self-host')} className={buttonSecondary}>
                  {hero.secondaryCta}
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LandingShot
                src="/landing/shot-reader.webp"
                alt={hero.shotAlt}
                ratio="hero"
                priority
                srcSet={shotSrcSet('/landing/shot-reader.webp')}
                sizes={HERO_SIZES}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. The reality — problem cards beside the lookup shot */}
      <section aria-labelledby="reality-title" className="border-b border-outline-variant/70">
        <div className="container py-16 sm:py-20 lg:py-24">
          <SectionHead id="reality-title" title={problem.title} lead={problem.lead} />

          <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            <ol className="flex flex-col gap-4 lg:col-span-5">
              {problem.items.map((item, index) => (
                <li key={item.title} className={cardPaper}>
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-secondary text-xs font-medium text-muted-foreground tabular-nums"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-7">
              <LandingShot
                src="/landing/shot-help.webp"
                alt={problem.shotAlt}
                ratio="photo"
                srcSet={shotSrcSet('/landing/shot-help.webp')}
                sizes={PLATE_SIZES}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core features — hairline-free paper card grid */}
      <section aria-labelledby="features-title" className="border-b border-outline-variant/70">
        <div className="container py-16 sm:py-20 lg:py-24">
          <SectionHead id="features-title" title={features.title} lead={features.lead} />

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {features.items.map((item) => (
              <li key={item.title} className={cardPaper}>
                <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="font-medium text-muted-foreground">{features.linksLabel}</span>
            {features.links.map((link) => (
              <Link key={link.route} href={routePath(locale, link.route)} className={textLink}>
                {link.label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Boundaries — workbench "what we don't do" cards on the paper wash */}
      <section aria-labelledby="boundaries-title" className="border-b border-outline-variant/70 bg-paper/30">
        <div className="container py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 id="boundaries-title" className={cn(sectionTitle, 'text-center')}>
              {boundaries.title}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {boundaries.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-[14px] border border-outline-variant bg-card p-6"
                >
                  <span className="font-heading text-base text-muted-foreground" aria-hidden="true">
                    ✕
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Steps — neutral step chips, alternating plates */}
      <section aria-labelledby="steps-title" className="border-b border-outline-variant/70">
        <div className="container py-16 sm:py-20 lg:py-24">
          <SectionHead id="steps-title" title={steps.title} />

          <ol className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-24">
            {steps.items.map((item, index) => (
              <li key={item.step} className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
                <div className={cn('lg:col-span-5', index % 2 === 1 && 'lg:order-last')}>
                  <p className={labelChip}>{item.step}</p>
                  <h3 className="type-title mt-4 text-2xl text-foreground sm:text-[1.75rem]">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.body}</p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm font-medium text-foreground">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className={bulletDot} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  <LandingShot
                    src={item.shot}
                    alt={item.shotAlt}
                    ratio="wide"
                    srcSet={shotSrcSet(item.shot)}
                    sizes={PLATE_SIZES}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Open source & self-hosting — spread: heading + actions left, definition list right */}
      <section aria-labelledby="self-host-title" className="border-b border-outline-variant/70">
        <div className="container py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            <div className="lg:col-span-5">
              <h2 id="self-host-title" className={sectionTitle}>
                {selfHost.title}
              </h2>
              <p className="type-lead mt-4 max-w-lg text-muted-foreground">{selfHost.lead}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href={routeAnchor(locale, 'faq', 'self-host')} className={buttonSecondary}>
                  {selfHost.faqLink}
                  <ArrowRightIcon className="size-4" />
                </Link>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(textLink, 'inline-flex items-center gap-2 px-3 text-base')}
                >
                  <GitHubIcon className="size-4" />
                  {selfHost.githubLink}
                </a>
              </div>
            </div>

            <dl className="grid gap-y-8 lg:col-span-7">
              {selfHost.points.map((point) => (
                <div key={point.title} className="grid gap-2 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
                  <dt className="type-heading text-lg text-foreground">{point.title}</dt>
                  <dd className="text-base leading-relaxed text-muted-foreground">{point.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 7. Pricing section — three workbench pricing cards */}
      <section aria-labelledby="home-pricing-title" className="border-b border-outline-variant/70">
        <div className="container py-16 sm:py-20 lg:py-24">
          <SectionHead id="home-pricing-title" title={pricing.title} lead={pricing.lead} />

          <div className="mt-10 lg:mt-12">
            <ul className="grid gap-6 md:grid-cols-3">
              {PLAN_IDS.map((plan) => {
                const price = PLAN_PRICES[plan];
                const isFree = plan === 'free';
                const featured = plan === 'pro';
                return (
                  <li key={plan} className={cn('flex flex-col', cardPricing, featured && cardPricingFeatured)}>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        {pricingText.plans[plan].name}
                      </h3>
                      {featured ? <span className={badgeSoft}>{pricingText.featuredBadge}</span> : null}
                    </div>
                    <p className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-heading text-4xl font-bold tracking-tight text-foreground tabular-nums">
                        ${formatUsd(isFree ? 0 : price.monthly)}
                      </span>
                      {!isFree ? <span className="text-sm text-muted-foreground">{pricingText.perMonth}</span> : null}
                    </p>
                    <p className="mt-3 min-h-6 text-sm leading-6 text-muted-foreground">
                      {!isFree ? (
                        <>
                          <span className="font-medium text-accent-foreground">{pricingText.earlyBird.badge}</span>
                          <span aria-hidden="true"> · </span>
                          {pricing.yearlyHint(`$${formatUsd(price.yearly)}`)}
                        </>
                      ) : null}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {pricingText.plans[plan].description}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8">
              <Link
                href={routePath(locale, 'pricing')}
                className={cn(textLink, 'inline-flex items-center gap-1.5 text-base')}
              >
                {pricing.fullPricingLink}
                <ArrowRightIcon className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 8. Closing — workbench centered close, no inverted band */}
      <section aria-labelledby="final-cta-title">
        <div className="container py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-xl text-center">
            <h2
              id="final-cta-title"
              className="type-display text-[2rem] text-balance text-foreground sm:text-[2.5rem] lg:text-[2.75rem]"
            >
              <span className="block">{cta.titleLine1}</span>
              <span className="block">{cta.titleLine2}</span>
            </h2>
            <p className="type-lead mt-5 text-muted-foreground">{cta.body}</p>
            <a href={APP_LIBRARY_URL} target="_blank" rel="noreferrer" className={cn(buttonPrimary, 'mt-8')}>
              {cta.primary}
              <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
