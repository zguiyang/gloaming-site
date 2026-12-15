import type { Locale } from '@/lib/i18n';
import type { RouteKey } from '@/lib/routes';

import { COMPARE_TEXT } from './compare';
import { FEATURE_PAGES_TEXT } from './feature-pages';
import { GUIDE_TEXT } from './guide';

/*
  Topic pages — SEO inner pages from SEO关键词调研-2026-12.md (§4.2).
  Three comparison pages, three feature pages, one how-to guide; every topic
  exists in both locales (zh at root, en under /en) so hreflang pairs stay valid.
*/

export type TopicBlock =
  | { type: 'p'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'steps'; items: { title: string; body: string }[] }
  | { type: 'table'; columns: string[]; rows: string[][]; note?: string };

export type TopicSection = { id: string; heading: string; blocks: TopicBlock[] };

export type TopicDoc = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  /* BLUF lead: positioning + price + quantified facts in the first sentence. */
  lead: string;
  updated: string; // ISO date (UTC)
  sections: TopicSection[];
  faq: { question: string; answer: string }[];
  related: { label: string; route: RouteKey }[];
  cta: { title: string; body: string };
};

export const TOPIC_KEYS = [
  'lingq-alternative',
  'beelinguapp-alternative',
  'mengge-yueduqi-alternative',
  'read-epub-online',
  'epub-yuanzhu-yuedu',
  'shuangyu-duizhao-yuedu',
  'learn-english-by-reading',
] as const;

export type TopicKey = (typeof TOPIC_KEYS)[number];

/** Short labels shared by the footer guides column and breadcrumb structured data. */
export const TOPIC_LABELS: Record<Locale, Record<TopicKey, string>> = {
  zh: {
    'lingq-alternative': 'LingQ 替代对比',
    'beelinguapp-alternative': 'Beelinguapp 替代对比',
    'mengge-yueduqi-alternative': '蒙哥阅读器替代',
    'read-epub-online': '在线 EPUB 阅读器',
    'epub-yuanzhu-yuedu': '英语原版书阅读',
    'shuangyu-duizhao-yuedu': '双语对照阅读',
    'learn-english-by-reading': '用阅读学英语',
  },
  en: {
    'lingq-alternative': 'LingQ Alternative',
    'beelinguapp-alternative': 'Beelinguapp Alternative',
    'mengge-yueduqi-alternative': 'Meerkat Reader Alternative',
    'read-epub-online': 'Read EPUB Online',
    'epub-yuanzhu-yuedu': 'English Original Books',
    'shuangyu-duizhao-yuedu': 'Bilingual Reading',
    'learn-english-by-reading': 'Learn English by Reading',
  },
};

export const TOPIC_TEXT: Record<Locale, Record<TopicKey, TopicDoc>> = {
  zh: { ...COMPARE_TEXT.zh, ...FEATURE_PAGES_TEXT.zh, ...GUIDE_TEXT.zh },
  en: { ...COMPARE_TEXT.en, ...FEATURE_PAGES_TEXT.en, ...GUIDE_TEXT.en },
};
