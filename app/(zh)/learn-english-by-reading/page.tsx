import type { Metadata } from 'next';

import { TOPIC_TEXT } from '@/content/topics';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { TopicView } from '@/views/topic-view';

const content = pick(TOPIC_TEXT, 'zh')['learn-english-by-reading'];

export const metadata: Metadata = buildPageMetadata({
  locale: 'zh',
  route: 'learn-english-by-reading',
  title: content.meta.title,
  description: content.meta.description,
});

export default function LearnEnglishByReadingPage() {
  return <TopicView locale="zh" topicKey="learn-english-by-reading" />;
}
