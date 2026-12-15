import type { Locale } from '@/lib/i18n';

import type { TopicDoc } from './topics';

/*
  Comparison pages (SEO关键词调研-2026-12.md §4.2, P0/P1).
  Rules: plain-text comparison tables, difference scenarios instead of an overall
  ranking, "alternative/similar" wording without impersonating the brand, and a
  disclaimer that competitor facts are from public sources as of 2026-12.
*/

export type CompareKey = 'lingq-alternative' | 'beelinguapp-alternative' | 'mengge-yueduqi-alternative';

export const COMPARE_TEXT: Record<Locale, Record<CompareKey, TopicDoc>> = {
  zh: {
    'lingq-alternative': {
      meta: {
        title: 'LingQ 替代方案：Gloaming Reader 与 LingQ 对比｜书灯阅读',
        description:
          '找 LingQ 替代品？Gloaming Reader（书灯阅读）是开源的 AI 英语原版书阅读环境：自带 EPUB、点词查询、双语对照、页内问 AI。Free $0，Pro 早鸟 $6.9/月，可免费自部署。',
      },
      eyebrow: '工具对比',
      title: 'LingQ 替代方案：Gloaming Reader 与 LingQ 有什么不同',
      lead: 'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 英语阅读环境：导入自己的 EPUB 原版书，点词查询、双语对照、页内问 AI、TTS 朗读。Free 档 $0，Pro 早鸟 $6.9/月，AGPL-3.0 开源可免费自部署。它和 LingQ 的定位不同：LingQ 以课程与词汇学习流程为中心，Gloaming 以「读完一本真实的书」为中心。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: '先说结论：定位不同，按场景选',
          blocks: [
            {
              type: 'p',
              text: '如果你想要现成的课程、音频和词汇复习流程，LingQ 是成熟的选择。如果你只想安静读完自己挑选的英文原版书，查词和翻译只在卡住时出现，Gloaming Reader 更贴合这个场景。两者没有绝对排名，下面按维度逐项对比。',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: '逐项对比',
          blocks: [
            {
              type: 'table',
              columns: ['维度', 'Gloaming Reader', 'LingQ'],
              rows: [
                ['产品定位', '安静的原版书阅读环境，帮助只在需要时出现', '语言学习平台：课程、词汇与阅读结合'],
                ['内容来源', '自带 EPUB（单本 ≤ 50 MB），无内置书库', '内置内容库，也可导入自己的文本'],
                ['查词方式', '阅读页点词即查：音标、释义、书中用法', '查词与词汇收藏融入学习流程'],
                ['双语对照', '逐句中文对照，按需开关，默认英文原文', '以词汇学习为中心，翻译为辅'],
                ['AI 与朗读', '页内问 AI（带正文上下文）；TTS 逐词高亮', '以音频内容与复习流程见长'],
                ['开源与自部署', 'AGPL-3.0 开源，可免费自部署', '闭源商业产品，仅官方服务'],
                ['价格', 'Free $0；Pro 早鸟 $6.9/月；Max $14.9/月', '订阅制，价格以其官网为准'],
                ['使用平台', 'Web 应用，浏览器免下载', 'Web 与移动 App'],
              ],
              note: '竞品信息基于公开资料整理（2026-12），细节以各官网为准。Gloaming Reader 与 LingQ 无关联，商标归各自所有者。',
            },
          ],
        },
        {
          id: 'when-lingq',
          heading: '什么情况下继续用 LingQ',
          blocks: [
            {
              type: 'bullets',
              items: [
                '想要现成的分级课程与音频内容，不想自己找书',
                '喜欢词汇收藏、复习曲线这类学习流程',
                '需要移动 App 与离线学习',
              ],
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: '什么情况下选 Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                '想读自己挑选的英文原版书，而不是平台内容',
                '不希望查词打断阅读：帮助留在正文旁，关掉就回到原文',
                '想要开源、可自部署，书和数据在自己手里',
                '预算敏感：Free 档 $0 可用完整阅读器，Pro 早鸟 $6.9/月',
              ],
            },
          ],
        },
        {
          id: 'switch',
          heading: '从 LingQ 换到 Gloaming 的步骤',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: '准备 EPUB',
                  body: '把想读的书准备成 EPUB 文件（单本不超过 50 MB）。Gloaming 没有内置书库，读什么由你决定。',
                },
                {
                  title: '上传到私人书库',
                  body: '登录后上传 EPUB，解析完成后从书架打开；进度、标签与搜索都在同一个书库里。',
                },
                {
                  title: '用点词查询代替切出去查词',
                  body: '阅读页选中单词即查音标、释义与书中用法；卡住的段落开双语对照或直接问 AI。',
                },
                {
                  title: '接着读下去',
                  body: '下次打开书库，「继续阅读」回到上次停下的位置。没有打卡与背诵任务。',
                },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Gloaming Reader 是免费的 LingQ 替代吗？',
          answer:
            'Free 档 $0，包含完整阅读器与每日额度；AGPL-3.0 开源，自部署完全免费且不含配额。需要更多额度时，托管 Pro 早鸟 $6.9/月。',
        },
        {
          question: '有安卓版吗？',
          answer: 'Gloaming Reader 是 Web 应用，安卓与 iPhone 的浏览器里都能用，无需下载安装 App，也不依赖应用商店。',
        },
        {
          question: 'Gloaming Reader 开源吗？',
          answer:
            '开源，许可证为 AGPL-3.0-or-later，源码在 GitHub。可以自托管、修改和再分发；修改后通过网络提供服务需向用户提供相应源码。',
        },
        {
          question: '和 LingQ 最大的区别是什么？',
          answer:
            '定位：LingQ 以学习流程为中心，Gloaming 以阅读本身为中心——没有课程树、打卡和背诵计划，查词、翻译、提问、朗读只在卡住时出现。',
        },
      ],
      related: [
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: 'Beelinguapp 替代对比', route: 'beelinguapp-alternative' },
        { label: '怎么用英文原著学英语', route: 'learn-english-by-reading' },
        { label: '完整定价与额度', route: 'pricing' },
        { label: '常见问题', route: 'faq' },
      ],
      cta: {
        title: '带上你想读的 EPUB，开始读下去。',
        body: '免费档即可开始；需要更多额度再升级。',
      },
    },
    'beelinguapp-alternative': {
      meta: {
        title: 'Beelinguapp 替代方案：Gloaming Reader 对比｜书灯阅读',
        description:
          '找 Beelinguapp 替代品？Gloaming Reader 是开源 Web 英语阅读环境：自带 EPUB 原版书、点词查询、逐句双语对照、TTS 朗读。Free $0，Pro 早鸟 $6.9/月。',
      },
      eyebrow: '工具对比',
      title: 'Beelinguapp 替代方案：两者的双语阅读有什么不同',
      lead: 'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 英语阅读环境：导入自己的 EPUB，点词查询、逐句双语对照、页内问 AI、TTS 朗读。Free $0，Pro 早鸟 $6.9/月，开源可免费自部署。Beelinguapp 以内置的双语有声读物为核心；Gloaming 让你读自己挑选的整本原版书。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: '先说结论：内置有声短篇 vs 自带整本原版书',
          blocks: [
            {
              type: 'p',
              text: 'Beelinguapp 的强项是打开就能听读的双语有声短篇；Gloaming Reader 的强项是把你自己的整本 EPUB 原版书读下去，查词、对照、提问都留在正文旁。按「你想读什么」来选，而不是按排名。',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: '逐项对比',
          blocks: [
            {
              type: 'table',
              columns: ['维度', 'Gloaming Reader', 'Beelinguapp'],
              rows: [
                ['内容来源', '自带 EPUB 整本书（≤ 50 MB），无内置书库', '内置双语短篇与有声读物'],
                ['双语形式', '逐句中文对照，按需开关，默认英文原文', '双语文本与音频对照是其核心体验'],
                ['查词与 AI', '点词查询 + 页内问 AI（带正文上下文）', '以音频跟读与内置内容为主'],
                ['朗读', 'TTS 逐词高亮，缓存重听不耗额度', '内置真人音频'],
                ['平台', 'Web 应用，浏览器免下载', 'iOS / Android App'],
                ['开源', 'AGPL-3.0 开源，可免费自部署', '闭源商业产品'],
                ['价格', 'Free $0；Pro 早鸟 $6.9/月', '订阅制，价格以其官网为准'],
              ],
              note: '竞品信息基于公开资料整理（2026-12），细节以各官网为准。Gloaming Reader 与 Beelinguapp 无关联，商标归各自所有者。',
            },
          ],
        },
        {
          id: 'when-beelinguapp',
          heading: '什么情况下选 Beelinguapp',
          blocks: [
            {
              type: 'bullets',
              items: ['想要现成的双语有声短篇，打开就能听读', '偏好移动 App 与真人朗读音频'],
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: '什么情况下选 Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                '想读整本自己挑选的英文原版书',
                '想要点词查询与页内问 AI，而不只是听读',
                '想要 Web 免下载、开源可自部署',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Gloaming 有内置书库吗？',
          answer: '没有。读什么由你决定：上传自己的 EPUB（单本 ≤ 50 MB），解析后收进私人书库。',
        },
        {
          question: '双语对照是整本翻译吗？',
          answer:
            '不是。默认始终是英文原文；打开双语对照后，读不懂的段落逐句显示中文翻译，读完随时关掉。想要「整本翻译后再读」的工具是另一类产品。',
        },
        {
          question: '免费吗？',
          answer: 'Free 档 $0 含完整阅读器与每日额度；开源自部署完全免费。托管 Pro 早鸟 $6.9/月。',
        },
      ],
      related: [
        { label: 'LingQ 替代对比', route: 'lingq-alternative' },
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '双语对照阅读详解', route: 'shuangyu-duizhao-yuedu' },
        { label: '完整定价与额度', route: 'pricing' },
        { label: '常见问题', route: 'faq' },
      ],
      cta: {
        title: '把你自己的书带进来，读整本原版。',
        body: '免费档即可开始；需要更多额度再升级。',
      },
    },
    'mengge-yueduqi-alternative': {
      meta: {
        title: '蒙哥阅读器替代方案：Gloaming Reader（书灯阅读）对比',
        description:
          '找蒙哥阅读器替代或安卓版？Gloaming Reader 是 Web 端 AI 英语原版书阅读环境：浏览器免下载、点词查询、双语对照、页内问 AI，AGPL-3.0 开源可免费自部署。Free $0，Pro 早鸟 $6.9/月。',
      },
      eyebrow: '工具对比',
      title: '蒙哥阅读器替代：Gloaming Reader 与蒙哥阅读器的差异',
      lead: 'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 英语阅读环境：导入自己的 EPUB 原版书，点词查询、双语对照、页内问 AI、TTS 朗读。Free $0，Pro 早鸟 $6.9/月，AGPL-3.0 开源可免费自部署。与蒙哥阅读器这类移动端阅读 App 相比，它最大的不同是：Web 免下载、开源、以页内 AI 辅助读整本原版书。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: '先说结论：移动 App vs Web 开源阅读环境',
          blocks: [
            {
              type: 'p',
              text: '蒙哥阅读器是移动端英文阅读 App，以词典查词见长，是许多中文读者熟悉的工具。Gloaming Reader 走的是另一条路：浏览器里的 Web 应用，带入自己的 EPUB，帮助留在正文旁。两者定位不同，下面按可确认的维度对比；蒙哥的具体功能与定价以其官方渠道为准。',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: '逐项对比',
          blocks: [
            {
              type: 'table',
              columns: ['维度', 'Gloaming Reader', '蒙哥阅读器'],
              rows: [
                ['产品形态', 'Web 应用，浏览器免下载', '移动端阅读 App，需下载安装'],
                ['阅读材料', '自带 EPUB（单本 ≤ 50 MB），无内置书库', '以 App 内提供的方式为准'],
                ['查词', '点词即查：音标、释义、书中用法', '内置词典查词'],
                ['AI 辅助', '页内问 AI，上下文随问题带上', '以其官方功能说明为准'],
                ['双语对照', '逐句中文对照，按需开关', '以其官方功能说明为准'],
                ['开源', 'AGPL-3.0 开源，可免费自部署', '闭源商业产品'],
                ['价格', 'Free $0；Pro 早鸟 $6.9/月；Max $14.9/月', '付费 App / 内购，以官方渠道为准'],
              ],
              note: '蒙哥阅读器信息基于公开资料（2026-12），未逐一实测，以其官方渠道为准。Gloaming Reader 与蒙哥阅读器无关联，商标归各自所有者。',
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: '什么情况下选 Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                '不想下载安装 App：电脑与手机浏览器都能用',
                '想读自己挑选的整本 EPUB 原版书',
                '想要页内问 AI：长句、段落直接在正文旁弄懂',
                '想要开源可自部署，书和数据在自己手里',
              ],
            },
          ],
        },
        {
          id: 'android',
          heading: '安卓用户怎么办',
          blocks: [
            {
              type: 'p',
              text: '搜索「蒙哥阅读器安卓」的读者通常想要移动端体验。Gloaming Reader 是 Web 应用，安卓浏览器打开即用，不需要寻找安装包；书库、进度与查词体验和桌面端一致。',
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Gloaming 和蒙哥阅读器哪个更好？',
          answer:
            '没有绝对排名：蒙哥是成熟的移动端阅读 App；Gloaming 是 Web 端开源阅读环境，主打自带 EPUB、页内问 AI 与免费自部署。按上面的维度选适合你的。',
        },
        {
          question: '需要下载安卓 App 吗？',
          answer: '不需要。Gloaming Reader 在安卓与 iPhone 浏览器里直接使用，无需安装包。',
        },
        {
          question: '自己的书能带过来吗？',
          answer:
            '可以。只要书是 EPUB 文件（单本 ≤ 50 MB），就能上传到 Gloaming 的私人书库接着读；阅读进度从上传后开始记录。',
        },
      ],
      related: [
        { label: 'LingQ 替代对比', route: 'lingq-alternative' },
        { label: '英语原版书阅读', route: 'epub-yuanzhu-yuedu' },
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '完整定价与额度', route: 'pricing' },
        { label: '常见问题', route: 'faq' },
      ],
      cta: {
        title: '浏览器里打开，带上你的 EPUB 就能读。',
        body: '免费档即可开始；需要更多额度再升级。',
      },
    },
  },
  en: {
    'lingq-alternative': {
      meta: {
        title: 'LingQ Alternative: Gloaming Reader vs LingQ',
        description:
          'Looking for a LingQ alternative? Gloaming Reader is an open-source AI English reading app: bring your own EPUB, tap to look up words, bilingual view, in-page AI. Free $0 tier, Pro from $6.9/mo, free self-hosting.',
      },
      eyebrow: 'Comparison',
      title: 'A LingQ alternative built for reading real books',
      lead: 'Gloaming Reader is an AI-native English reading environment for Chinese learners: bring your own EPUB, tap to look up words, toggle bilingual translation, ask AI in the page, and listen with TTS. Free tier $0, Pro $6.9/mo early-bird, open source (AGPL-3.0) with free self-hosting. LingQ centers on lessons and vocabulary workflows; Gloaming centers on finishing a real book.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: 'Bottom line: different jobs, pick by scenario',
          blocks: [
            {
              type: 'p',
              text: 'If you want ready-made lessons, audio, and vocabulary review workflows, LingQ is a mature choice. If you want to quietly finish an English book you picked yourself, with lookups and translation appearing only when you are stuck, Gloaming Reader fits that job. There is no overall ranking here—compare by dimension below.',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: 'Side-by-side comparison',
          blocks: [
            {
              type: 'table',
              columns: ['Dimension', 'Gloaming Reader', 'LingQ'],
              rows: [
                [
                  'Positioning',
                  'A calm reader for real books; help appears only when needed',
                  'Language-learning platform: lessons, vocabulary, and reading combined',
                ],
                [
                  'Content source',
                  'Bring your own EPUB (up to 50 MB); no built-in catalog',
                  'Built-in content library; you can also import your own texts',
                ],
                [
                  'Lookups',
                  'Tap in the reader: pronunciation, definitions, in-book usage',
                  'Lookups and word saving (LingQs) inside a study workflow',
                ],
                [
                  'Bilingual view',
                  'Sentence-by-sentence Chinese translation, on demand; English original by default',
                  'Vocabulary-first; translation plays a supporting role',
                ],
                [
                  'AI & listening',
                  'In-page AI with the text as context; TTS with word highlighting',
                  'Known for audio content and review workflows',
                ],
                ['Open source', 'AGPL-3.0; free self-hosting', 'Closed-source commercial product'],
                ['Price', 'Free $0; Pro $6.9/mo early-bird; Max $14.9/mo', 'Subscription; see their official site'],
                ['Platforms', 'Web app, no download', 'Web and mobile apps'],
              ],
              note: 'Competitor facts are from public sources as of 2026-12; see their official sites for details. Gloaming Reader is not affiliated with LingQ; trademarks belong to their owners.',
            },
          ],
        },
        {
          id: 'when-lingq',
          heading: 'When to stay with LingQ',
          blocks: [
            {
              type: 'bullets',
              items: [
                'You want ready-made graded lessons and audio, not to hunt for books',
                'You like word saving, review curves, and study workflows',
                'You need mobile apps and offline study',
              ],
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: 'When to choose Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                'You want to read English books you picked yourself, not platform content',
                'You do not want lookups to interrupt reading: help stays beside the text',
                'You want open source and self-hosting, with books and data in your own storage',
                'You are budget-conscious: a $0 Free tier with the full reader, Pro at $6.9/mo early-bird',
              ],
            },
          ],
        },
        {
          id: 'switch',
          heading: 'Switching from LingQ to Gloaming',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: 'Prepare an EPUB',
                  body: 'Get the book you want to read as an EPUB file (up to 50 MB). Gloaming has no built-in catalog—what you read is up to you.',
                },
                {
                  title: 'Upload to your private library',
                  body: 'Sign in, upload the EPUB, and open it from the shelf once processing finishes. Progress, tags, and search live in one library.',
                },
                {
                  title: 'Replace app-switching with in-page lookups',
                  body: 'Select a word for pronunciation, definitions, and in-book usage; turn on bilingual view or ask AI for stuck paragraphs.',
                },
                {
                  title: 'Keep reading',
                  body: 'Next time, Continue Reading returns you to where you stopped. No streaks, no vocab homework.',
                },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Is Gloaming Reader a free LingQ alternative?',
          answer:
            'The Free tier is $0 with the full reader and daily quotas. It is open source (AGPL-3.0), so self-hosting is completely free with no quotas. Hosted Pro is $6.9/mo at early-bird pricing when you need more.',
        },
        {
          question: 'Is there a LingQ alternative for Android?',
          answer:
            'Gloaming Reader is a web app: it works in Android and iPhone browsers with no download and no app store dependency.',
        },
        {
          question: 'Is Gloaming Reader open source?',
          answer:
            'Yes, under AGPL-3.0-or-later, with source on GitHub. You can self-host, modify, and redistribute; if you offer a modified version over a network, you must provide the corresponding source to its users.',
        },
        {
          question: 'What is the main difference from LingQ?',
          answer:
            'Positioning: LingQ centers on study workflows; Gloaming centers on reading itself—no course trees, streaks, or memorization plans. Lookups, translation, questions, and listening appear only when you are stuck.',
        },
      ],
      related: [
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Beelinguapp alternative', route: 'beelinguapp-alternative' },
        { label: 'Learn English by reading', route: 'learn-english-by-reading' },
        { label: 'Full pricing and quotas', route: 'pricing' },
        { label: 'FAQ', route: 'faq' },
      ],
      cta: {
        title: 'Bring the EPUB you want to read, and keep reading.',
        body: 'Start on the free tier; upgrade when you need more quota.',
      },
    },
    'beelinguapp-alternative': {
      meta: {
        title: 'Beelinguapp Alternative: Gloaming Reader vs Beelinguapp',
        description:
          'Looking for a Beelinguapp alternative? Gloaming Reader is an open-source web reader for whole English books: your own EPUB, tap-to-look-up, sentence-by-sentence bilingual view, TTS. Free $0 tier, Pro from $6.9/mo.',
      },
      eyebrow: 'Comparison',
      title: 'Beelinguapp alternative: read whole books, not just built-in stories',
      lead: 'Gloaming Reader is an AI-native English reading environment for Chinese learners: bring your own EPUB, tap to look up words, toggle sentence-by-sentence bilingual translation, ask AI in the page, and listen with TTS. Free $0, Pro $6.9/mo early-bird, open source with free self-hosting. Beelinguapp centers on built-in bilingual audiobooks; Gloaming lets you read whole original books you pick yourself.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: 'Bottom line: built-in audio stories vs your own whole books',
          blocks: [
            {
              type: 'p',
              text: 'Beelinguapp shines when you want short bilingual stories with audio, ready to open and listen. Gloaming Reader shines when you want to finish a whole EPUB you own, with lookups, translation, and AI beside the text. Choose by what you want to read, not by ranking.',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: 'Side-by-side comparison',
          blocks: [
            {
              type: 'table',
              columns: ['Dimension', 'Gloaming Reader', 'Beelinguapp'],
              rows: [
                [
                  'Content source',
                  'Your own whole EPUB books (up to 50 MB); no built-in catalog',
                  'Built-in bilingual short stories and audiobooks',
                ],
                [
                  'Bilingual form',
                  'Sentence-by-sentence Chinese translation, on demand; English original by default',
                  'Parallel text with audio is the core experience',
                ],
                [
                  'Lookups & AI',
                  'Tap-to-look-up plus in-page AI with the text as context',
                  'Centered on audio and built-in content',
                ],
                ['Listening', 'TTS with word highlighting; cached replays use no quota', 'Built-in human narration'],
                ['Platforms', 'Web app, no download', 'iOS / Android apps'],
                ['Open source', 'AGPL-3.0; free self-hosting', 'Closed-source commercial product'],
                ['Price', 'Free $0; Pro $6.9/mo early-bird', 'Subscription; see their official site'],
              ],
              note: 'Competitor facts are from public sources as of 2026-12; see their official sites for details. Gloaming Reader is not affiliated with Beelinguapp; trademarks belong to their owners.',
            },
          ],
        },
        {
          id: 'when-beelinguapp',
          heading: 'When to choose Beelinguapp',
          blocks: [
            {
              type: 'bullets',
              items: [
                'You want ready-made bilingual audio stories to open and listen immediately',
                'You prefer mobile apps with human narration',
              ],
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: 'When to choose Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                'You want to read whole English books you picked yourself',
                'You want tap-to-look-up and in-page AI, not just listening',
                'You want a no-download web app, open source and self-hostable',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Does Gloaming have a built-in library?',
          answer:
            'No. What you read is up to you: upload your own EPUB (up to 50 MB per book); it joins your private library once processing finishes.',
        },
        {
          question: 'Is bilingual view a whole-book translation?',
          answer:
            'No. The page stays the English original by default; bilingual view shows sentence-by-sentence Chinese translation for stuck paragraphs, and you can turn it off anytime. Tools that translate an entire book into a new file are a different category.',
        },
        {
          question: 'Is it free?',
          answer:
            'The Free tier is $0 with the full reader and daily quotas; open-source self-hosting is completely free. Hosted Pro is $6.9/mo at early-bird pricing.',
        },
      ],
      related: [
        { label: 'LingQ alternative', route: 'lingq-alternative' },
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Bilingual reading, explained', route: 'shuangyu-duizhao-yuedu' },
        { label: 'Full pricing and quotas', route: 'pricing' },
        { label: 'FAQ', route: 'faq' },
      ],
      cta: {
        title: 'Bring your own book and read it whole.',
        body: 'Start on the free tier; upgrade when you need more quota.',
      },
    },
    'mengge-yueduqi-alternative': {
      meta: {
        title: 'Meerkat Reader Alternative — Gloaming Reader (Web, Open Source)',
        description:
          'Looking for a Meerkat Reader (蒙哥阅读器) alternative or an Android option? Gloaming Reader runs in the browser: your own EPUB, tap-to-look-up, bilingual view, in-page AI. Free $0 tier, open source, free self-hosting.',
      },
      eyebrow: 'Comparison',
      title: 'Meerkat Reader (蒙哥阅读器) alternative: a web-based, open-source reader',
      lead: 'Gloaming Reader is an AI-native English reading environment for Chinese learners: bring your own EPUB, tap to look up words, toggle bilingual translation, ask AI in the page, and listen with TTS. Free $0, Pro $6.9/mo early-bird, AGPL-3.0 open source with free self-hosting. Compared with mobile reading apps like Meerkat Reader, its biggest differences are: no download, open source, and in-page AI for whole original books.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'positioning',
          heading: 'Bottom line: mobile app vs open-source web reader',
          blocks: [
            {
              type: 'p',
              text: 'Meerkat Reader (蒙哥阅读器) is a mobile English reading app known for dictionary lookups, familiar to many Chinese readers. Gloaming Reader takes another path: a web app in the browser, your own EPUB, help beside the text. The comparison below covers confirmable dimensions; see Meerkat’s official channels for its exact features and pricing.',
            },
          ],
        },
        {
          id: 'compare-table',
          heading: 'Side-by-side comparison',
          blocks: [
            {
              type: 'table',
              columns: ['Dimension', 'Gloaming Reader', 'Meerkat Reader'],
              rows: [
                ['Form factor', 'Web app, no download', 'Mobile reading app, install required'],
                [
                  'Reading material',
                  'Your own EPUB (up to 50 MB); no built-in catalog',
                  'See the app’s official channels',
                ],
                ['Lookups', 'Tap for pronunciation, definitions, and in-book usage', 'Built-in dictionary lookups'],
                ['AI assistance', 'In-page AI with the text as context', 'See official feature notes'],
                ['Bilingual view', 'Sentence-by-sentence Chinese translation, on demand', 'See official feature notes'],
                ['Open source', 'AGPL-3.0; free self-hosting', 'Closed-source commercial product'],
                [
                  'Price',
                  'Free $0; Pro $6.9/mo early-bird; Max $14.9/mo',
                  'Paid app / in-app purchases; see official channels',
                ],
              ],
              note: 'Meerkat Reader facts are from public sources (2026-12), not hands-on tested; see its official channels. Gloaming Reader is not affiliated with Meerkat Reader; trademarks belong to their owners.',
            },
          ],
        },
        {
          id: 'when-gloaming',
          heading: 'When to choose Gloaming Reader',
          blocks: [
            {
              type: 'bullets',
              items: [
                'You do not want to install an app: desktop and mobile browsers both work',
                'You want to read whole EPUB books you picked yourself',
                'You want in-page AI to unpack long sentences and paragraphs beside the text',
                'You want open source and self-hosting, with books and data in your own storage',
              ],
            },
          ],
        },
        {
          id: 'android',
          heading: 'What about Android?',
          blocks: [
            {
              type: 'p',
              text: 'Readers searching for a Meerkat Reader Android version usually want a mobile experience. Gloaming Reader is a web app: open it in an Android browser and read—no APK hunting. Library, progress, and lookups work the same as on desktop.',
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Which is better, Gloaming or Meerkat Reader?',
          answer:
            'There is no overall ranking: Meerkat is a mature mobile reading app; Gloaming is an open-source web reading environment built around your own EPUB, in-page AI, and free self-hosting. Pick by the dimensions above.',
        },
        {
          question: 'Do I need to download an Android app?',
          answer: 'No. Gloaming Reader works directly in Android and iPhone browsers—no install package.',
        },
        {
          question: 'Can I bring my own books?',
          answer:
            'Yes. Any EPUB file you have (up to 50 MB per book) can be uploaded to your private Gloaming library; reading progress is tracked from upload onward.',
        },
      ],
      related: [
        { label: 'LingQ alternative', route: 'lingq-alternative' },
        { label: 'Read English original books', route: 'epub-yuanzhu-yuedu' },
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Full pricing and quotas', route: 'pricing' },
        { label: 'FAQ', route: 'faq' },
      ],
      cta: {
        title: 'Open it in your browser and bring your EPUB.',
        body: 'Start on the free tier; upgrade when you need more quota.',
      },
    },
  },
};
