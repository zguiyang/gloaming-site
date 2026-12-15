import type { Metadata } from 'next';

import { TOPIC_TEXT } from '@/content/topics';
import { pick } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { TopicView } from '@/views/topic-view';

const content = pick(TOPIC_TEXT, 'en')['shuangyu-duizhao-yuedu'];

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  route: 'shuangyu-duizhao-yuedu',
  title: content.meta.title,
  description: content.meta.description,
});

export default function ShuangyuDuizhaoYueduPage() {
  return <TopicView locale="en" topicKey="shuangyu-duizhao-yuedu" />;
}
