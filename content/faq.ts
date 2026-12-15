import type { Locale } from '@/lib/i18n';
import { routePath } from '@/lib/routes';
import {
  APP_LIBRARY_URL,
  APP_PRICING_URL,
  GITHUB_DEPLOYMENT_URL,
  GITHUB_ISSUES_URL,
  GITHUB_LOCAL_RUN_URL,
  GITHUB_URL,
  LICENSE_URL,
  SUPPORT_EMAIL,
} from '@/lib/site-config';

export type FaqLink = { label: string; href: string; external?: boolean };

export type FaqItem = {
  question: string;
  answer: string;
  bullets?: string[];
  code?: { label: string; content: string };
  links?: FaqLink[];
};

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

export type FaqPageText = {
  meta: { title: string; description: string };
  title: string;
  /* Accessible name for the category navigation. */
  indexLabel: string;
  groups: FaqGroup[];
  help: { title: string; body: string; githubLabel: string; emailLabel: string };
};

const QUICK_START_COMMANDS = `git clone https://github.com/zguiyang/gloaming-reader.git
cd gloaming-reader

pnpm compose:init
docker compose up -d

cp .env.example .env
# Set BETTER_AUTH_SECRET, FRONTEND_URL, and the storage/provider values you use
pnpm install
pnpm db:migrate

pnpm dev        # Next.js at http://localhost:3000
pnpm dev:jobs   # BullMQ worker, in a second terminal`;

function buildFaqText(locale: Locale): FaqPageText {
  const aupLabel = locale === 'zh' ? 'AI 使用规范' : 'Acceptable Use Policy';
  const privacyLabel = locale === 'zh' ? '隐私政策' : 'Privacy Policy';
  const refundLabel = locale === 'zh' ? '退款政策' : 'Refund Policy';
  const pricingLabel = locale === 'zh' ? '查看完整定价与额度' : 'See full pricing and quotas';
  const changelogLabel = locale === 'zh' ? '查看更新日志' : 'Open the changelog';
  const licenseLabel = locale === 'zh' ? '阅读 AGPL-3.0 许可证全文' : 'Read the AGPL-3.0 license';

  if (locale === 'zh') {
    return {
      meta: {
        title: '常见问题 · Gloaming Reader',
        description:
          'Gloaming Reader 常见问题：快速上手与 EPUB 上传、查词与双语对照、使用限制、自部署步骤与 AGPL 许可、托管套餐与退款。',
      },
      title: '常见问题与使用说明。',
      indexLabel: '问题分类',
      groups: [
        {
          id: 'quick-start',
          title: '快速上手',
          items: [
            {
              question: '如何开始使用 Gloaming Reader？',
              answer:
                '打开官方托管应用，未登录时会先弹出登录框。登录后进入书库，上传你自己的 EPUB，等解析完成后从书架打开，就可以开始阅读。',
              links: [
                { label: '打开在线应用', href: APP_LIBRARY_URL, external: true },
                { label: '打开应用定价页', href: APP_PRICING_URL, external: true },
              ],
            },
            {
              question: '支持哪些文件格式？有大小限制吗？',
              answer: '仅支持 EPUB，单本最大 50 MB。PDF、MOBI、TXT 等其他格式不支持。',
            },
            {
              question: '不登录可以用吗？',
              answer: '官方托管应用需要登录后使用；未登录时点击「开始阅读」会先弹出登录框。',
            },
            {
              question: '书库里有现成的书吗？',
              answer:
                '没有。Gloaming Reader 不提供内置书库或公共书目，读什么由你决定：把自己想读的 EPUB 上传进来即可。',
            },
            {
              question: '上传之后多久可以开始读？',
              answer:
                '上传后需要先解析 EPUB，处理完成后书会出现在书架上，即可打开阅读。解析期间书会显示处理中状态，较长的书可能需要稍等一会儿。',
            },
            {
              question: '下次打开，从哪里接着读？',
              answer:
                '打开书库，首屏的「继续阅读」会回到你上次停下的位置；你上传的书都在同一个入口，可以筛选、搜索和按标签整理。',
            },
          ],
        },
        {
          id: 'reading-guide',
          title: '阅读与查词',
          items: [
            {
              question: '怎么查词？',
              answer:
                '在阅读页选中或点击不认识的单词，音标、释义以及它在当前这本书里的用法会就地出现在正文旁，不必离开阅读页。',
            },
            {
              question: '双语对照怎么打开和关闭？',
              answer:
                '在阅读页打开双语对照后，读不懂的段落会逐句显示中文翻译；读完随时关掉，回到英文原文。默认始终是英文原文。',
            },
            {
              question: '页内问 AI 能问什么？',
              answer:
                '可以针对正在读的句子或段落直接提问，例如让它解释长句结构或换一种说法。上下文会随问题一起带上，答案在正文旁或侧栏展开，不需要复制粘贴到别处。',
            },
            {
              question: 'TTS 朗读是怎么工作的？',
              answer:
                '打开 TTS 朗读后，文字会逐词高亮跟随朗读进度；眼睛累了或在路上也能接着读。语音按段合成并缓存，重新收听已缓存的内容不会重复消耗额度。',
            },
            {
              question: '这些帮助会不会打断阅读？',
              answer:
                '不会默认展开。正文默认保持英文原文，查词、双语对照、页内问 AI 和朗读都需要你主动触发；不需要时关掉帮助，正文照样能读。',
            },
          ],
        },
        {
          id: 'learn-and-compare',
          title: '阅读方法与工具对比',
          items: [
            {
              question: '怎么用英文原著学英语？',
              answer:
                '选一本难度略高于当前水平、每页生词不多的原著；阅读时只查影响理解的词，卡住的段落用双语对照救急，读完一本再换下一本。完整方法见阅读指南。',
              links: [
                { label: '怎么用英文原著学英语（完整指南）', href: routePath(locale, 'learn-english-by-reading') },
              ],
            },
            {
              question: 'EPUB 阅读器可以点词翻译吗？',
              answer:
                '可以。Gloaming Reader 在阅读页选中单词即可看到音标、释义和它在当前这本书里的用法，还可以打开逐句双语对照，全程不必离开阅读页。',
              links: [{ label: '在线 EPUB 阅读器功能介绍', href: routePath(locale, 'read-epub-online') }],
            },
            {
              question: '双语对照阅读怎么实现？',
              answer:
                '在 Gloaming Reader 阅读页打开双语对照，读不懂的段落会逐句显示中文翻译；默认始终是英文原文，读完随时关掉。',
              links: [{ label: '双语对照阅读详解', href: routePath(locale, 'shuangyu-duizhao-yuedu') }],
            },
            {
              question: 'Gloaming 和蒙哥阅读器有什么区别？',
              answer:
                '蒙哥阅读器是移动端英文阅读 App；Gloaming Reader 是 Web 应用，浏览器免下载，主打带入自己的 EPUB 原版书、页内问 AI，并以 AGPL-3.0 开源、可免费自部署。逐项对比见替代方案页。',
              links: [{ label: '蒙哥阅读器替代方案对比', href: routePath(locale, 'mengge-yueduqi-alternative') }],
            },
          ],
        },
        {
          id: 'limits',
          title: '使用限制与边界',
          items: [
            {
              question: '使用 Gloaming Reader 有哪些限制？',
              answer: '当前版本的边界很清楚：',
              bullets: [
                '仅支持 EPUB，单本最大 50 MB。',
                '没有内置书库或公共书目，需要上传自己的 EPUB。',
                'AI 辅助与语音合成依赖模型和语音服务商：官方托管按套餐提供额度，自部署需要自行配置。',
                '产品已发布正式版，官方托管订阅已开放；功能、界面与接口会持续迭代。',
              ],
            },
            {
              question: '托管版哪些功能受套餐额度影响？',
              answer:
                '官方托管套餐对 AI 请求、语音合成和书架数量设有额度，具体数值见定价页。额度用完后阅读和已缓存语音的播放不受影响，仅 AI 辅助与语音合成暂停；每日额度次日自动重置，不会产生额外扣费。',
              links: [{ label: pricingLabel, href: routePath(locale, 'pricing') }],
            },
            {
              question: 'AI 的释义、翻译和回答可靠吗？',
              answer:
                'AI 生成的释义、翻译和回答可能不准确或不完整，它们只是阅读辅助；重要内容请自行核实。官方托管实例上的 AI 输出遵循我们的 AI 使用规范。',
              links: [{ label: aupLabel, href: routePath(locale, 'aup') }],
            },
            {
              question: '可以自带 API Key 吗？',
              answer: '托管实例不支持。托管实例的 AI 使用实例统一配置的模型；自部署可以接入你自己的模型和语音服务商。',
            },
            {
              question: 'Gloaming Reader 和背单词 App 有什么不同？',
              answer:
                'Gloaming Reader 把阅读本身当作主业：没有课程树、打卡 streak 和背诵计划，首页是书架与正文，查词、翻译、提问、朗读都只在卡住时出现。',
            },
            {
              question: '界面支持哪些语言？适合谁用？',
              answer:
                'Gloaming Reader 面向中文英语学习者，应用提供中文与英文界面；这个官网同样提供中文与英文两个版本。',
            },
          ],
        },
        {
          id: 'self-host',
          title: '自部署与配置',
          items: [
            {
              question: '自部署收费吗？包含订阅或配额吗？',
              answer:
                '不收费。Gloaming Reader 以 AGPL-3.0-or-later 开源，自部署实例不包含订阅、计费或配额机制。服务器以及模型、语音服务商的费用由你自己承担。',
            },
            {
              question: '自部署需要准备什么？',
              answer: '开始之前需要：',
              bullets: [
                'Node.js 24+ 与 pnpm 10+。',
                'PostgreSQL、Redis 与 S3 兼容对象存储；本地开发可以用 Docker 启动 Postgres 与 Redis。',
                '你自己选择的 AI 模型服务商与语音服务商配置。',
              ],
            },
            {
              question: '怎样从源码本地跑起来？',
              answer: '克隆仓库后，按 README 的快速开始执行：',
              code: { label: '本地运行（README 快速开始）', content: QUICK_START_COMMANDS },
              links: [
                { label: '完整本地运行说明（docs/LOCAL_RUN.md）', href: GITHUB_LOCAL_RUN_URL, external: true },
                { label: '部署说明（docs/deployment.md）', href: GITHUB_DEPLOYMENT_URL, external: true },
              ],
            },
            {
              question: '部署形态是什么样的？',
              answer:
                '默认部署是一个 Next.js 应用（界面与 /api/* 路由）加一个可选的同仓库 BullMQ jobs worker；数据层使用外部的 PostgreSQL、Redis 与对象存储。仓库是单个 pnpm 包，不是多包 workspace。',
              links: [{ label: '部署说明（docs/deployment.md）', href: GITHUB_DEPLOYMENT_URL, external: true }],
            },
            {
              question: 'AGPL-3.0 对我有什么要求？',
              answer:
                '你可以自托管、修改和再分发，包括商业使用。如果你修改后通过网络向他人提供服务，需要向这些用户提供相应的源码。官方托管实例是最省事的使用方式。',
              links: [
                { label: licenseLabel, href: LICENSE_URL, external: true },
                { label: '在 GitHub 查看源码', href: GITHUB_URL, external: true },
              ],
            },
            {
              question: '自部署实例怎么配置 AI 和语音？',
              answer:
                '自部署实例需要填写你自己的模型服务商和语音服务商凭据，并按需选择各用途使用的模型。具体配置项与存储设置见仓库里的 docs/LOCAL_RUN.md。',
              links: [{ label: '完整本地运行说明（docs/LOCAL_RUN.md）', href: GITHUB_LOCAL_RUN_URL, external: true }],
            },
          ],
        },
        {
          id: 'billing',
          title: '托管、订阅与额度',
          items: [
            {
              question: '托管套餐有哪几档？价格是多少？',
              answer:
                '官方托管提供 Free、Pro、Max 三档，目前为早鸟价：Free $0；Pro $6.9/月或 $59/年；Max $14.9/月或 $119/年。完整额度与当前价格以定价页和应用内为准。',
              links: [{ label: pricingLabel, href: routePath(locale, 'pricing') }],
            },
            {
              question: '年付比按月付省多少？',
              answer:
                '按当前早鸟价，Pro 年付 $59，折合 $4.92/月，比按月付 12 个月（$82.8）省约 29%。Max 年付 $119，折合 $9.92/月，比按月付 12 个月（$178.8）省约 33%。',
            },
            {
              question: '早鸟价之后会涨价吗？',
              answer:
                '会恢复常规价：Pro $8.9/月、$69/年；Max $17.9/月、$149/年。早鸟阶段结束时间尚未确定，届时会在定价页更新；已订阅的周期不受后续调价影响。',
            },
            {
              question: '怎么订阅和付款？',
              answer:
                '订阅、结账与取消都在应用内完成：在应用的定价页选择套餐后会进入支付服务商（Waffo）的结账页。未登录时会先弹出登录框。',
              links: [{ label: '打开应用定价页', href: APP_PRICING_URL, external: true }],
            },
            {
              question: '取消订阅后会发生什么？',
              answer: '本周期结束前额度照常可用；到期后自动回到 Free，书籍与阅读记录不受影响。',
            },
            {
              question: '额度用完会怎样？',
              answer:
                '每日额度次日自动重置，不会产生额外扣费。阅读不受影响，仅 AI 辅助与语音合成暂停；已缓存语音的播放始终免费。',
            },
            {
              question: '可以退款吗？',
              answer: '可以。官方托管订阅在支付后 14 天内可申请退款，无需说明理由，每个账号限一次。',
              links: [{ label: refundLabel, href: routePath(locale, 'refund') }],
            },
            {
              question: '官方托管和自己部署怎么选？',
              answer:
                '想要开箱即用、不想自己管服务器和模型配置，用官方托管；想完全掌控数据和模型，选择自部署，免费且不含订阅与配额。',
            },
          ],
        },
        {
          id: 'general',
          title: '其他问题',
          items: [
            {
              question: 'Gloaming Reader 现在稳定吗？',
              answer:
                'Gloaming Reader 已发布正式版并正式上线，官方托管提供 Free、Pro、Max 三档订阅。功能、界面和接口会持续迭代，适合愿意接受变化、并将问题反馈给我们的读者。',
            },
            {
              question: '我的书和数据放在哪里？',
              answer:
                '托管实例上，你上传的书和阅读数据保存在托管服务中，用于提供阅读、保留历史、执行额度和排查故障；删除作品会移除其已存储的内容。自部署时，书和数据都在你自己的存储里。',
              links: [{ label: privacyLabel, href: routePath(locale, 'privacy') }],
            },
            {
              question: 'AI 请求会把我的文本发到哪里？',
              answer:
                '使用 AI 阅读辅助、翻译或语音合成时，相关文本会连同上下文发送给所选模型或语音服务商（如 OpenAI、Anthropic、Google、DeepSeek、Qwen 或 Microsoft Azure Speech）。当前启用的模型可在应用内「阅读设置 → 阅读能力」中查看。',
              links: [{ label: privacyLabel, href: routePath(locale, 'privacy') }],
            },
            {
              question: '怎么反馈问题或提建议？',
              answer: '欢迎在 GitHub 提 issue，或直接发送邮件。',
              links: [
                { label: 'GitHub Issues', href: GITHUB_ISSUES_URL, external: true },
                { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
              ],
            },
            {
              question: '在哪里可以看到最新改动？',
              answer: '公开版本变更记录在更新日志页，每个版本都对应 GitHub 上的一个 git tag。',
              links: [
                { label: changelogLabel, href: routePath(locale, 'changelog') },
                { label: 'GitHub Tags', href: `${GITHUB_URL}/tags`, external: true },
              ],
            },
          ],
        },
      ],
      help: {
        title: '没有找到答案？',
        body: '在 GitHub 提 issue 或发送邮件，我们会尽快回复。',
        githubLabel: '在 GitHub 提 issue',
        emailLabel: '发送邮件',
      },
    };
  }

  return {
    meta: {
      title: 'FAQ · Gloaming Reader',
      description:
        'Gloaming Reader FAQ: quick start and EPUB uploads, lookups and bilingual view, limits, self-hosting steps and the AGPL license, hosted plans and refunds.',
    },
    title: 'Questions, answered.',
    indexLabel: 'Categories',
    groups: [
      {
        id: 'quick-start',
        title: 'Quick start',
        items: [
          {
            question: 'How do I start using Gloaming Reader?',
            answer:
              'Open the official hosted app; if you are not signed in, a sign-in dialog appears first. After signing in, go to your Library, upload your own EPUB, and open it from the shelf once processing finishes.',
            links: [
              { label: 'Open the web app', href: APP_LIBRARY_URL, external: true },
              { label: 'Open pricing in the app', href: APP_PRICING_URL, external: true },
            ],
          },
          {
            question: 'Which file formats are supported? Is there a size limit?',
            answer: 'EPUB only, up to 50 MB per book. Other formats such as PDF, MOBI, or TXT are not supported.',
          },
          {
            question: 'Can I use it without signing in?',
            answer:
              'The official hosted app requires signing in; if you are not signed in, the “Start reading” button opens a sign-in dialog first.',
          },
          {
            question: 'Does the Library come with books?',
            answer:
              'No. Gloaming Reader has no built-in library or public catalog. What you read is up to you—upload the EPUBs you want to read.',
          },
          {
            question: 'How soon can I start reading after uploading?',
            answer:
              'The EPUB is parsed first. Once processing finishes, the book appears on the shelf and can be opened. While processing, the book shows a processing state; longer books may take a little while.',
          },
          {
            question: 'Where do I pick up next time?',
            answer:
              'Open the Library: Continue Reading at the top returns you to where you stopped. All your uploads live in one place, ready to filter, search, and organize with tags.',
          },
        ],
      },
      {
        id: 'reading-guide',
        title: 'Reading and lookups',
        items: [
          {
            question: 'How do I look up a word?',
            answer:
              'Select or tap an unfamiliar word in the reader. Pronunciation, definitions, and how the word is used in the current book appear right beside the text—without leaving the reading page.',
          },
          {
            question: 'How do I turn bilingual view on and off?',
            answer:
              'Turn on bilingual view in the reader to show sentence-by-sentence Chinese translation for a paragraph you are stuck on. Turn it off anytime to return to the English original. The default always stays the English original.',
          },
          {
            question: 'What can I ask the in-page AI?',
            answer:
              'Ask directly about the sentence or paragraph you are reading—for example, to unpack a long sentence or rephrase it. The surrounding context comes along, and the answer opens inline or in the side panel. No copy-pasting.',
          },
          {
            question: 'How does TTS listening work?',
            answer:
              'Turn on TTS and the text highlights word by word as it is read aloud—useful when your eyes are tired or you are on the move. Speech is synthesized and cached in segments, so replaying cached audio does not use quota again.',
          },
          {
            question: 'Will these tools interrupt my reading?',
            answer:
              'Nothing opens by default. The page stays the English original; lookups, bilingual view, in-page AI, and listening all start only when you ask. Turn help off and the text still reads.',
          },
        ],
      },
      {
        id: 'learn-and-compare',
        title: 'Learning methods & comparisons',
        items: [
          {
            question: 'How can I learn English by reading novels?',
            answer:
              'Pick a novel slightly above your level with few unknown words per page; look up only words that block understanding, use bilingual view for stuck paragraphs, and finish one book before starting the next. The full method is in our guide.',
            links: [
              { label: 'Learn English by reading (full guide)', href: routePath(locale, 'learn-english-by-reading') },
            ],
          },
          {
            question: "What's the best EPUB reader with a built-in dictionary?",
            answer:
              'Look for in-page lookups (pronunciation, definitions, in-book usage), a bilingual toggle, and progress that resumes where you stopped. Gloaming Reader does all three in the browser, with a free tier and open-source self-hosting.',
            links: [
              { label: 'Read EPUB online with translation & dictionary', href: routePath(locale, 'read-epub-online') },
            ],
          },
          {
            question: 'Can I read EPUB books with bilingual translation?',
            answer:
              'Yes. Turn on bilingual view in Gloaming Reader to see sentence-by-sentence Chinese translation beside the English original, and turn it off anytime. The default always stays the English original.',
            links: [{ label: 'Bilingual reading, explained', href: routePath(locale, 'shuangyu-duizhao-yuedu') }],
          },
          {
            question: 'Is there a free LingQ alternative?',
            answer:
              'Gloaming Reader has a $0 Free tier with the full reader and daily quotas, and it is open source (AGPL-3.0), so self-hosting is completely free. Hosted Pro is $6.9/mo at early-bird pricing. See the side-by-side comparison.',
            links: [{ label: 'Gloaming Reader vs LingQ', href: routePath(locale, 'lingq-alternative') }],
          },
        ],
      },
      {
        id: 'limits',
        title: 'Limits and boundaries',
        items: [
          {
            question: 'What are the limits of Gloaming Reader?',
            answer: 'The current boundaries are simple:',
            bullets: [
              'EPUB only, up to 50 MB per book.',
              'No built-in library or public catalog—you upload your own EPUBs.',
              'AI assistance and speech synthesis depend on model and speech providers: the hosted service includes plan quotas; self-hosting requires your own configuration.',
              'Official release: hosted subscriptions are available, and features, interface, and APIs will keep evolving.',
            ],
          },
          {
            question: 'Which hosted features are affected by plan quotas?',
            answer:
              'Hosted plans set quotas for AI requests, speech synthesis, and shelf size; the numbers are on the pricing page. When a quota runs out, reading and cached speech keep working—only AI assistance and speech synthesis pause. Daily quotas reset the next day and never trigger extra charges.',
            links: [{ label: pricingLabel, href: routePath(locale, 'pricing') }],
          },
          {
            question: 'Are AI definitions, translations, and answers reliable?',
            answer:
              'AI-generated definitions, translations, and replies may be inaccurate or incomplete; they are reading aids, so verify anything important. AI output on the official hosted instance follows our Acceptable Use Policy.',
            links: [{ label: aupLabel, href: routePath(locale, 'aup') }],
          },
          {
            question: 'Can I bring my own API key?',
            answer:
              'Not on the hosted instance. Hosted AI runs on the models configured for the instance; self-hosted deployments connect their own model and speech providers.',
          },
          {
            question: 'How is Gloaming Reader different from a vocabulary app?',
            answer:
              'Gloaming Reader treats reading itself as the main job: no course trees, streak guilt, or memorization plans. Home is the shelf and the text, and lookups, translation, questions, and listening appear only when you are stuck.',
          },
          {
            question: 'Which languages does the interface support? Who is it for?',
            answer:
              'Gloaming Reader is built for Chinese learners of English. The app offers Chinese and English interfaces, and this site is available in both Chinese and English.',
          },
        ],
      },
      {
        id: 'self-host',
        title: 'Self-hosting and configuration',
        items: [
          {
            question: 'Does self-hosting cost anything? Are there subscriptions or quotas?',
            answer:
              'No. Gloaming Reader is open source under AGPL-3.0-or-later, and self-hosted instances have no subscription, billing, or quota mechanisms at all. You cover your own server and model/speech provider costs.',
          },
          {
            question: 'What do I need to self-host?',
            answer: 'Before you start, you need:',
            bullets: [
              'Node.js 24+ and pnpm 10+.',
              'PostgreSQL, Redis, and S3-compatible object storage; for local development, Docker can run Postgres and Redis.',
              'Configuration for the AI model and speech providers you choose.',
            ],
          },
          {
            question: 'How do I run it locally from source?',
            answer: 'Clone the repository, then follow the README quick start:',
            code: { label: 'Run locally (README quick start)', content: QUICK_START_COMMANDS },
            links: [
              { label: 'Full local runbook (docs/LOCAL_RUN.md)', href: GITHUB_LOCAL_RUN_URL, external: true },
              { label: 'Deployment notes (docs/deployment.md)', href: GITHUB_DEPLOYMENT_URL, external: true },
            ],
          },
          {
            question: 'What does the deployment look like?',
            answer:
              'The default deployment is one Next.js app (UI and /api/* route handlers) plus an optional BullMQ jobs worker in the same package; the data layer uses external PostgreSQL, Redis, and object storage. The repo is a single pnpm package, not a multi-package workspace.',
            links: [{ label: 'Deployment notes (docs/deployment.md)', href: GITHUB_DEPLOYMENT_URL, external: true }],
          },
          {
            question: 'What does AGPL-3.0 require of me?',
            answer:
              'You can self-host, modify, and redistribute it, including for commercial use. If you modify it and make it available to others over a network, you must offer those users the corresponding source. The official hosted instance is the easiest way to use it.',
            links: [
              { label: licenseLabel, href: LICENSE_URL, external: true },
              { label: 'View source on GitHub', href: GITHUB_URL, external: true },
            ],
          },
          {
            question: 'How do I configure AI and speech on my own instance?',
            answer:
              'A self-hosted instance needs your own model and speech provider credentials, and you choose which model serves each purpose. See docs/LOCAL_RUN.md in the repository for the configuration keys and storage settings.',
            links: [{ label: 'Full local runbook (docs/LOCAL_RUN.md)', href: GITHUB_LOCAL_RUN_URL, external: true }],
          },
        ],
      },
      {
        id: 'billing',
        title: 'Hosted plans, billing, and quotas',
        items: [
          {
            question: 'Which hosted plans are there, and what do they cost?',
            answer:
              'The official hosted service comes in Free, Pro, and Max at current early-bird prices: Free $0; Pro $6.9/mo or $59/yr; Max $14.9/mo or $119/yr. Full quotas and current prices are shown on the pricing page and in the app.',
            links: [{ label: pricingLabel, href: routePath(locale, 'pricing') }],
          },
          {
            question: 'How much does yearly billing save?',
            answer:
              'At current early-bird prices, Pro yearly is $59—about $4.92/mo, roughly 29% less than 12 monthly payments ($82.8). Max yearly is $119—about $9.92/mo, roughly 33% less than 12 monthly payments ($178.8).',
          },
          {
            question: 'Will the price go up after the early-bird period?',
            answer:
              'Regular prices will return: Pro $8.9/mo or $69/yr; Max $17.9/mo or $149/yr. The early-bird end date has not been set yet and will be announced on the pricing page; active prepaid periods are not affected by later price changes.',
          },
          {
            question: 'How do I subscribe and pay?',
            answer:
              'Subscriptions, checkout, and cancellation all happen in the app: pick a plan on the app’s pricing page and you go to the payment provider’s (Waffo) checkout. If you are not signed in, a sign-in dialog appears first.',
            links: [{ label: 'Open pricing in the app', href: APP_PRICING_URL, external: true }],
          },
          {
            question: 'What happens when I cancel?',
            answer:
              'Your quotas stay active until the end of the current period, then the account reverts to Free. Books and reading history are unaffected.',
          },
          {
            question: 'What happens when I reach a quota?',
            answer:
              'Daily quotas reset the next day and never trigger extra charges. Reading stays available; only AI assistance and speech synthesis pause. Cached speech remains free to play.',
          },
          {
            question: 'Can I get a refund?',
            answer:
              'Yes. A hosted subscription can be refunded within 14 days of payment, no questions asked, once per account.',
            links: [{ label: refundLabel, href: routePath(locale, 'refund') }],
          },
          {
            question: 'Should I use the hosted service or self-host?',
            answer:
              'Choose the hosted service if you want it working out of the box without running servers or model configuration. Choose self-hosting if you want full control over data and models—it is free, with no subscriptions or quotas.',
          },
        ],
      },
      {
        id: 'general',
        title: 'Other questions',
        items: [
          {
            question: 'Is Gloaming Reader stable right now?',
            answer:
              'Gloaming Reader has reached its official release and is live, with hosted subscriptions in Free, Pro, and Max. Features, interface, and APIs will keep evolving; it suits readers who are comfortable with change and willing to report what breaks.',
          },
          {
            question: 'Where are my books and data stored?',
            answer:
              'On the hosted instance, your uploaded books and reading data are stored in the hosted service to provide reading, history, quota enforcement, and troubleshooting; deleting a work removes its stored content. When self-hosting, books and data stay in storage you control.',
            links: [{ label: privacyLabel, href: routePath(locale, 'privacy') }],
          },
          {
            question: 'Where do AI requests send my text?',
            answer:
              'When you use AI reading assistance, translation, or speech synthesis, the relevant text is sent with context to the selected model or speech provider (such as OpenAI, Anthropic, Google, DeepSeek, Qwen, or Microsoft Azure Speech). The active models are shown in the app under Reading settings → Reading capabilities.',
            links: [{ label: privacyLabel, href: routePath(locale, 'privacy') }],
          },
          {
            question: 'How do I report a problem or send a suggestion?',
            answer: 'Open an issue on GitHub or send an email.',
            links: [
              { label: 'GitHub Issues', href: GITHUB_ISSUES_URL, external: true },
              { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
            ],
          },
          {
            question: 'Where can I see the latest changes?',
            answer: 'Public changes are recorded on the changelog page, and every release maps to a git tag on GitHub.',
            links: [
              { label: changelogLabel, href: routePath(locale, 'changelog') },
              { label: 'GitHub Tags', href: `${GITHUB_URL}/tags`, external: true },
            ],
          },
        ],
      },
    ],
    help: {
      title: 'Didn’t find your answer?',
      body: 'Open an issue on GitHub or send an email, and we will get back to you.',
      githubLabel: 'Open an issue on GitHub',
      emailLabel: 'Send an email',
    },
  };
}

export const FAQ_TEXT: Record<Locale, FaqPageText> = {
  zh: buildFaqText('zh'),
  en: buildFaqText('en'),
};
