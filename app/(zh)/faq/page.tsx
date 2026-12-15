import type { Metadata } from 'next';

import { FAQ_TEXT } from '@/content/faq';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { FaqView } from '@/views/faq-view';

const content = pick(FAQ_TEXT, 'zh');

export const metadata: Metadata = buildPageMetadata({
  locale: 'zh',
  route: 'faq',
  title: content.meta.title,
  description: content.meta.description,
});

export default function FaqPage() {
  return <FaqView locale="zh" />;
}
