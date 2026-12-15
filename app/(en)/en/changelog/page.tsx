import type { Metadata } from 'next';

import { CHANGELOG_TEXT } from '@/content/changelog';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { ChangelogView } from '@/views/changelog-view';

const content = pick(CHANGELOG_TEXT, 'en');

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'changelog',
  title: content.meta.title,
  description: content.meta.description,
});

export default function ChangelogPage() {
  return <ChangelogView locale="en" />;
}
