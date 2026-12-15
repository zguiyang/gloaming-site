import type { Metadata } from 'next';

import { PRICING_TEXT } from '@/content/pricing';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { PricingView } from '@/views/pricing-view';

const content = pick(PRICING_TEXT, 'en');

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'pricing',
  title: content.meta.title,
  description: content.meta.description,
});

export default function PricingPage() {
  return <PricingView locale="en" />;
}
