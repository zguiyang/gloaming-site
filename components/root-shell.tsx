import type { ReactNode } from 'react';

import { SITE_TEXT } from '@/content/site';
import { HTML_LANG, pick, type Locale } from '@/lib/i18n';

import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { ThemeProvider } from './theme-provider';

/**
 * Shared document shell for both root layouts (zh at `/`, en under `/en`).
 * Renders <html> and <body>; each locale has its own root layout under app/(zh) and app/(en).
 */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const text = pick(SITE_TEXT, locale);

  return (
    <html lang={HTML_LANG[locale]} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-float"
          >
            {text.skipToContent}
          </a>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader locale={locale} />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <SiteFooter locale={locale} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
