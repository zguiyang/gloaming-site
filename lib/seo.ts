import type { Metadata } from 'next';

import { OG_LOCALE, otherLocale, type Locale } from '@/lib/i18n';
import { routePath, type RouteKey } from '@/lib/routes';
import { SITE_URL } from '@/lib/site-config';

export const SITE_NAME = 'Gloaming Reader';

// Lets the post-deploy IndexNow workflow confirm a commit is live before pinging.
export const BUILD_COMMIT = process.env.VERCEL_GIT_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || 'local';

const OG_IMAGE_PATH: Record<Locale, string> = {
  zh: '/og/og-zh.png',
  en: '/og/og-en.png',
};

const OG_IMAGE_ALT: Record<Locale, string> = {
  zh: 'Gloaming Reader — 安静的真实阅读环境',
  en: 'Gloaming Reader — A quiet place for real reading',
};

export function absolutePageUrl(locale: Locale, route: RouteKey): string {
  return `${SITE_URL}${routePath(locale, route)}`;
}

export function buildPageMetadata({
  locale,
  route,
  title,
  description,
}: {
  locale: Locale;
  route: RouteKey;
  title: string;
  description: string;
}): Metadata {
  const url = absolutePageUrl(locale, route);
  const zhUrl = absolutePageUrl('zh', route);
  const enUrl = absolutePageUrl('en', route);
  const image = OG_IMAGE_PATH[locale];
  const imageAlt = OG_IMAGE_ALT[locale];

  return {
    title: { absolute: title },
    description,
    other: {
      'x-build-commit': BUILD_COMMIT,
    },
    alternates: {
      canonical: url,
      languages: {
        'zh-CN': zhUrl,
        en: enUrl,
        'x-default': zhUrl,
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[otherLocale(locale)]],
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}
