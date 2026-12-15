import type { MetadataRoute } from 'next';

import { CHANGELOG_TEXT } from '@/content/changelog';
import { TOPIC_KEYS, TOPIC_TEXT, type TopicKey } from '@/content/topics';
import { LOCALES } from '@/lib/i18n';
import { ROUTE_KEYS, routePath, type RouteKey } from '@/lib/routes';
import { SITE_URL } from '@/lib/site-config';

export const dynamic = 'force-static';

/*
  Real content dates instead of one shared stamp:
  - home/pricing/faq/about: 2026-12-15 SEO copy refresh
  - legal docs: last revised 2026-12-13 (see content/legal.ts)
  - changelog: latest release date from content/changelog.ts
  - topic pages: their own `updated` field
*/
const COPY_REFRESHED = new Date('2026-12-15T00:00:00.000Z');
const LEGAL_UPDATED = new Date('2026-12-13T00:00:00.000Z');
const CHANGELOG_UPDATED = new Date(`${CHANGELOG_TEXT.zh.entries[0].date}T00:00:00.000Z`);
const TOPIC_KEY_SET = new Set<string>(TOPIC_KEYS);
const LEGAL_KEYS = new Set<string>(['terms', 'privacy', 'aup', 'refund']);

function lastModified(key: RouteKey): Date {
  if (key === 'changelog') {
    return CHANGELOG_UPDATED;
  }
  if (TOPIC_KEY_SET.has(key)) {
    return new Date(`${TOPIC_TEXT.zh[key as TopicKey].updated}T00:00:00.000Z`);
  }
  if (LEGAL_KEYS.has(key)) {
    return LEGAL_UPDATED;
  }
  return COPY_REFRESHED;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    ROUTE_KEYS.map((key) => ({
      url: `${SITE_URL}${routePath(locale, key)}`,
      lastModified: lastModified(key),
      changeFrequency: key === 'changelog' ? ('weekly' as const) : ('monthly' as const),
      priority: key === 'home' ? 1 : TOPIC_KEY_SET.has(key) ? 0.8 : 0.6,
      alternates: {
        languages: {
          'zh-CN': `${SITE_URL}${routePath('zh', key)}`,
          en: `${SITE_URL}${routePath('en', key)}`,
          'x-default': `${SITE_URL}${routePath('zh', key)}`,
        },
      },
    })),
  );
}
