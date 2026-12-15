import type { Locale } from '@/lib/i18n';
import type { RouteKey } from '@/lib/routes';

export type HomeContent = {
  meta: { title: string; description: string };
  hero: {
    brandPrefix: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    shotAlt: string;
  };
  problem: {
    title: string;
    lead: string;
    items: { title: string; body: string }[];
    shotAlt: string;
  };
  features: {
    title: string;
    lead: string;
    items: { title: string; body: string }[];
    linksLabel: string;
    links: { label: string; route: RouteKey }[];
  };
  boundaries: {
    title: string;
    items: { title: string; body: string }[];
  };
  steps: {
    title: string;
    items: {
      step: string;
      title: string;
      body: string;
      points: string[];
      shot: string;
      shotAlt: string;
    }[];
  };
  selfHost: {
    title: string;
    lead: string;
    points: { title: string; body: string }[];
    faqLink: string;
    githubLink: string;
  };
  pricing: {
    title: string;
    lead: string;
    fullPricingLink: string;
    yearlyHint: (yearly: string) => string;
  };
  cta: {
    titleLine1: string;
    titleLine2: string;
    body: string;
    primary: string;
  };
};

export const HOME_CONTENT: Record<Locale, HomeContent> = {
  zh: {
    meta: {
      title: 'Gloaming Reader 书灯阅读｜AI 英语原版书阅读工具（EPUB 点词查询 · 双语对照）',
      description:
        'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 英语阅读环境：导入 EPUB 原版书，点词查询、双语对照、页内问 AI、TTS 朗读。早鸟 $6.9/月，开源可免费自部署。',
    },
    hero: {
      brandPrefix: 'Gloaming Reader 书灯阅读',
      eyebrow: 'AI 原生英语阅读环境 · 正式版',
      titleLine1: '真实原文值得读，',
      titleLine2: '但经常读不下去。',
      lead: 'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 原生阅读环境。导入你自己的 EPUB 原版书，在安静的阅读器里读真实英文原著；遇到生词、长句或整段读不懂时，帮助就在正文旁。',
      primaryCta: '开始阅读',
      secondaryCta: '看看如何自部署',
      shotAlt: 'Gloaming Reader 阅读界面：英文小说正文居中排版，顶部显示书名、章节进度与工具栏。',
    },
    problem: {
      title: '真正难的，是读着读着就被工具打断了。',
      lead: '问题往往不是生词太难，而是每次遇到，工具都在打断你想享受的阅读沉浸。',
      items: [
        {
          title: '查一下，就要离开正在读的那一页',
          body: '切换词典 App 或标签页，复制粘贴。等你弄懂这个词，刚刚建立的语境和情绪已经烟消云散。',
        },
        {
          title: '一求助，就变成上课、刷词，或跟模型聊天',
          body: '弹出语法考题、记忆曲线和长篇大论的对话框。原本只想静静读书，却被拖入了机械的学习流程。',
        },
        {
          title: '下次打开，又不知道接着读哪一份、停在哪一页',
          body: '缺少专为长文阅读打磨的连续感，书本四散在各处，进度遗失，最后不得不从头放弃。',
        },
      ],
      shotAlt: '在阅读页中选中单词 prairie，正文旁弹出音标、中文与英文释义，以及「问 AI 深入讲解」入口。',
    },
    features: {
      title: '书留在眼前，帮助只在需要时出现。',
      lead: '查词、翻译、提问、朗读，都围绕正在读的正文展开；不需要时收起，回到原文。',
      items: [
        {
          title: '带入自己的 EPUB',
          body: '上传你自己的书，解析完成后收进私人书库，用标签整理、按书名或作者搜索；读什么由你决定。',
        },
        {
          title: '点词就查',
          body: '选中不认识的词，音标、释义和它在当前这本书里的用法就地出现，不必离开阅读页。',
        },
        {
          title: '双语对照',
          body: '读不懂的段落可以逐句显示中文翻译；读完关掉，回到英文原文。',
        },
        {
          title: '页内问 AI',
          body: '针对正在读的句子或段落直接提问，上下文随问题一起带上，答案在正文旁或侧栏展开，不用复制粘贴到别处。',
        },
        {
          title: '读或听',
          body: '打开 TTS 朗读，逐词高亮跟着走；眼睛累了或在路上，也能接着读。',
        },
      ],
      linksLabel: '延伸阅读',
      links: [
        { label: '英语原版书阅读', route: 'epub-yuanzhu-yuedu' },
        { label: '双语对照阅读', route: 'shuangyu-duizhao-yuedu' },
        { label: '在线 EPUB 阅读器', route: 'read-epub-online' },
        { label: '用阅读学英语', route: 'learn-english-by-reading' },
        { label: 'LingQ 替代对比', route: 'lingq-alternative' },
        { label: '蒙哥阅读器替代', route: 'mengge-yueduqi-alternative' },
      ],
    },
    boundaries: {
      title: '开始之前，先说清楚边界。',
      items: [
        {
          title: '仅支持 EPUB，单本 ≤ 50 MB',
          body: '上传格式仅限 EPUB，单本不超过 50 MB；PDF、MOBI、TXT 等其他格式不支持。',
        },
        {
          title: '没有内置书库',
          body: '不提供公共书库或书目浏览，想读的书需要自己上传；解析完成后收进你的私人书库。',
        },
      ],
    },
    steps: {
      title: '从导入一本书，到下次接着读。',
      items: [
        {
          step: '01',
          title: '先把书放进来',
          body: '登录后上传你自己的 EPUB。处理完成后，书会出现在同一个书架上。',
          points: ['上传 EPUB 收进私人书库', '解析完成后从书架打开阅读'],
          shot: '/landing/shot-library-upload.webp',
          shotAlt: 'Gloaming Reader 书库的上传对话框：将 EPUB 拖到这里或点击选择文件，提示「支持 EPUB · 最大 50 MB」。',
        },
        {
          step: '02',
          title: '卡住时，在正文旁弄懂，然后继续读',
          body: '选中单词就查，选中句子可以问 AI，也可以打开双语对照或听朗读。默认始终是英文原文；关掉帮助，正文照样能读。',
          points: ['帮助留在正文旁，不必跳出页面', '需要时打开双语对照，随时可以关掉', '需要时听朗读，逐词高亮'],
          shot: '/landing/shot-reader-help.webp',
          shotAlt: 'Gloaming Reader 阅读界面与右侧阅读助手面板：可以针对正在读的正文提问。',
        },
        {
          step: '03',
          title: '回到书库，接着上一次读',
          body: '书库不是学习仪表盘。打开就能看到「继续阅读」，你上传的书都在同一个入口，可筛选、搜索和按标签整理。',
          points: ['首屏「继续阅读」回到上次停下的位置', '没有打卡徽章，也没有背诵计划'],
          shot: '/landing/shot-library.webp',
          shotAlt: 'Gloaming Reader 书库界面：顶部是「继续阅读」进度卡片，下方是按状态与标签整理的书架。',
        },
      ],
    },
    selfHost: {
      title: '也可以把它放在自己的服务器上。',
      lead: 'Gloaming Reader 以 AGPL-3.0-or-later 开源，自部署免费。一个 Next.js 应用加可选的 jobs worker，配上你自己选择的 PostgreSQL、Redis 与 S3 兼容对象存储；书和数据都在你控制的存储里，自部署实例不包含订阅、计费或配额机制。',
      points: [
        {
          title: 'AGPL-3.0-or-later',
          body: '可以自托管、修改和再分发，包括商业使用。如果修改后通过网络向他人提供服务，需要向这些用户提供相应的源码。',
        },
        {
          title: '部署形态',
          body: '一个 Next.js 应用（界面与 /api/*）加可选的同仓库 BullMQ worker；数据层使用外部 PostgreSQL、Redis 与对象存储。',
        },
        {
          title: '服务商自备',
          body: 'AI 与 TTS 功能需要配置你自己的模型和语音服务商；官方托管实例则已经统一配置好。',
        },
      ],
      faqLink: '查看快速开始与部署说明',
      githubLink: '在 GitHub 查看源码',
    },
    pricing: {
      title: '免费可以开始，需要更多额度再升级。',
      lead: '官方托管提供 Free、Pro、Max 三档，按套餐包含 AI 请求、语音合成与书架额度。',
      fullPricingLink: '查看完整定价与额度',
      yearlyHint: (yearly) => `或 ${yearly}/年`,
    },
    cta: {
      titleLine1: '带上你想读的 EPUB，',
      titleLine2: '开始读下去。',
      body: '卡住时在正文旁弄懂，然后继续。不是上课，也不是去聊天。',
      primary: '开始阅读',
    },
  },
  en: {
    meta: {
      title: 'Gloaming Reader: AI English Reading App — Read EPUB Books with Tap-to-Translate',
      description:
        'AI-native English reading app for Chinese learners: bring your own EPUB and read English books with tap-to-translate, bilingual view, in-page AI and TTS. From $6.9/mo, open-source (AGPL-3.0) with free self-hosting.',
    },
    hero: {
      brandPrefix: 'Gloaming Reader',
      eyebrow: 'AI-native English reading · Official release',
      titleLine1: 'Real source texts are worth reading,',
      titleLine2: 'but they’re hard to finish.',
      lead: 'Gloaming Reader is an AI-native reading environment for Chinese learners of English. Bring your own EPUB, read authentic English books in a calm, book-like reader, and get help beside the text when a word, sentence, or paragraph blocks you.',
      primaryCta: 'Start reading',
      secondaryCta: 'See how self-hosting works',
      shotAlt:
        'The Gloaming Reader reading view: an English novel set in a centered column, with the book title, progress, and toolbar at the top.',
    },
    problem: {
      title: 'The hard part is getting pulled out of the page you wanted to stay in.',
      lead: 'It often isn’t that a word is too hard—it’s that every tool pulls you out of the page you wanted to stay in.',
      items: [
        {
          title: 'One lookup, and you’ve left the page',
          body: 'Switch apps, copy-paste, come back—and the context you just built is gone.',
        },
        {
          title: 'Ask for help, and it turns into class, drills, or chat',
          body: 'Quizzes, review curves, long dialogues. You only wanted to keep reading.',
        },
        {
          title: 'Next time, you can’t find where you stopped',
          body: 'Books scatter, progress fades, and it’s easier to give up than to resume.',
        },
      ],
      shotAlt:
        'The word “prairie” selected in the reader, with a popover showing pronunciation, Chinese and English definitions, and an “Ask AI” entry.',
    },
    features: {
      title: 'The book stays in front of you. Help appears only when needed.',
      lead: 'Lookups, translation, questions, and listening all revolve around the page you’re reading—then fold away when you’re back in the flow.',
      items: [
        {
          title: 'Bring your own EPUB',
          body: 'Upload your own books; once processing finishes, they join your private Library, where you can organize with tags and search by title or author. What you read is up to you.',
        },
        {
          title: 'Tap to look up',
          body: 'Select an unfamiliar word to see pronunciation, definitions, and how it’s used in the book you’re reading—right beside the text.',
        },
        {
          title: 'Bilingual view',
          body: 'Turn on sentence-by-sentence Chinese translation for a dense paragraph, then turn it off and return to the English original.',
        },
        {
          title: 'In-page AI',
          body: 'Ask about the sentence or paragraph you’re reading. The surrounding context comes along, and the answer opens inline or in the side panel—no copy-pasting.',
        },
        {
          title: 'Read or listen',
          body: 'Turn on TTS with word-by-word highlighting when your eyes are tired or you’re on the move.',
        },
      ],
      linksLabel: 'Go deeper',
      links: [
        { label: 'Read EPUB online', route: 'read-epub-online' },
        { label: 'English original books', route: 'epub-yuanzhu-yuedu' },
        { label: 'Bilingual reading', route: 'shuangyu-duizhao-yuedu' },
        { label: 'Learn English by reading', route: 'learn-english-by-reading' },
        { label: 'LingQ alternative', route: 'lingq-alternative' },
        { label: 'Beelinguapp alternative', route: 'beelinguapp-alternative' },
      ],
    },
    boundaries: {
      title: 'A few limits, stated up front.',
      items: [
        {
          title: 'EPUB only, up to 50 MB per book',
          body: 'Uploads are limited to EPUB files of 50 MB or less. PDF, MOBI, TXT, and other formats are not supported.',
        },
        {
          title: 'No built-in book catalog',
          body: 'There is no public catalog or browse-to-save library. Bring the books you want; once processing finishes, they join your private Library.',
        },
      ],
    },
    steps: {
      title: 'From bringing one book in to picking it up again.',
      items: [
        {
          step: '01',
          title: 'Bring your book in first',
          body: 'Sign in and upload your own EPUB. When processing finishes, it appears on the same shelf.',
          points: ['EPUB uploads stay in your private Library', 'Open from the same shelf once processing finishes'],
          shot: '/landing/shot-library-upload.webp',
          shotAlt:
            'The upload dialog in the Gloaming Reader Library: drop an EPUB or choose a file, with a note that EPUB files up to 50 MB are supported.',
        },
        {
          step: '02',
          title: 'When stuck, understand it beside the text—then keep reading',
          body: 'Select a word to look it up, select a sentence to ask AI, or turn on bilingual view and listen. The default stays the English original; turn help off and the text still reads.',
          points: [
            'Help stays beside the page—no app switching',
            'Open bilingual view when useful, hide it anytime',
            'Listen when you need it, with word-by-word highlight',
          ],
          shot: '/landing/shot-reader-help.webp',
          shotAlt:
            'The Gloaming Reader reading view with the reading assistant panel open on the right, ready for a question about the text.',
        },
        {
          step: '03',
          title: 'Come home to what you left unfinished',
          body: 'Library isn’t a study dashboard. Open it and continue reading—all your uploads live in one place, ready to filter, search, and organize with tags.',
          points: ['Continue Reading returns you to where you stopped', 'No streak badges, no vocab homework alerts'],
          shot: '/landing/shot-library.webp',
          shotAlt:
            'The Gloaming Reader Library: a Continue Reading progress card at the top and a shelf organized by status and tags below.',
        },
      ],
    },
    selfHost: {
      title: 'You can also run it on your own server.',
      lead: 'Gloaming Reader is open source under AGPL-3.0-or-later, and self-hosting is free. One Next.js app plus an optional jobs worker, paired with PostgreSQL, Redis, and S3-compatible object storage that you choose. Books and data stay in storage you control, and self-hosted instances have no subscription, billing, or quota mechanisms.',
      points: [
        {
          title: 'AGPL-3.0-or-later',
          body: 'You can self-host, modify, and redistribute it, including for commercial use. If you modify it and make it available to others over a network, you must offer those users the corresponding source.',
        },
        {
          title: 'Deployment shape',
          body: 'One Next.js app (UI and /api/*) plus an optional BullMQ worker in the same package; the data layer uses external PostgreSQL, Redis, and object storage.',
        },
        {
          title: 'Your own providers',
          body: 'AI and TTS features need your own model and speech providers when self-hosting; the official hosted instance already has them configured.',
        },
      ],
      faqLink: 'Quick start and deployment notes',
      githubLink: 'View source on GitHub',
    },
    pricing: {
      title: 'Start free. Upgrade when you need more room.',
      lead: 'The official hosted service comes in Free, Pro, and Max, with AI requests, speech synthesis, and shelf quotas by plan.',
      fullPricingLink: 'See full pricing and quotas',
      yearlyHint: (yearly) => `or ${yearly}/yr`,
    },
    cta: {
      titleLine1: 'Bring the EPUB you want to read,',
      titleLine2: 'and keep reading.',
      body: 'When stuck, understand beside the page—then continue. Not a class. Not a chat.',
      primary: 'Start reading',
    },
  },
};
