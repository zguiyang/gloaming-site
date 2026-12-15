import type { Metadata } from 'next';

import { TOPIC_TEXT } from '@/content/topics';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { TopicView } from '@/views/topic-view';

const content = pick(TOPIC_TEXT, 'en')['epub-yuanzhu-yuedu'];

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'epub-yuanzhu-yuedu',
  title: content.meta.title,
  description: content.meta.description,
});

export default function EpubYuanzhuYueduPage() {
  return <TopicView locale="en" topicKey="epub-yuanzhu-yuedu" />;
}
