import type { Locale } from '@/lib/i18n';
import type { PlanId } from '@/lib/pricing';

export type PricingFaqItem = {
  question: string;
  answer: string;
  link?: { label: string; route: 'refund' };
};

export type PricingText = {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  plansTitle: string;
  toggleLabel: string;
  monthly: string;
  yearly: string;
  perMonth: string;
  perYear: string;
  featuredBadge: string;
  plans: Record<PlanId, { name: string; description: string; cta: string }>;
  yearlyEquivalent: (equivalent: string) => string;
  yearlySaveNote: (percent: number) => string;
  monthlyAnnualHint: (yearly: string, percent: number) => string;
  quotaLabels: {
    aiPerDay: (limit: string) => string;
    ttsPerDay: (limit: string) => string;
    ttsPerMonth: (limit: string) => string;
    books: (limit: string) => string;
  };
  billingNote: string;
  appLinkLabel: string;
  includedTitle: string;
  includedItems: string[];
  faqTitle: string;
  faq: PricingFaqItem[];
  earlyBird: {
    badge: string;
    title: string;
    body: string;
    planLabel: string;
    earlyLabel: string;
    regularLabel: string;
    monthShort: string;
    yearShort: string;
  };
};

export const PRICING_TEXT: Record<Locale, PricingText> = {
  zh: {
    meta: {
      title: 'Gloaming Reader 定价与套餐：Free / Pro / Max 额度与早鸟价',
      description:
        'Gloaming Reader 官方托管套餐：读英文原版书的 AI 阅读环境。Free $0，Pro $6.9/月起，Max $14.9/月起（早鸟价）。开源 AGPL-3.0，自部署免费，不含订阅与配额机制。',
    },
    title: '定价：免费开始读，需要时再升级。',
    lead: '官方托管服务提供 Free、Pro、Max 三档，按套餐包含 AI 请求、语音合成与书架额度。Gloaming Reader 以 AGPL-3.0 开源，自部署免费，且不含订阅或配额机制。',
    plansTitle: '套餐与价格',
    toggleLabel: '计费周期',
    monthly: '按月',
    yearly: '按年',
    perMonth: '/月',
    perYear: '/年',
    featuredBadge: '最受欢迎',
    plans: {
      free: {
        name: 'Free',
        description: '读英文原版书的完整阅读器，每日有合理使用额度。',
        cta: '免费开始',
      },
      pro: {
        name: 'Pro',
        description: '更高的 AI 与语音额度，适合每天持续读原版书。',
        cta: '在应用中订阅 Pro',
      },
      max: {
        name: 'Max',
        description: '托管版最高额度，面向重度原版书阅读。',
        cta: '在应用中订阅 Max',
      },
    },
    yearlyEquivalent: (equivalent) => `折合 ${equivalent}/月`,
    yearlySaveNote: (percent) => `比按月付省约 ${percent}%`,
    monthlyAnnualHint: (yearly, percent) => `年付 ${yearly}，比按月付省约 ${percent}%`,
    quotaLabels: {
      aiPerDay: (limit) => `AI 请求 ${limit} 次/天`,
      ttsPerDay: (limit) => `语音合成 ${limit} 字符/天`,
      ttsPerMonth: (limit) => `语音合成 ${limit} 字符/月`,
      books: (limit) => `书架 ${limit} 本`,
    },
    billingNote: '额度用于保持托管服务可持续，不是功能锁；用完后阅读不受影响，仅 AI 辅助与语音合成暂停。',
    appLinkLabel: '前往应用定价页',
    includedTitle: '所有托管套餐都包含',
    includedItems: [
      '完整阅读器与私人书库',
      '上传自己的 EPUB（单本最大 50 MB）',
      '点词查询、音标、释义与书中用法',
      '双语对照、页内问 AI、TTS 逐词高亮朗读',
    ],
    faqTitle: '定价常见问题',
    faq: [
      {
        question: '订阅可以退款吗？',
        answer: '可以。官方托管订阅在支付后 14 天内可申请退款，每个账号限一次。',
        link: { label: '查看退款政策', route: 'refund' },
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
        question: '年付怎么计费？',
        answer: '一次支付全年费用。按当前早鸟价，Pro 年付 $59，比按月付 12 个月省约 29%；Max 年付 $119，省约 33%。',
      },
      {
        question: '自己部署需要付费吗？',
        answer: '不需要。Gloaming Reader 以 AGPL-3.0 开源，自行部署的实例完全不包含订阅与配额机制。',
      },
      {
        question: '可以自带 API Key 吗？',
        answer: '托管实例不支持。托管实例的 AI 使用实例统一配置的模型；自部署可以接入你自己的模型和语音服务商。',
      },
      {
        question: '价格以后会变吗？',
        answer: '当前早鸟价仅限首批订阅，常规价见页面底部的早鸟公告；已订阅的周期不受后续调价影响。',
      },
    ],
    earlyBird: {
      badge: '早鸟价',
      title: '现在是早鸟阶段，之后会恢复常规价。',
      body: '页面展示的是首批托管订阅的早鸟价。早鸟阶段结束后，Pro 与 Max 将恢复为以下常规价；已订阅的周期不受后续调价影响。',
      planLabel: '套餐',
      earlyLabel: '早鸟价',
      regularLabel: '常规价',
      monthShort: '月',
      yearShort: '年',
    },
  },
  en: {
    meta: {
      title: 'Gloaming Reader Pricing: Plans, Quotas and Early-Bird Prices',
      description:
        'Gloaming Reader hosted plans for reading real English books: Free $0, Pro from $6.9/mo, Max from $14.9/mo (early-bird). Open source AGPL-3.0 and free to self-host, with no quotas.',
    },
    title: 'Pricing: free to start, upgrade when you need more.',
    lead: 'The official hosted service comes in Free, Pro, and Max, with AI requests, speech synthesis, and shelf quotas by plan. Gloaming Reader is open source under AGPL-3.0: self-hosting is free and has no subscription or quota mechanisms.',
    plansTitle: 'Plans and pricing',
    toggleLabel: 'Billing cycle',
    monthly: 'Monthly',
    yearly: 'Yearly',
    perMonth: '/mo',
    perYear: '/yr',
    featuredBadge: 'Most popular',
    plans: {
      free: {
        name: 'Free',
        description: 'The full reader for real English books, with daily fair-use quotas.',
        cta: 'Start free',
      },
      pro: {
        name: 'Pro',
        description: 'Higher AI and speech quotas for reading English books every day.',
        cta: 'Subscribe to Pro in the app',
      },
      max: {
        name: 'Max',
        description: 'The highest hosted quotas for heavy book reading.',
        cta: 'Subscribe to Max in the app',
      },
    },
    yearlyEquivalent: (equivalent) => `${equivalent}/mo, billed yearly`,
    yearlySaveNote: (percent) => `About ${percent}% less than paying monthly`,
    monthlyAnnualHint: (yearly, percent) => `Yearly: ${yearly} — about ${percent}% less`,
    quotaLabels: {
      aiPerDay: (limit) => `${limit} AI requests / day`,
      ttsPerDay: (limit) => `${limit} speech characters / day`,
      ttsPerMonth: (limit) => `${limit} speech characters / month`,
      books: (limit) => `${limit} books on the shelf`,
    },
    billingNote:
      'Quotas keep the hosted service sustainable—they are not feature locks. When a quota runs out, reading stays available; only AI assistance and speech synthesis pause.',
    appLinkLabel: 'Open pricing in the app',
    includedTitle: 'Included in every hosted plan',
    includedItems: [
      'The full reader and your private library',
      'Upload your own EPUBs (up to 50 MB per book)',
      'Tap-to-look-up with pronunciation, definitions, and in-book usage',
      'Bilingual view, in-page AI, and TTS with word-by-word highlighting',
    ],
    faqTitle: 'Pricing FAQ',
    faq: [
      {
        question: 'Can I get a refund?',
        answer: 'Yes. A hosted subscription can be refunded within 14 days of payment, once per account.',
        link: { label: 'Read the refund policy', route: 'refund' },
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
        question: 'How does yearly billing work?',
        answer:
          'You pay for a full year upfront. At current early-bird prices, Pro yearly is $59—about 29% less than 12 monthly payments—and Max yearly is $119, about 33% less.',
      },
      {
        question: 'Do I have to pay to self-host?',
        answer:
          'No. Gloaming Reader is open source under AGPL-3.0, and self-hosted instances have no subscription or quota mechanisms at all.',
      },
      {
        question: 'Can I use my own API key?',
        answer:
          'Not on the hosted instance. Hosted AI runs on the models configured for the instance; self-hosted deployments connect their own model and speech providers.',
      },
      {
        question: 'Will prices change later?',
        answer:
          'The early-bird price is limited to the first subscribers; regular prices are shown in the early-bird notice at the bottom of this page. Future price changes do not affect active prepaid periods.',
      },
    ],
    earlyBird: {
      badge: 'Early-bird pricing',
      title: 'Early-bird pricing is active now. Regular prices return later.',
      body: 'The prices shown here are early-bird prices for the first hosted subscribers. When the early-bird period ends, Pro and Max return to the regular prices below. Active prepaid periods are not affected by later price changes.',
      planLabel: 'Plan',
      earlyLabel: 'Early bird',
      regularLabel: 'Regular',
      monthShort: 'mo',
      yearShort: 'yr',
    },
  },
};
