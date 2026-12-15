import Image from 'next/image';
import Link from 'next/link';

import { SITE_TEXT } from '@/content/site';
import { otherLocale, pick, type Locale } from '@/lib/i18n';
import { PRIMARY_NAV_KEYS, routePath } from '@/lib/routes';
import { APP_LIBRARY_URL } from '@/lib/site-config';

import { LanguageSwitch } from './language-switch';
import { SiteNav } from './site-nav';
import { ThemeMenu } from './theme-menu';

export function SiteHeader({ locale }: { locale: Locale }) {
  const text = pick(SITE_TEXT, locale);
  const navItems = PRIMARY_NAV_KEYS.map((key) => ({ href: routePath(locale, key), label: text.nav[key] }));

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-sm">
      <div className="container flex flex-wrap items-center gap-x-3 gap-y-2 py-3 lg:flex-nowrap lg:gap-x-8 lg:py-4">
        <Link
          href={routePath(locale, 'home')}
          aria-label={text.brandName}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image src="/brand/gloaming-mark.png" alt="" width={256} height={216} className="h-7 w-auto" />
          <span className="font-heading text-xl font-bold tracking-tight text-foreground">{text.brandWordmark}</span>
        </Link>
        <SiteNav items={navItems} navLabel={text.navLabel} />
        <div className="ml-auto flex shrink-0 items-center gap-0.5 lg:ml-0 lg:gap-1">
          <LanguageSwitch
            targetLocale={otherLocale(locale)}
            label={text.header.switchLanguageLabel}
            shortLabel={text.header.switchLanguageShort}
            lang={text.header.switchLanguageLang}
          />
          <ThemeMenu labels={text.theme} />
          <a
            href={APP_LIBRARY_URL}
            target="_blank"
            rel="noreferrer"
            className="ml-1.5 inline-flex h-10 items-center justify-center rounded-xl bg-btn-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-card transition-[background-color,box-shadow] duration-200 ease-out-soft hover:bg-brand-deep hover:shadow-float sm:px-5"
          >
            {text.header.startReading}
          </a>
        </div>
      </div>
    </header>
  );
}
