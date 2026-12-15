import type { Locale } from '@/lib/i18n';
import { PLAN_IDS, PLAN_PRICES } from '@/lib/pricing';
import { routePath, type RouteKey } from '@/lib/routes';
import { APP_PRICING_URL, GITHUB_URL, LICENSE_URL, SITE_URL, SUPPORT_EMAIL } from '@/lib/site-config';
import { TOPIC_KEYS, TOPIC_LABELS, type TopicKey } from '@/content/topics';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/* Brand social profiles (verified real accounts, 2026-12-15). Keep URLs canonical: no tracking params. */
const X_PROFILE_URL = 'https://x.com/ZgyangG';
const XHS_PROFILE_URL = 'https://www.xiaohongshu.com/user/profile/6639e2ab000000000303125b';
const PRODUCT_HUNT_URL = 'https://www.producthunt.com/products/gloaming-reader';

const APP_DESCRIPTION: Record<Locale, string> = {
  zh: '面向中文英语学习者的 AI 原生英语阅读环境：导入自己的 EPUB，在阅读页点词查询、双语对照、页内问 AI 与 TTS 朗读。',
  en: 'AI-native English reading environment for Chinese learners: bring your own EPUB, tap to look up words, read bilingual translations, ask AI in the page, and listen with TTS.',
};

const PAGE_LABELS: Record<Locale, Record<Exclude<RouteKey, 'home' | TopicKey>, string>> = {
  zh: {
    pricing: '定价',
    faq: '常见问题',
    changelog: '更新日志',
    about: '关于',
    terms: '服务条款',
    privacy: '隐私政策',
    aup: 'AI 使用规范',
    refund: '退款政策',
  },
  en: {
    pricing: 'Pricing',
    faq: 'FAQ',
    changelog: 'Changelog',
    about: 'About',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    aup: 'Acceptable Use Policy',
    refund: 'Refund Policy',
  },
};

export type SubRouteKey = Exclude<RouteKey, 'home'>;

function isTopicKey(route: string): route is TopicKey {
  return (TOPIC_KEYS as readonly string[]).includes(route);
}

function pageLabel(locale: Locale, route: SubRouteKey): string {
  return isTopicKey(route) ? TOPIC_LABELS[locale][route] : PAGE_LABELS[locale][route];
}

export function jsonLdGraph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Gloaming Reader',
    alternateName: '书灯阅读',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.png`,
    email: SUPPORT_EMAIL,
    founder: {
      '@type': 'Person',
      name: 'zguiyang',
      url: 'https://github.com/zguiyang',
      sameAs: [X_PROFILE_URL, 'https://zhaoguiyang.com'],
    },
    sameAs: [GITHUB_URL, X_PROFILE_URL, XHS_PROFILE_URL],
  };
}

export function websiteNode(locale: Locale, description: string) {
  return {
    '@type': 'WebSite',
    name: 'Gloaming Reader',
    url: `${SITE_URL}${routePath(locale, 'home')}`,
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
    description,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function softwareApplicationNode(locale: Locale) {
  return {
    '@type': 'SoftwareApplication',
    name: 'Gloaming Reader',
    alternateName: '书灯阅读',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/`,
    description: APP_DESCRIPTION[locale],
    license: LICENSE_URL,
    isAccessibleForFree: true,
    offers: PLAN_IDS.map((plan) => ({
      '@type': 'Offer',
      name: plan,
      price: PLAN_PRICES[plan].monthly,
      priceCurrency: 'USD',
      url: APP_PRICING_URL,
    })),
    sameAs: [PRODUCT_HUNT_URL],
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function breadcrumbNode(locale: Locale, route: SubRouteKey) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'zh' ? '首页' : 'Home',
        item: `${SITE_URL}${routePath(locale, 'home')}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageLabel(locale, route),
        item: `${SITE_URL}${routePath(locale, route)}`,
      },
    ],
  };
}
