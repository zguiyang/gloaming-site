'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { Locale } from '@/lib/i18n';

function normalizePath(path: string): string {
  if (!path) return '/';
  if (path === '/') return '/';
  return `${path.replace(/\/+$/, '')}/`;
}

/** Maps the current path to the same page in the other locale (zh at root, en under /en). */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const current = normalizePath(pathname);
  if (targetLocale === 'en') {
    if (current === '/') return '/en/';
    if (current.startsWith('/en/')) return current;
    return `/en${current}`;
  }
  if (current === '/en/') return '/';
  if (current.startsWith('/en/')) return current.slice(3);
  return current;
}

export function LanguageSwitch({
  targetLocale,
  label,
  shortLabel,
  lang,
}: {
  targetLocale: Locale;
  label: string;
  shortLabel: string;
  lang: string;
}) {
  const pathname = usePathname();
  const href = switchLocalePath(pathname ?? '/', targetLocale);

  return (
    <Link
      href={href}
      hrefLang={lang}
      lang={lang}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center justify-center rounded-full px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
    >
      {shortLabel}
    </Link>
  );
}
