import type { Locale } from '@/lib/i18n';

export const ROUTE_KEYS = [
  'home',
  'pricing',
  'faq',
  'changelog',
  'about',
  'terms',
  'privacy',
  'aup',
  'refund',
  'lingq-alternative',
  'beelinguapp-alternative',
  'mengge-yueduqi-alternative',
  'read-epub-online',
  'epub-yuanzhu-yuedu',
  'shuangyu-duizhao-yuedu',
  'learn-english-by-reading',
] as const;

export type RouteKey = (typeof ROUTE_KEYS)[number];

export const PRIMARY_NAV_KEYS = ['home', 'pricing', 'faq', 'changelog', 'about'] as const;
export type PrimaryNavKey = (typeof PRIMARY_NAV_KEYS)[number];

export const LEGAL_NAV_KEYS = ['terms', 'privacy', 'aup', 'refund'] as const;
export type LegalNavKey = (typeof LEGAL_NAV_KEYS)[number];

const SEGMENTS: Record<RouteKey, string> = {
  home: '',
  pricing: 'pricing',
  faq: 'faq',
  changelog: 'changelog',
  about: 'about',
  terms: 'terms',
  privacy: 'privacy',
  aup: 'aup',
  refund: 'refund',
  'lingq-alternative': 'lingq-alternative',
  'beelinguapp-alternative': 'beelinguapp-alternative',
  'mengge-yueduqi-alternative': 'mengge-yueduqi-alternative',
  'read-epub-online': 'read-epub-online',
  'epub-yuanzhu-yuedu': 'epub-yuanzhu-yuedu',
  'shuangyu-duizhao-yuedu': 'shuangyu-duizhao-yuedu',
  'learn-english-by-reading': 'learn-english-by-reading',
};

/** Chinese lives at the root; English lives under /en. Always returns a trailing-slash path. */
export function routePath(locale: Locale, key: RouteKey): string {
  const segment = SEGMENTS[key];
  if (locale === 'zh') {
    return segment ? `/${segment}/` : '/';
  }
  return segment ? `/en/${segment}/` : '/en/';
}

/** In-page anchor path, e.g. `/faq/#self-host` or `/en/faq/#self-host`. */
export function routeAnchor(locale: Locale, key: RouteKey, anchor: string): string {
  return `${routePath(locale, key)}#${anchor}`;
}
