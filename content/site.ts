import type { Locale } from '@/lib/i18n';
import type { LegalNavKey, PrimaryNavKey } from '@/lib/routes';

export type SiteText = {
  brandName: string;
  brandWordmark: string;
  tagline: string;
  skipToContent: string;
  navLabel: string;
  nav: Record<PrimaryNavKey, string>;
  header: {
    startReading: string;
    languageSwitchLabel: string;
    switchLanguageLabel: string;
    switchLanguageShort: string;
    switchLanguageLang: string;
  };
  theme: {
    button: string;
    menu: string;
    system: string;
    light: string;
    dark: string;
  };
  footer: {
    productTitle: string;
    legalTitle: string;
    resourcesTitle: string;
    guidesTitle: string;
    legal: Record<LegalNavKey, string>;
    resources: {
      app: string;
      appPricing: string;
      github: string;
      contact: string;
    };
    licenseNote: string;
    copyright: string;
  };
};

export const SITE_TEXT: Record<Locale, SiteText> = {
  zh: {
    brandName: 'Gloaming Reader',
    brandWordmark: 'Gloaming',
    tagline: '安静的真实阅读环境',
    skipToContent: '跳到主要内容',
    navLabel: '主导航',
    nav: {
      home: '首页',
      pricing: '定价',
      faq: 'FAQ',
      changelog: '更新日志',
      about: '关于',
    },
    header: {
      startReading: '开始阅读',
      languageSwitchLabel: '切换语言',
      switchLanguageLabel: 'Switch to English',
      switchLanguageShort: 'EN',
      switchLanguageLang: 'en',
    },
    theme: {
      button: '切换外观',
      menu: '外观',
      system: '跟随系统',
      light: '浅色',
      dark: '深色',
    },
    footer: {
      productTitle: '产品',
      legalTitle: '法律条款',
      resourcesTitle: '资源',
      guidesTitle: '指南与对比',
      legal: {
        terms: '服务条款',
        privacy: '隐私政策',
        aup: 'AI 使用规范',
        refund: '退款政策',
      },
      resources: {
        app: '打开在线应用',
        appPricing: '订阅与账单',
        github: 'GitHub 源码',
        contact: '联系我们',
      },
      licenseNote: '开源许可：AGPL-3.0-or-later',
      copyright: '© 2026 Gloaming Reader',
    },
  },
  en: {
    brandName: 'Gloaming Reader',
    brandWordmark: 'Gloaming',
    tagline: 'A quiet place for real reading',
    skipToContent: 'Skip to main content',
    navLabel: 'Primary',
    nav: {
      home: 'Home',
      pricing: 'Pricing',
      faq: 'FAQ',
      changelog: 'Changelog',
      about: 'About',
    },
    header: {
      startReading: 'Start reading',
      languageSwitchLabel: 'Change language',
      switchLanguageLabel: '切换到中文',
      switchLanguageShort: '中文',
      switchLanguageLang: 'zh-CN',
    },
    theme: {
      button: 'Change appearance',
      menu: 'Appearance',
      system: 'System',
      light: 'Light',
      dark: 'Dark',
    },
    footer: {
      productTitle: 'Product',
      legalTitle: 'Legal',
      resourcesTitle: 'Resources',
      guidesTitle: 'Guides & comparisons',
      legal: {
        terms: 'Terms of Service',
        privacy: 'Privacy Policy',
        aup: 'Acceptable Use Policy',
        refund: 'Refund Policy',
      },
      resources: {
        app: 'Open the web app',
        appPricing: 'Subscription & billing',
        github: 'Source on GitHub',
        contact: 'Contact us',
      },
      licenseNote: 'License: AGPL-3.0-or-later',
      copyright: '© 2026 Gloaming Reader',
    },
  },
};
