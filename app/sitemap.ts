import type { MetadataRoute } from 'next';

import { LOCALES } from '@/lib/i18n';
import { ROUTE_KEYS, routePath } from '@/lib/routes';
import { SITE_URL } from '@/lib/site-config';

export const dynamic = 'force-static';

const LAST_MODIFIED = new Date('2026-12-15T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    ROUTE_KEYS.map((key) => ({
      url: `${SITE_URL}${routePath(locale, key)}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: key === 'changelog' ? ('weekly' as const) : ('monthly' as const),
      priority: key === 'home' ? 1 : 0.6,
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
