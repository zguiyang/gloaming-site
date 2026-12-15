import type { Metadata } from 'next';

import { LEGAL_TEXT } from '@/content/legal';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/views/legal-view';

const doc = pick(LEGAL_TEXT, 'en').docs.refund;

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'refund',
  title: doc.metaTitle,
  description: doc.metaDescription,
});

export default function RefundPage() {
  return <LegalView locale="en" docKey="refund" />;
}
