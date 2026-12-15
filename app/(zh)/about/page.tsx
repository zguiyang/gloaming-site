import type { Metadata } from 'next';

import { ABOUT_TEXT } from '@/content/about';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { AboutView } from '@/views/about-view';

const content = pick(ABOUT_TEXT, 'zh');

export const metadata: Metadata = buildPageMetadata({
  locale: 'zh',
  route: 'about',
  title: content.meta.title,
  description: content.meta.description,
});

export default function AboutPage() {
  return <AboutView locale="zh" />;
}
