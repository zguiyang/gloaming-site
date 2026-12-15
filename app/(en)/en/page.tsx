import type { Metadata } from 'next';

import { HOME_CONTENT } from '@/content/home';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/views/home-view';

const content = pick(HOME_CONTENT, 'en');

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'home',
  title: content.meta.title,
  description: content.meta.description,
});

export default function HomePage() {
  return <HomeView locale="en" />;
}
