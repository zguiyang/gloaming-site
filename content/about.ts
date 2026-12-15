import type { Locale } from '@/lib/i18n';

export type AboutText = {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  story: { title: string; paragraphs: string[] };
  boundaries: {
    title: string;
    lead: string;
    items: { title: string; body: string }[];
  };
  status: { title: string; items: string[] };
  license: { title: string; paragraphs: string[]; githubLink: string; licenseLink: string };
  contact: { title: string; body: string; githubLabel: string; emailLabel: string };
  cta: { title: string; primary: string; secondary: string };
};

export const ABOUT_TEXT: Record<Locale, AboutText> = {
  zh: {
    meta: {
      title: '关于 · Gloaming Reader',
      description:
        'Gloaming Reader（书灯阅读）是面向中文英语学习者的 AI 原生英语阅读环境。了解我们的做法、边界与 AGPL-3.0 开源许可。',
    },
    title: '一个安静的阅读环境。',
    lead: 'Gloaming Reader（书灯阅读）是一个面向中文英语学习者的 AI 原生英语阅读环境。活动仍然是读书；只有卡住时，帮助才在正文旁出现。',
    story: {
      title: '为什么做 Gloaming',
      paragraphs: [
        'Gloaming 意为暮色、薄暮时分。读真实英文时，卡住的地方往往很像：一个生词、一句长句，或者每个词都认识、连起来却不懂的段落。多数工具会让你离开页面、把文字复制到别处，或者把阅读变成背词和刷题。',
        'Gloaming Reader 想把书留在你眼前：导入你自己的 EPUB，在安静的阅读器里读真实英文；遇到理解断裂的地方，查词、双语对照、页内问 AI 和 TTS 朗读就在正文旁，不需要时收起，回到原文。',
        'Gloaming Reader 已发布正式版并正式上线，官方托管订阅也已开放；界面、能力边界和接口仍会持续迭代。我们把已经做到的事和明确不做的事都写在这里，方便你判断它是否适合你。',
      ],
    },
    boundaries: {
      title: '我们故意不做的事',
      lead: '保护读者的注意力，比塞进更多功能更重要。',
      items: [
        { title: '不做课程树和练习作业', body: '你不必通关升级；真实原文本身就是材料。' },
        { title: '不做打卡和羞耻 streak', body: '读书出于志趣，而不是数字绑架。' },
        { title: '不以背单词为主业', body: '主业是把原文读下去，不是收集词表。' },
        { title: '聊天不是首页', body: '首页是书架与正文；帮助只在需要时出现。' },
        { title: '不做公共书目发现', body: '不提供内置书库或目录浏览；想读的内容由你自行上传。' },
      ],
    },
    status: {
      title: '现状与限制',
      items: [
        '正式版已发布并上线，官方托管订阅已开放；功能、界面与接口会持续迭代。',
        '仅支持 EPUB，单本不超过 50 MB；没有内置书库，想读的书需要自己上传。',
        'AI 与 TTS 依赖模型和语音服务商：自部署需要自行配置；官方托管实例已统一配置，并通过套餐额度保持可持续。',
        '官方托管提供 Free、Pro、Max 三档；自部署免费，不含订阅、计费或配额机制。',
      ],
    },
    license: {
      title: '开源许可',
      paragraphs: [
        'Gloaming Reader 以 AGPL-3.0-or-later 许可开源，著作权归 zguiyang 所有（2025–2026）。',
        '你可以自托管、修改和再分发，包括商业使用。如果你修改后通过网络向他人提供服务，AGPL 要求你向这些用户提供相应的源码。',
        '官方托管实例（app.gloamingreader.com）是最省事的使用方式；自行部署免费，书和数据都在你控制的存储里。',
      ],
      githubLink: '在 GitHub 查看源码',
      licenseLink: '阅读 AGPL-3.0 许可证全文',
    },
    contact: {
      title: '联系与反馈',
      body: '问题、建议或 bug 反馈，欢迎在 GitHub 提 issue，或直接发送邮件。',
      githubLabel: '在 GitHub 提 issue',
      emailLabel: '发送邮件',
    },
    cta: {
      title: '带上你想读的 EPUB，开始读下去。',
      primary: '开始阅读',
      secondary: '查看定价与额度',
    },
  },
  en: {
    meta: {
      title: 'About · Gloaming Reader',
      description:
        'Gloaming Reader is an AI-native English reading environment for Chinese learners: your own EPUBs, a calm reader, help only when stuck. Our approach and license.',
    },
    title: 'A quiet reading environment.',
    lead: 'Gloaming Reader is an AI-native reading environment for Chinese learners of English. The activity stays reading; help appears beside the text only when you are stuck.',
    story: {
      title: 'Why Gloaming',
      paragraphs: [
        'Gloaming means twilight—the hour when you reach for a lamp. Reading authentic English tends to break at the same spots: an unknown word, a long sentence, or a paragraph you understand word by word but not as a whole. Most tools make you leave the page, copy text elsewhere, or turn reading into vocabulary drills.',
        'Gloaming Reader keeps the book in front of you: bring your own EPUB, read authentic English in a calm reader, and when meaning breaks down, lookups, bilingual view, in-page AI, and TTS sit beside the text—then fold away when you are back in the flow.',
        'Gloaming Reader has reached its official release and is now live, with hosted subscriptions available; its interface, scope, and APIs will keep evolving. What it does today—and what it deliberately does not do—is written here so you can judge whether it fits you.',
      ],
    },
    boundaries: {
      title: 'What we deliberately don’t do',
      lead: 'Protecting attention matters more than packing features.',
      items: [
        {
          title: 'No course trees or homework',
          body: 'You don’t level up through drills. Real source text is the material.',
        },
        { title: 'No shame streaks', body: 'Reading is interest, not a number holding you hostage.' },
        {
          title: 'Vocab collecting isn’t the main job',
          body: 'The job is finishing the page—not building a word deck.',
        },
        { title: 'Chat is not the home screen', body: 'Home is the shelf and the text. Help appears only when asked.' },
        {
          title: 'No public book discovery',
          body: 'No built-in catalog or browse-to-save flow—bring the titles you want to read.',
        },
      ],
    },
    status: {
      title: 'Status and limits',
      items: [
        'Official release: the product is live and hosted subscriptions are available. Features, interface, and APIs will keep evolving.',
        'EPUB only, up to 50 MB per book. There is no built-in library; upload the books you want to read.',
        'AI and TTS rely on model and speech providers: self-hosting requires your own configuration; the official hosted instance has them configured and keeps them sustainable through plan quotas.',
        'The official hosted service offers Free, Pro, and Max. Self-hosting is free, with no subscription, billing, or quota mechanisms.',
      ],
    },
    license: {
      title: 'License',
      paragraphs: [
        'Gloaming Reader is open source under AGPL-3.0-or-later. Copyright (C) 2025–2026 zguiyang.',
        'You can self-host, modify, and redistribute it, including for commercial use. If you modify it and make it available to others over a network, the AGPL requires you to offer those users the corresponding source.',
        'The official hosted instance (app.gloamingreader.com) is the easiest way to use it; self-hosting is free, and your books and data stay in storage you control.',
      ],
      githubLink: 'View source on GitHub',
      licenseLink: 'Read the AGPL-3.0 license',
    },
    contact: {
      title: 'Contact and feedback',
      body: 'Questions, suggestions, or bug reports are welcome as a GitHub issue or by email.',
      githubLabel: 'Open an issue on GitHub',
      emailLabel: 'Send an email',
    },
    cta: {
      title: 'Bring the EPUB you want to read, and keep reading.',
      primary: 'Start reading',
      secondary: 'See pricing and quotas',
    },
  },
};
