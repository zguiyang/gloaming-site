import type { Metadata } from 'next';

import { LEGAL_TEXT } from '@/content/legal';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/views/legal-view';

const doc = pick(LEGAL_TEXT, 'zh').docs.aup;

export const metadata: Metadata = buildPageMetadata({
  locale: 'zh',
  route: 'aup',
  title: doc.metaTitle,
  description: doc.metaDescription,
});

export default function AupPage() {
  return <LegalView locale="zh" docKey="aup" />;
}
