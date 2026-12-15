import Link from 'next/link';

import { ArrowUpRightIcon, GitHubIcon, MailIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import {
  bulletDot,
  buttonPrimary,
  buttonSecondary,
  cardPaper,
  pageTitle,
  sectionTitle,
  subTitle,
  textLink,
} from '@/components/ui';
import { ABOUT_TEXT } from '@/content/about';
import { pick, type Locale } from '@/lib/i18n';
import { routePath } from '@/lib/routes';
import { APP_LIBRARY_URL, GITHUB_ISSUES_URL, GITHUB_URL, LICENSE_URL, SUPPORT_EMAIL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

export function AboutView({ locale }: { locale: Locale }) {
  const text = pick(ABOUT_TEXT, locale);

  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbNode(locale, 'about')])} />

      {/* Masthead — no running head; the page opens on the title and lead */}
      <section className="container pt-10 pb-12 sm:pt-12 lg:pt-14 lg:pb-16">
        <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h1 className={cn(pageTitle, 'lg:col-span-7')}>{text.title}</h1>
          <p className="type-lead text-muted-foreground lg:col-span-5">{text.lead}</p>
        </div>
      </section>

      <div className="container flex flex-col gap-16 pb-16 lg:gap-24 lg:pb-24">
        {/* Essay — reading column with a drop cap */}
        <section aria-labelledby="about-story" className="max-w-2xl">
          <h2 id="about-story" className={subTitle}>
            {text.story.title}
          </h2>
          <div className="type-prose mt-5 flex flex-col gap-4 text-muted-foreground">
            {text.story.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'drop-cap' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Boundaries — paper cards with neutral number badges */}
        <section aria-labelledby="about-boundaries">
          <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
            <h2 id="about-boundaries" className={cn(sectionTitle, 'lg:col-span-5')}>
              {text.boundaries.title}
            </h2>
            <p className="type-lead text-muted-foreground lg:col-span-7 lg:self-end">{text.boundaries.lead}</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {text.boundaries.items.map((item, index) => (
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
          </ul>
        </section>

        {/* Status — plain list beside its heading */}
        <section aria-labelledby="about-status" className="grid gap-x-8 gap-y-5 lg:grid-cols-12">
          <h2 id="about-status" className={cn(sectionTitle, 'lg:col-span-4')}>
            {text.status.title}
          </h2>
          <ul className="flex flex-col gap-3 lg:col-span-8">
            {text.status.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-muted-foreground">
                <span className={bulletDot} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* License — prose in the reading column, links as links */}
        <section aria-labelledby="about-license" className="max-w-2xl">
          <h2 id="about-license" className={subTitle}>
            {text.license.title}
          </h2>
          <div className="type-prose mt-5 flex flex-col gap-4 text-muted-foreground">
            {text.license.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(textLink, 'inline-flex items-center gap-2 text-base')}
            >
              <GitHubIcon className="size-4" />
              {text.license.githubLink}
            </a>
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(textLink, 'inline-flex items-center gap-1.5 text-base')}
            >
              {text.license.licenseLink}
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </div>
        </section>

        {/* Contact */}
        <section
          aria-labelledby="about-contact"
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <div>
            <h2 id="about-contact" className="font-heading text-2xl font-bold tracking-tight text-foreground">
              {text.contact.title}
            </h2>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{text.contact.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
            <a href={GITHUB_ISSUES_URL} target="_blank" rel="noreferrer" className={buttonSecondary}>
              <GitHubIcon className="size-4" />
              {text.contact.githubLabel}
            </a>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className={cn(textLink, 'inline-flex items-center gap-2 px-3 text-base')}
            >
              <MailIcon className="size-4" />
              {text.contact.emailLabel}
            </a>
          </div>
        </section>

        {/* Closing — centered close, no rule */}
        <section aria-labelledby="about-cta">
          <div className="mx-auto max-w-xl text-center">
            <h2
              id="about-cta"
              className="type-display text-[1.75rem] text-balance text-foreground sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              {text.cta.title}
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <a href={APP_LIBRARY_URL} target="_blank" rel="noreferrer" className={buttonPrimary}>
                {text.cta.primary}
                <ArrowUpRightIcon className="size-4" />
              </a>
              <Link
                href={routePath(locale, 'pricing')}
                className={cn(textLink, 'inline-flex items-center gap-1.5 px-3 text-base')}
              >
                {text.cta.secondary}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
