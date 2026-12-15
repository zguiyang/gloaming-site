import type { Locale } from '@/lib/i18n';

import type { TopicDoc } from './topics';

/*
  How-to guide (SEO关键词调研-2026-12.md §4.2, P1): targets the
  "learn english by reading novels/books/stories" cluster, whose SERP is
  Reddit/知乎/small blogs with no product-site long-form guide.
  BLUF first paragraph + steps + natural product placement.
*/

export type GuideKey = 'learn-english-by-reading';

export const GUIDE_TEXT: Record<Locale, Record<GuideKey, TopicDoc>> = {
  zh: {
    'learn-english-by-reading': {
      meta: {
        title: '怎么用英文原著学英语：英文原著阅读方法指南｜Gloaming Reader',
        description:
          '怎么用英文原著学英语？选对难度、控制查词、双语对照救急、读完一本再换——一套可坚持的英语阅读方法，配合免费开源的 Gloaming Reader 落地。',
      },
      eyebrow: '指南',
      title: '怎么用英文原著学英语：一套可坚持的阅读方法',
      lead: '先说结论：选一本难度略高于当前水平的原著，只查影响理解的词，卡住的段落用双语对照救急，读完一本再换下一本。阅读之所以有效，是因为你在真实语境里反复遇见词汇，节奏由自己掌控。Gloaming Reader（书灯阅读）就是为这套方法准备的阅读环境：导入自己的 EPUB，点词查询、双语对照、页内问 AI，Free $0 起，开源可免费自部署。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'why-reading',
          heading: '为什么阅读有效',
          blocks: [
            {
              type: 'p',
              text: '词汇在故事里反复出现，你记住的是用法和语境，而不是孤立的中文释义；阅读节奏由你掌控，没有打卡压力；兴趣驱动让你读得下去，而「读得下去」是一切方法的前提。问题通常不在方法本身，而在工具不断打断你——查词要切 App，求助变成上课。把打断降到最低，方法才能坚持。',
            },
          ],
        },
        {
          id: 'method',
          heading: '五步方法',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: '选对书',
                  body: '难度略高于当前水平：每页生词不多，但能学到新表达。优先选你真正想读的故事；第一本可以从短篇或读过的中文版开始。',
                },
                {
                  title: '准备不打断的阅读环境',
                  body: '查词留在正文旁，不切换 App；翻译默认关闭，需要时再开。环境安静，才谈得上沉浸。',
                },
                {
                  title: '控制查词量',
                  body: '只查影响理解整句的词；能猜过去的词先放过。目标是留在故事里，而不是把每页变成生词表。',
                },
                {
                  title: '双语对照救急，不依赖',
                  body: '整段读不懂时打开逐句对照，读懂立刻关掉回到原文；长句结构可以直接问 AI。对照是脚手架，不是习惯。',
                },
                {
                  title: '读完一本再换',
                  body: '用「继续阅读」每天接着上次的进度。读完一本的成就感，比同时开五本书更能让你坚持下去。',
                },
              ],
            },
          ],
        },
        {
          id: 'materials',
          heading: '不同材料怎么读',
          blocks: [
            {
              type: 'bullets',
              items: [
                '小说 / 故事：主线优先，允许跳过不影响情节的描写生词',
                '新闻 / 外刊文章：先读标题与首段抓主旨，再逐段读；同一主题连读几篇，词汇复现率高',
                '非虚构 / 专业书：按章节设小目标，术语集中查一次，之后靠上下文巩固',
              ],
            },
          ],
        },
        {
          id: 'mistakes',
          heading: '常见误区',
          blocks: [
            {
              type: 'bullets',
              items: [
                '每个生词都查：阅读变成查词马拉松，最容易放弃',
                '书太难：硬啃经典不如先读得动的书，难度可以逐步上调',
                '整本翻译后再读：读的是译文，英文输入几乎为零',
                '追求打卡天数：目标是读完书，不是维持 streak',
              ],
            },
          ],
        },
        {
          id: 'practice',
          heading: '用 Gloaming Reader 落地这套方法',
          blocks: [
            {
              type: 'p',
              text: 'Gloaming Reader 把上面每一步做成了产品默认行为：导入自己的 EPUB 原版书（单本 ≤ 50 MB），点词即查音标、释义与书中用法；双语对照逐句出现、随时关掉；页内问 AI 带着正文上下文；TTS 逐词高亮，累了可以听。「继续阅读」让你每天接着上次的位置。',
            },
            {
              type: 'bullets',
              items: [
                'Free 档 $0，含完整阅读器与每日额度',
                '托管 Pro 早鸟 $6.9/月，需要更多 AI 与语音额度再升级',
                'AGPL-3.0 开源，可免费自部署，书和数据在自己手里',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: '什么水平可以开始读原著？',
          answer:
            '有基础语法与词汇量就可以：选每页生词不多的书，只查影响理解的词。觉得吃力就先从短篇或熟悉的故事开始。',
        },
        {
          question: '每个生词都要查吗？',
          answer: '不要。只查影响理解整句的词，能猜过去的先放过；把查词量控制在不打断故事的程度。',
        },
        {
          question: '多久能感觉阅读变轻松？',
          answer:
            '取决于阅读量与连续性，没有固定时间表。多数读者读完一两本后，查词次数明显下降——关键是读完，而不是读快。',
        },
      ],
      related: [
        { label: '英语原版书阅读', route: 'epub-yuanzhu-yuedu' },
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '双语对照阅读详解', route: 'shuangyu-duizhao-yuedu' },
        { label: 'LingQ 替代对比', route: 'lingq-alternative' },
        { label: '完整定价与额度', route: 'pricing' },
      ],
      cta: {
        title: '带上你想读的那本书，用这套方法读下去。',
        body: '免费开始；方法适用于你自己的任何 EPUB。',
      },
    },
  },
  en: {
    'learn-english-by-reading': {
      meta: {
        title: 'Learn English by Reading: A Practical Guide for Novels & Books',
        description:
          'How to learn English by reading novels, books, and stories: pick the right difficulty, limit lookups, use bilingual translation as a crutch, and finish one book. With a free, open-source reader.',
      },
      eyebrow: 'Guide',
      title: 'How to learn English by reading novels, books, and stories',
      lead: 'The short version: pick a book slightly above your level, look up only words that block understanding, use translation for stuck paragraphs, and finish one book before starting the next. Reading works because you meet vocabulary in real context, repeatedly, at a pace you control. Gloaming Reader is a free-to-start, open-source reader built for exactly this method: bring your own EPUB, tap to look up, toggle bilingual view, ask AI in the page.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'why-reading',
          heading: 'Why reading works',
          blocks: [
            {
              type: 'p',
              text: 'Words recur inside a story, so you learn usage and context instead of isolated definitions. You control the pace—no streak pressure—and interest keeps you going, which is the precondition for any method to work. The usual failure point is not the method but the interruptions: switching apps to look up words, asking for help that turns into a lesson. Minimize interruptions and the method becomes sustainable.',
            },
          ],
        },
        {
          id: 'method',
          heading: 'The five-step method',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: 'Pick the right book',
                  body: 'Slightly above your level: few unknown words per page, but new expressions to learn. Choose a story you genuinely want to read; a short novel or a book you know in translation lowers the barrier for the first one.',
                },
                {
                  title: 'Set up a reader that does not interrupt',
                  body: 'Lookups beside the text, no app switching; translation off by default, on only when needed. A calm page is what makes immersion possible.',
                },
                {
                  title: 'Look up sparingly',
                  body: 'Only words that block the sentence; let guessable ones go. The goal is to stay in the story, not to turn every page into a vocabulary list.',
                },
                {
                  title: 'Use bilingual view as a crutch, not a habit',
                  body: 'For a stuck paragraph, turn on sentence-by-sentence translation, understand it, then turn it off and return to the original. Ask AI about long sentence structures. Translation is scaffolding, not a habit.',
                },
                {
                  title: 'Finish one book before starting the next',
                  body: 'Use Continue Reading to pick up where you stopped each day. Finishing one book beats opening five at once.',
                },
              ],
            },
          ],
        },
        {
          id: 'materials',
          heading: 'Different materials, same method',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Novels / stories: follow the plot first; skip descriptive words that do not block it',
                'News / articles: read the headline and lead for the gist, then go paragraph by paragraph; several articles on one topic repeat the same vocabulary',
                'Non-fiction: set small chapter goals, look up terms once in a batch, then let context reinforce them',
              ],
            },
          ],
        },
        {
          id: 'mistakes',
          heading: 'Common mistakes',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Looking up every word: reading becomes a lookup marathon and quits first',
                'Books that are too hard: a readable book beats a classic you grind through; raise difficulty gradually',
                'Translating the whole book first: you end up reading the translation, with almost no English input',
                'Chasing streak days: the goal is finishing books, not maintaining a streak',
              ],
            },
          ],
        },
        {
          id: 'practice',
          heading: 'Putting the method into practice with Gloaming Reader',
          blocks: [
            {
              type: 'p',
              text: 'Gloaming Reader makes each step a product default: bring your own EPUB (up to 50 MB), tap any word for pronunciation, definitions, and in-book usage; bilingual view appears sentence by sentence and turns off anytime; in-page AI carries the text as context; TTS highlights word by word when your eyes are tired. Continue Reading resumes where you stopped.',
            },
            {
              type: 'bullets',
              items: [
                'Free tier $0 with the full reader and daily quotas',
                'Hosted Pro $6.9/mo early-bird when you need more AI and speech quota',
                'AGPL-3.0 open source; free self-hosting keeps books and data in your own storage',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'What level do I need to start reading novels?',
          answer:
            'Basic grammar and vocabulary are enough: pick a book with few unknown words per page and look up only what blocks understanding. If it feels too hard, start with short stories or familiar ones.',
        },
        {
          question: 'Should I look up every unknown word?',
          answer:
            'No. Only words that block the sentence; let guessable ones go. Keep lookups low enough that the story stays alive.',
        },
        {
          question: 'How long until reading feels easier?',
          answer:
            'It depends on volume and consistency—there is no fixed timeline. Most readers notice far fewer lookups after finishing a book or two. Finishing matters more than speed.',
        },
      ],
      related: [
        { label: 'Read English original books', route: 'epub-yuanzhu-yuedu' },
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Bilingual reading, explained', route: 'shuangyu-duizhao-yuedu' },
        { label: 'LingQ alternative', route: 'lingq-alternative' },
        { label: 'Full pricing and quotas', route: 'pricing' },
      ],
      cta: {
        title: 'Bring the book you want to read, and work the method.',
        body: 'Free to start; the method works with any EPUB you own.',
      },
    },
  },
};
