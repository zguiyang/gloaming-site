import type { Metadata } from 'next';

import { LEGAL_TEXT } from '@/content/legal';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/views/legal-view';

const doc = pick(LEGAL_TEXT, 'en').docs.privacy;

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'privacy',
  title: doc.metaTitle,
  description: doc.metaDescription,
});

export default function PrivacyPage() {
  return <LegalView locale="en" docKey="privacy" />;
}
