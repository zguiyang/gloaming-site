import type { Locale } from '@/lib/i18n';

import type { TopicDoc } from './topics';

/*
  Feature pages (SEO关键词调研-2026-12.md §4.2, P0/P1).
  read-epub-online eats the "epub reader with translation/dictionary/tts" cluster;
  the two Chinese pages target 英语原版书阅读 and 双语对照阅读 (+∞ growth words).
  The epub翻译阅读器 intent confusion is addressed explicitly on read-epub-online.
*/

export type FeaturePageKey = 'read-epub-online' | 'epub-yuanzhu-yuedu' | 'shuangyu-duizhao-yuedu';

export const FEATURE_PAGES_TEXT: Record<Locale, Record<FeaturePageKey, TopicDoc>> = {
  zh: {
    'read-epub-online': {
      meta: {
        title: '在线 EPUB 阅读器：点词翻译 · 词典 · TTS 朗读｜Gloaming Reader',
        description:
          '浏览器里在线读 EPUB：Gloaming Reader 支持点词查询、逐句双语对照、页内问 AI 与 TTS 朗读。免下载，Free $0，Pro 早鸟 $6.9/月，开源可免费自部署。',
      },
      eyebrow: '功能',
      title: '在线 EPUB 阅读器：边读边查词，双语对照按需开关',
      lead: 'Gloaming Reader（书灯阅读）是浏览器里的在线 EPUB 阅读器：上传你自己的书（单本 ≤ 50 MB），点词即查音标与释义，逐句双语对照按需开关，还能页内问 AI、TTS 逐词高亮朗读。Free 档 $0，Pro 早鸟 $6.9/月，AGPL-3.0 开源可免费自部署。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'no-download',
          heading: '免下载，浏览器里直接读',
          blocks: [
            {
              type: 'p',
              text: '电脑和手机浏览器都能用，不需要安装 App，也不依赖应用商店。书收进私人书库，支持标签、按书名或作者搜索，「继续阅读」回到上次停下的位置。',
            },
          ],
        },
        {
          id: 'features',
          heading: '阅读器能做什么',
          blocks: [
            {
              type: 'bullets',
              items: [
                '点词查询：音标、释义和它在当前这本书里的用法，就地出现在正文旁',
                '双语对照：逐句中文翻译，按需打开；默认始终是英文原文',
                '页内问 AI：针对正在读的句子或段落提问，上下文随问题带上',
                'TTS 朗读：逐词高亮跟随；已缓存语音重听不重复消耗额度',
                '私人书库：标签整理、搜索、继续阅读，进度不丢',
              ],
            },
          ],
        },
        {
          id: 'how-it-works',
          heading: '怎么用',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: '上传 EPUB', body: '登录后把书拖进上传框，单本不超过 50 MB。' },
                { title: '等解析完成', body: '处理完成后书出现在书架上，较长的书可能需要稍等一会儿。' },
                { title: '打开阅读', body: '从书架打开，正文居中排版，默认英文原文。' },
                { title: '卡住时再叫帮助', body: '点词、开双语对照、问 AI 或听朗读；关掉帮助，回到原文继续读。' },
              ],
            },
          ],
        },
        {
          id: 'translator-intent',
          heading: '「EPUB 翻译阅读器」的两种需求',
          blocks: [
            {
              type: 'p',
              text: '搜索「epub 翻译阅读器」通常有两类需求：一是把整本书翻译成中文再读（整本翻译工具）；二是保留英文原文，边读边查词、卡住时看对照翻译。Gloaming Reader 属于后者：默认始终是英文原文，双语对照逐句出现、随时关掉，帮助不打断阅读。如果你要的是「译完再读」，整本翻译工具是另一类产品。',
            },
          ],
        },
        {
          id: 'limits',
          heading: '边界先说清楚',
          blocks: [
            {
              type: 'bullets',
              items: [
                '仅支持 EPUB，单本 ≤ 50 MB；PDF、MOBI、TXT 不支持',
                '没有内置书库，读什么由你决定',
                '托管应用需登录；AI 与朗读按套餐额度，额度用完阅读不受影响',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: '在线读 EPUB 免费吗？',
          answer: '免费。Free 档 $0 含完整阅读器与每日合理使用额度；阅读本身不会被锁。AGPL-3.0 开源，自部署完全免费。',
        },
        {
          question: '需要下载安装吗？',
          answer: '不需要。Gloaming Reader 是 Web 应用，电脑与手机浏览器打开即用。',
        },
        {
          question: '和整本翻译工具有什么区别？',
          answer:
            '整本翻译工具把全书译成另一个文件再读；Gloaming 保留英文原文，翻译逐句按需出现。想边读边学选后者，想直接读中文版选前者。',
        },
        {
          question: '我的书别人能看到吗？',
          answer: '上传的书收进你的私人书库。自部署时，书和数据都在你自己的存储里；托管实例的数据处理见隐私政策。',
        },
      ],
      related: [
        { label: '英语原版书阅读', route: 'epub-yuanzhu-yuedu' },
        { label: '双语对照阅读详解', route: 'shuangyu-duizhao-yuedu' },
        { label: 'LingQ 替代对比', route: 'lingq-alternative' },
        { label: '完整定价与额度', route: 'pricing' },
        { label: '常见问题', route: 'faq' },
      ],
      cta: {
        title: '在浏览器里打开你的第一本书。',
        body: '免费开始；需要更多 AI 与语音额度再升级。',
      },
    },
    'epub-yuanzhu-yuedu': {
      meta: {
        title: '英语原版书阅读工具｜英文原著阅读 · 点词查询 · 双语对照',
        description:
          '读英语原版书读不下去？Gloaming Reader（书灯阅读）让你导入 EPUB 英文原著，点词查询、双语对照、页内问 AI、TTS 朗读，帮助只在卡住时出现。Free $0，Pro 早鸟 $6.9/月，开源可自部署。',
      },
      eyebrow: '功能',
      title: '英语原版书阅读：把一本英文原著真正读完',
      lead: 'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 英语阅读环境：导入自己的 EPUB 原版书，点词查询、双语对照、页内问 AI、TTS 朗读。Free $0，Pro 早鸟 $6.9/月，AGPL-3.0 开源可免费自部署。它解决的不是「找不到书」，而是「读着读着就被工具打断，最后读不下去」。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'why-stall',
          heading: '为什么原版书容易读不下去',
          blocks: [
            {
              type: 'p',
              text: '问题往往不是生词太难，而是每次遇到生词都要切换词典 App、复制粘贴，语境和情绪被打断；一求助又变成上课、刷词或聊天。Gloaming 把帮助留在正文旁：查词、对照、提问、朗读都围绕正在读的这一页，不需要时收起，回到原文。',
            },
          ],
        },
        {
          id: 'how-it-helps',
          heading: '读原著时，工具怎么帮你',
          blocks: [
            {
              type: 'bullets',
              items: [
                '点词就查：音标、释义和它在当前这本书里的用法就地出现',
                '双语对照：读不懂的段落逐句显示中文，读完关掉回到英文',
                '页内问 AI：长句结构、段落含义，上下文随问题带上',
                'TTS 朗读：逐词高亮，眼睛累了接着听',
                '私人书库：标签、搜索、「继续阅读」回到上次停下的位置',
              ],
            },
          ],
        },
        {
          id: 'pick-a-book',
          heading: '选书建议',
          blocks: [
            {
              type: 'bullets',
              items: [
                '选难度略高于当前水平的书：每页生词不多，但能学到新表达',
                '优先选你真正想读的故事或主题，兴趣比难度表更能让你读完',
                '从短篇或读过的中文版开始，降低第一本的门槛',
              ],
            },
          ],
        },
        {
          id: 'steps',
          heading: '从导入到读完',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: '导入 EPUB', body: '上传你想读的原著（单本 ≤ 50 MB），解析后收进私人书库。' },
                { title: '每天接着读', body: '打开书库，「继续阅读」回到上次停下的位置。' },
                { title: '卡住时在正文旁弄懂', body: '点词、对照、问 AI，然后继续读；没有打卡与背诵任务。' },
                { title: '读完一本再换下一本', body: '读完的成就感比同时开五本书更能让你坚持。' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: '英语原版书阅读适合什么水平？',
          answer:
            '有基础语法与词汇量就可以开始：选每页生词不多的书，只查影响理解的词。觉得吃力时先从短篇或读过的故事入手。',
        },
        {
          question: '需要什么设备？',
          answer: '电脑或手机浏览器即可，无需下载 App；仅支持 EPUB，单本 ≤ 50 MB。',
        },
        {
          question: '免费吗？',
          answer: 'Free 档 $0 含完整阅读器与每日额度；开源自部署完全免费。托管 Pro 早鸟 $6.9/月。',
        },
      ],
      related: [
        { label: '怎么用英文原著学英语（指南）', route: 'learn-english-by-reading' },
        { label: '双语对照阅读详解', route: 'shuangyu-duizhao-yuedu' },
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '蒙哥阅读器替代对比', route: 'mengge-yueduqi-alternative' },
        { label: '完整定价与额度', route: 'pricing' },
      ],
      cta: {
        title: '带上你想读的那本原著，开始读下去。',
        body: '免费开始；需要更多额度再升级。',
      },
    },
    'shuangyu-duizhao-yuedu': {
      meta: {
        title: '双语对照阅读 App｜EPUB 逐句中英对照 · 按需开关',
        description:
          '双语对照阅读怎么实现？Gloaming Reader 在阅读页逐句显示中文翻译，默认英文原文、随时关掉；点词查询、页内问 AI、TTS 朗读。Free $0，Pro 早鸟 $6.9/月，开源可自部署。',
      },
      eyebrow: '功能',
      title: '双语对照阅读：逐句中英对照，读完回到英文原文',
      lead: 'Gloaming Reader（书灯阅读）的双语对照是「按需出现」的：默认始终是英文原文，打开后读不懂的段落逐句显示中文翻译，读完随时关掉。配合点词查询、页内问 AI 与 TTS 朗读，构成面向中文英语学习者的 AI 阅读环境。Free $0，Pro 早鸟 $6.9/月，开源可免费自部署。',
      updated: '2026-12-15',
      sections: [
        {
          id: 'what-is',
          heading: '什么是双语对照阅读',
          blocks: [
            {
              type: 'p',
              text: '双语对照（parallel text）指原文与译文对照显示：读者卡住时看译文，读懂后回到原文。它和「整本翻译」不同——原文始终在场，译文只是脚手架，目的是让你最终读得动原文。',
            },
          ],
        },
        {
          id: 'how',
          heading: 'Gloaming 的实现方式',
          blocks: [
            {
              type: 'bullets',
              items: [
                '逐句对照：以句子为单位显示中文翻译，不整段覆盖原文',
                '默认原文：不打开就没有翻译，阅读页保持安静',
                '随时关掉：读完对照立即回到英文，进度不受影响',
                '与查词、AI 配合：先点词，再对照，还不懂就问 AI',
              ],
            },
          ],
        },
        {
          id: 'who',
          heading: '适合谁',
          blocks: [
            {
              type: 'bullets',
              items: ['读原版书卡在长句、段落的学习者', '想逐渐减少对译文依赖的读者', '需要中英对照核对理解的双语读者'],
            },
          ],
        },
      ],
      faq: [
        {
          question: '双语对照是整本翻译吗？',
          answer: '不是。整本翻译工具把全书译完再读；Gloaming 保留英文原文，逐句对照按需开关。两类需求对应不同工具。',
        },
        {
          question: '支持哪些书？',
          answer: '你自己的 EPUB（单本 ≤ 50 MB），无内置书库；解析完成后收进私人书库。',
        },
        {
          question: '对照翻译准确吗？',
          answer: 'AI 生成的翻译可能不准确或不完整，只是阅读辅助；重要内容请自行核实。',
        },
      ],
      related: [
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '英语原版书阅读', route: 'epub-yuanzhu-yuedu' },
        { label: '怎么用英文原著学英语（指南）', route: 'learn-english-by-reading' },
        { label: '完整定价与额度', route: 'pricing' },
        { label: '常见问题', route: 'faq' },
      ],
      cta: {
        title: '打开双语对照，读完这一句就关掉。',
        body: '免费开始；需要更多额度再升级。',
      },
    },
  },
  en: {
    'read-epub-online': {
      meta: {
        title: 'Read EPUB Online: Reader with Translation, Dictionary & TTS',
        description:
          'Read EPUB online in your browser with Gloaming Reader: tap-to-translate lookups, sentence-by-sentence bilingual view, in-page AI and TTS. Free $0 tier, Pro from $6.9/mo, open source.',
      },
      eyebrow: 'Feature',
      title: 'Read EPUB online — with translation, dictionary, and TTS beside the text',
      lead: 'Gloaming Reader is a browser-based EPUB reader for Chinese learners of English: upload your own book (up to 50 MB), tap any word for pronunciation and definitions, toggle sentence-by-sentence Chinese translation, ask AI about the paragraph you are reading, or listen with word-by-word TTS. Free tier $0; Pro $6.9/mo early-bird; open source (AGPL-3.0) with free self-hosting.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'no-download',
          heading: 'No download, no app store',
          blocks: [
            {
              type: 'p',
              text: 'Everything runs in the browser on desktop and mobile. Your books live in a private library with tags, search by title or author, and Continue Reading—no installation, no store updates.',
            },
          ],
        },
        {
          id: 'features',
          heading: 'What the reader does',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Tap to look up: pronunciation, definitions, and how the word is used in the current book',
                'Bilingual view: sentence-by-sentence Chinese translation, on demand; the default stays the English original',
                'In-page AI: ask about a sentence or paragraph with its context attached',
                'TTS: word-by-word highlighting; cached audio replays without using quota again',
                'Private library: tags, search, and resume where you stopped',
              ],
            },
          ],
        },
        {
          id: 'how-it-works',
          heading: 'How it works',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: 'Upload an EPUB',
                  body: 'Sign in and drop the book into the upload dialog, up to 50 MB per book.',
                },
                {
                  title: 'Wait for processing',
                  body: 'Once parsing finishes, the book appears on your shelf; longer books may take a little while.',
                },
                {
                  title: 'Open and read',
                  body: 'Open it from the shelf: centered book-like layout, English original by default.',
                },
                {
                  title: 'Call help only when stuck',
                  body: 'Look up a word, turn on bilingual view, ask AI, or listen—then turn help off and keep reading.',
                },
              ],
            },
          ],
        },
        {
          id: 'translator-intent',
          heading: 'Reader with translation ≠ whole-book translator',
          blocks: [
            {
              type: 'p',
              text: 'People searching for an “EPUB translator” usually want one of two things: translate the entire book into another language and read the result, or keep the English original and get help while reading. Gloaming Reader is the second kind: the original stays on the page, translation appears per sentence when you turn bilingual view on, and help never interrupts the reading flow. If you want a fully translated file to read afterwards, that is a different category of tool.',
            },
          ],
        },
        {
          id: 'limits',
          heading: 'Limits, stated up front',
          blocks: [
            {
              type: 'bullets',
              items: [
                'EPUB only, up to 50 MB per book (no PDF/MOBI/TXT)',
                'No built-in catalog—you bring the books',
                'Sign-in required on the hosted app; AI and TTS use plan quotas, reading never pauses',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Can I read EPUB online for free?',
          answer:
            'Yes. The Free tier ($0) includes the full reader with daily fair-use quotas for AI and speech. Reading itself is never locked, and self-hosting is completely free.',
        },
        {
          question: 'Do I need to install anything?',
          answer: 'No. Gloaming Reader is a web app; it works in desktop and mobile browsers.',
        },
        {
          question: 'Is it an EPUB translator?',
          answer:
            'It is a reader, not a whole-book translator. The English original stays on the page; translation appears per sentence when you turn bilingual view on. For a fully translated file, use a dedicated translation tool.',
        },
        {
          question: 'Are my books private?',
          answer:
            'Uploads go into your private library. On self-hosted instances, books and data stay in storage you control; for the hosted service, see the privacy policy.',
        },
      ],
      related: [
        { label: 'Read English original books', route: 'epub-yuanzhu-yuedu' },
        { label: 'Bilingual reading, explained', route: 'shuangyu-duizhao-yuedu' },
        { label: 'LingQ alternative', route: 'lingq-alternative' },
        { label: 'Full pricing and quotas', route: 'pricing' },
        { label: 'FAQ', route: 'faq' },
      ],
      cta: {
        title: 'Open your first book in the browser.',
        body: 'Free to start; upgrade when you need more AI and speech quota.',
      },
    },
    'epub-yuanzhu-yuedu': {
      meta: {
        title: 'English Book Reading App: Read Original Novels with Tap-to-Translate',
        description:
          'Read English original books without losing momentum: import your EPUB, tap to look up words, toggle bilingual translation, ask AI in the page. Free $0 tier, Pro from $6.9/mo, open source.',
      },
      eyebrow: 'Feature',
      title: 'Read English original books — and actually finish them',
      lead: 'Gloaming Reader is an AI-native English reading environment for Chinese learners: bring your own EPUB original, tap to look up words, toggle bilingual translation, ask AI in the page, and listen with TTS. Free $0, Pro $6.9/mo early-bird, AGPL-3.0 open source with free self-hosting. It does not solve “finding a book”—it solves “getting interrupted by tools until you give up”.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'why-stall',
          heading: 'Why original books stall',
          blocks: [
            {
              type: 'p',
              text: 'The problem is rarely that a word is too hard. It is that every lookup means switching apps and copy-pasting, breaking the context you just built—and asking for help turns into class, drills, or chat. Gloaming keeps help beside the text: lookups, translation, questions, and listening all revolve around the page you are reading, then fold away when you are back in the flow.',
            },
          ],
        },
        {
          id: 'how-it-helps',
          heading: 'How the reader helps you finish',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Tap to look up: pronunciation, definitions, and in-book usage, right beside the text',
                'Bilingual view: sentence-by-sentence Chinese for stuck paragraphs, then back to English',
                'In-page AI: unpack long sentences and paragraphs with their context attached',
                'TTS: word-by-word highlighting when your eyes are tired',
                'Private library: tags, search, and Continue Reading where you stopped',
              ],
            },
          ],
        },
        {
          id: 'pick-a-book',
          heading: 'Picking a book',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Slightly above your level: few unknown words per page, but new expressions to learn',
                'A story or topic you genuinely want to read—interest beats difficulty charts',
                'Start with a short novel or a story you already know in Chinese',
              ],
            },
          ],
        },
        {
          id: 'steps',
          heading: 'From import to finished',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: 'Import the EPUB',
                  body: 'Upload the original you want to read (up to 50 MB); it joins your private library after processing.',
                },
                {
                  title: 'Pick it up daily',
                  body: 'Open the library; Continue Reading returns you to where you stopped.',
                },
                {
                  title: 'Understand beside the text',
                  body: 'Look up, toggle bilingual view, ask AI—then keep reading. No streaks, no vocab homework.',
                },
                { title: 'Finish one before starting the next', body: 'Finishing a book beats opening five at once.' },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'What level do I need to read original books?',
          answer:
            'Basic grammar and vocabulary are enough to start: pick a book with few unknown words per page and look up only what blocks understanding. If it feels too hard, start with short stories or books you already know.',
        },
        {
          question: 'What device do I need?',
          answer: 'Any desktop or mobile browser—no app download. EPUB only, up to 50 MB per book.',
        },
        {
          question: 'Is it free?',
          answer:
            'The Free tier is $0 with the full reader and daily quotas; open-source self-hosting is completely free. Hosted Pro is $6.9/mo early-bird.',
        },
      ],
      related: [
        { label: 'Learn English by reading (guide)', route: 'learn-english-by-reading' },
        { label: 'Bilingual reading, explained', route: 'shuangyu-duizhao-yuedu' },
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Meerkat Reader alternative', route: 'mengge-yueduqi-alternative' },
        { label: 'Full pricing and quotas', route: 'pricing' },
      ],
      cta: {
        title: 'Bring the original you want to read, and keep reading.',
        body: 'Free to start; upgrade when you need more quota.',
      },
    },
    'shuangyu-duizhao-yuedu': {
      meta: {
        title: 'Bilingual Reading App: Parallel English–Chinese EPUB Reader',
        description:
          'Bilingual reading with Gloaming Reader: sentence-by-sentence Chinese translation beside the English original, on demand. Tap-to-look-up, in-page AI, TTS. Free $0 tier, open source.',
      },
      eyebrow: 'Feature',
      title: 'Bilingual reading: parallel English and Chinese, sentence by sentence',
      lead: 'Gloaming Reader is a bilingual reading app for Chinese learners of English: the page stays the English original by default; turn on bilingual view and stuck paragraphs show sentence-by-sentence Chinese translation, then turn it off and keep reading. With tap-to-look-up, in-page AI and TTS. Free $0, Pro $6.9/mo early-bird, open source (AGPL-3.0) with free self-hosting.',
      updated: '2026-12-15',
      sections: [
        {
          id: 'what-is',
          heading: 'What bilingual (parallel text) reading is',
          blocks: [
            {
              type: 'p',
              text: 'Parallel text reading shows the original and its translation together: you check the translation when stuck, then return to the original. It is not whole-book translation—the original is always present, and the translation is scaffolding so you can keep reading it.',
            },
          ],
        },
        {
          id: 'how',
          heading: 'How Gloaming implements it',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Sentence by sentence: Chinese translation per sentence, never replacing whole paragraphs',
                'Original by default: no translation until you turn it on; the page stays calm',
                'Off anytime: return to English immediately; progress is unaffected',
                'Works with lookups and AI: tap a word first, check the sentence, ask AI if still stuck',
              ],
            },
          ],
        },
        {
          id: 'who',
          heading: 'Who it is for',
          blocks: [
            {
              type: 'bullets',
              items: [
                'Learners stuck on long sentences and paragraphs in original books',
                'Readers who want to depend less on translation over time',
                'Bilingual readers who check their understanding against the original',
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Is bilingual view a whole-book translation?',
          answer:
            'No. Whole-book translators produce a translated file to read afterwards; Gloaming keeps the English original and toggles sentence-level translation on demand. Different needs, different tools.',
        },
        {
          question: 'Which books are supported?',
          answer:
            'Your own EPUB files (up to 50 MB per book); no built-in catalog. Books join your private library after processing.',
        },
        {
          question: 'Is the translation accurate?',
          answer:
            'AI-generated translation may be inaccurate or incomplete; it is a reading aid. Verify anything important yourself.',
        },
      ],
      related: [
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'Read English original books', route: 'epub-yuanzhu-yuedu' },
        { label: 'Learn English by reading (guide)', route: 'learn-english-by-reading' },
        { label: 'Full pricing and quotas', route: 'pricing' },
        { label: 'FAQ', route: 'faq' },
      ],
      cta: {
        title: 'Turn bilingual view on for a sentence, then turn it off.',
        body: 'Free to start; upgrade when you need more quota.',
      },
    },
  },
};
