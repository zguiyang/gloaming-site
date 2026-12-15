import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { SITE_TEXT } from '@/content/site';
import { TOPIC_KEYS, TOPIC_LABELS } from '@/content/topics';
import { pick, type Locale } from '@/lib/i18n';
import { LEGAL_NAV_KEYS, routePath } from '@/lib/routes';
import { APP_LIBRARY_URL, APP_PRICING_URL, GITHUB_URL, SUPPORT_EMAIL } from '@/lib/site-config';

const FOOTER_PRODUCT_KEYS = ['pricing', 'faq', 'changelog', 'about'] as const;

const linkClass = 'text-sm text-muted-foreground transition-colors hover:text-foreground';

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="type-meta text-muted-foreground">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const text = pick(SITE_TEXT, locale);

  const resources = [
    { label: text.footer.resources.app, href: APP_LIBRARY_URL, external: true },
    { label: text.footer.resources.appPricing, href: APP_PRICING_URL, external: true },
    { label: text.footer.resources.github, href: GITHUB_URL, external: true },
    { label: text.footer.resources.contact, href: `mailto:${SUPPORT_EMAIL}`, external: false },
  ];

  return (
    <footer className="border-t border-outline-variant bg-background">
      <div className="container py-10 lg:py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex max-w-xs flex-col gap-3 md:col-span-2 lg:col-span-4">
            <Link href={routePath(locale, 'home')} className="flex w-fit items-center gap-2.5">
              <Image src="/brand/gloaming-mark.png" alt="" width={256} height={216} className="h-7 w-auto" />
              <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
                {text.brandName}
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">{text.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-8 lg:grid-cols-4 lg:gap-6">
            <FooterColumn title={text.footer.productTitle}>
              {FOOTER_PRODUCT_KEYS.map((key) => (
                <li key={key}>
                  <Link href={routePath(locale, key)} className={linkClass}>
                    {text.nav[key]}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={text.footer.guidesTitle}>
              {TOPIC_KEYS.map((key) => (
                <li key={key}>
                  <Link href={routePath(locale, key)} className={linkClass}>
                    {TOPIC_LABELS[locale][key]}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={text.footer.legalTitle}>
              {LEGAL_NAV_KEYS.map((key) => (
                <li key={key}>
                  <Link href={routePath(locale, key)} className={linkClass}>
                    {text.footer.legal[key]}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={text.footer.resourcesTitle}>
              {resources.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {item.label}
                    </a>
                  ) : (
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>

        <p className="mt-10 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          {text.footer.copyright} · {text.footer.licenseNote}
        </p>
      </div>
    </footer>
  );
}
