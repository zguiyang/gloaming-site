import type { Locale } from '@/lib/i18n';

export type ChangelogEntry = {
  tag: string;
  /* Optional commit SHA used for links when the original git tag name carries a retired phase label. */
  commit?: string;
  date: string; // ISO date (UTC), from the git tag
  title: string;
  items: string[];
};

export type ChangelogText = {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  repoLinkLabel: string;
  entries: ChangelogEntry[];
};

/*
  Entries are derived from git tags and commits in zguiyang/gloaming-reader.
  Add a new entry when a new tag is cut; do not list unreleased commits.
  Internal-only changes (refactors, admin tooling) are intentionally omitted.
*/
export const CHANGELOG_TEXT: Record<Locale, ChangelogText> = {
  zh: {
    meta: {
      title: '更新日志 · Gloaming Reader',
      description: 'Gloaming Reader 版本更新记录：按 git tag 整理的公开版本变更，从 V-0.3.7 回溯到首个公开版本。',
    },
    title: '每个版本改了什么。',
    lead: '按发布时间倒序记录公开改动，只列用户可感知的变更，不含内部重构。',
    repoLinkLabel: '浏览全部提交',
    entries: [
      {
        tag: 'V-0.3.7',
        date: '2026-12-16',
        title: '实例默认模型恢复额度计费',
        items: ['阅读辅助、翻译、标签翻译与词典释义回退到实例默认模型时，现在会正常计入每日 AI 额度。'],
      },
      {
        tag: 'V-0.3.6',
        date: '2026-12-16',
        title: '安全加固与退款即时生效',
        items: [
          '退款或拒付成功后，对应的付费订阅立即终止，不再保留付费权益。',
          '词典 AI 释义开始计入每日 AI 额度；自带 API Key 的用户改用自己的模型。',
          '用户名登录与忘记密码接口补齐了和邮箱登录一致的频率限制。',
          '修改密码后，其它设备上的会话会自动退出。',
          '新增订阅对账任务，自动修复遗漏的开通与订阅状态偏差。',
          '补齐安全响应头并收紧内容安全策略；提供商列表不再暴露掩码 Key 与内部地址。',
        ],
      },
      {
        tag: 'V-0.3.5',
        date: '2026-12-14',
        title: '上传校验接受重新打包的 EPUB',
        items: ['放宽 EPUB 上传校验，重新打包生成的 EPUB 现在可以正常通过。'],
      },
      {
        tag: 'V-0.3.4',
        date: '2026-12-13',
        title: '结账商品与退款到账说明',
        items: [
          '结账商品改为从 Waffo 商店实时解析，不再依赖固定的商品 ID 配置。',
          '管理后台按套餐展示对应的 Waffo 商品与额度。',
          '退款政策补充了按支付方式区分的到账时间说明。',
        ],
      },
      {
        tag: 'V-0.3.3',
        date: '2026-12-13',
        title: 'AI 使用规范与模型披露',
        items: [
          '新增针对 AI 生成内容的使用规范（AUP），并在隐私政策中披露 AI 与语音服务商。',
          '修正托管实例「是否支持自带 API Key」的定价 FAQ。',
        ],
      },
      {
        tag: 'V-0.3.2',
        date: '2026-12-13',
        title: '套餐按钮直达托管结账',
        items: ['定价页的付费套餐按钮改为直接进入托管结账流程。'],
      },
      {
        tag: 'V-0.3.1',
        date: '2026-12-13',
        title: '移除首页公告条',
        items: ['移除了首页顶部的公告条。'],
      },
      {
        tag: 'V-0.3.0',
        date: '2026-12-13',
        title: '托管订阅、用量页面与 AGPL 许可',
        items: [
          '托管地址迁移至 app.gloamingreader.com。',
          '接入 Waffo 托管结账、套餐变更、客户门户与 Webhook。',
          '新增用量页与额度进度条，展示 AI、语音和书架额度的重置时间。',
          '免费版每日 AI 请求额度提升到 40 次。',
          '重做定价卡片与定价 FAQ，账号菜单和账号页显示订阅状态。',
          '许可证切换为 AGPL-3.0-or-later，并更新 README 截图。',
        ],
      },
      {
        tag: 'V-0.2.3',
        date: '2026-12-01',
        title: '更平实的释义与稳定的朗读高亮',
        items: [
          '词典与阅读辅助的提示词改用平实的日常英语解释。',
          '修复 Safari 折叠选区后，划词工具栏随之消失的问题。',
          'TTS 逐词高亮改用 Speech SDK 的单词时间戳，恢复朗读高亮。',
        ],
      },
      {
        tag: 'V-0.2.2',
        date: '2026-11-29',
        title: '站点图标、上传容错与默认模型',
        items: [
          '新增可关闭的首页公告条，并用品牌标志生成站点 favicon。',
          '未配置 AI 时，错误提示会直接引导到阅读设置。',
          '上传校验通过内容嗅探，容忍缺少扩展名的 EPUB 文件。',
          '为新用户分配各提供商的默认模型。',
        ],
      },
      {
        tag: 'V-0.2.1',
        date: '2026-11-19',
        title: '阅读界面细节打磨',
        items: [
          '书名等信息改为在对话框中编辑。',
          '提升词典「问 AI」按钮的对比度。',
          '改进 AI 侧栏的历史记录与移动端界面。',
          '阅读页顶部工具栏可自动隐藏，浮层打开时保持显示。',
        ],
      },
      {
        tag: 'V-0.2.0',
        date: '2026-11-19',
        title: '书库改为仅上传自己的 EPUB',
        items: [
          '移除内置的发现与书目浏览（Discover），书库只保留你上传的 EPUB。',
          '书架改为对齐的网格布局；空书库时可就地上传。',
          '重复上传同一本 EPUB 会自动去重并给出提示。',
          '设置精简为实例级模型与语音偏好，模型按提供商分组。',
          '更新首页截图，修复词典、双语模式与顶部工具栏的若干问题。',
        ],
      },
      {
        tag: 'V-0.1.2',
        date: '2026-11-12',
        title: '翻页式路由加载',
        items: ['新增书页翻页式的路由加载效果。', '页面跳转改用 Next.js 路由，减少整页刷新。'],
      },
      {
        tag: 'V-0.1.1',
        date: '2026-11-11',
        title: '会话缓存与请求优化',
        items: ['认证会话缓存到 Redis，并减少列表页的往返请求。'],
      },
      {
        tag: 'V-0.1.0',
        commit: '2ee02e742c80734255e4169fb787cfb57c77b8a6',
        date: '2026-11-10',
        title: '围绕阅读场景重写首页',
        items: [
          '首页围绕真实阅读场景重写，并配上真实产品截图。',
          'TTS 迷你播放器从封面圆形过渡出现，并支持章节收听进度。',
          '词典 AI 释义更稳定；修复阅读器的焦点恢复、键盘操作与窄栏两端对齐排版。',
          '改进个人书库、标签管理与阅读历史交互。',
        ],
      },
      {
        tag: 'V-0.0.1',
        commit: 'a024d1ee610aedeace1ce438f07ec1de6ad212a6',
        date: '2026-09-17',
        title: '首个公开版本',
        items: ['发布首个公开版本（V-0.0.1）。', '修复 worker 入口按服务角色选择的问题。'],
      },
    ],
  },
  en: {
    meta: {
      title: 'Changelog · Gloaming Reader',
      description:
        'Gloaming Reader release notes: public changes organized by git tag, from V-0.3.7 back to the first public release.',
    },
    title: 'What changed in each release.',
    lead: 'Public changes, newest first—only user-visible changes; internal refactors are omitted.',
    repoLinkLabel: 'Browse all commits',
    entries: [
      {
        tag: 'V-0.3.7',
        date: '2026-12-16',
        title: 'Instance-default model calls now count against quota',
        items: [
          'Assist, translation, tag translation, and dictionary enrichment that fall back to the instance default model now correctly consume the daily AI quota.',
        ],
      },
      {
        tag: 'V-0.3.6',
        date: '2026-12-16',
        title: 'Security hardening and instant refund enforcement',
        items: [
          'Refunds and chargebacks now end the matching paid subscription immediately instead of keeping paid access.',
          'Dictionary AI enrichment now spends the daily AI quota; bring-your-own-key users are routed to their own model.',
          'Username sign-in and the forgot-password endpoint now get the same rate limiting as email sign-in.',
          'Changing your password now signs out sessions on your other devices.',
          'A new billing reconciliation pass automatically repairs missed activations and subscription state drift.',
          'Added security response headers and tightened the content security policy; the provider list no longer exposes masked keys or internal URLs.',
        ],
      },
      {
        tag: 'V-0.3.5',
        date: '2026-12-14',
        title: 'Upload validation accepts repacked EPUBs',
        items: ['Upload validation is more lenient: EPUBs produced by repacking tools now pass.'],
      },
      {
        tag: 'V-0.3.4',
        date: '2026-12-13',
        title: 'Live checkout products and refund timing',
        items: [
          'Checkout products now resolve live from the Waffo store instead of fixed product ID configuration.',
          'Admin shows the matching Waffo product alongside quotas for each plan.',
          'The refund policy now documents arrival times by payment method.',
        ],
      },
      {
        tag: 'V-0.3.3',
        date: '2026-12-13',
        title: 'AI Acceptable Use Policy and model disclosure',
        items: [
          'Added an Acceptable Use Policy for AI-generated content and disclosed AI and speech providers in the Privacy Policy.',
          'Corrected the pricing FAQ on bringing your own API key to the hosted instance.',
        ],
      },
      {
        tag: 'V-0.3.2',
        date: '2026-12-13',
        title: 'Plan buttons go straight to hosted checkout',
        items: ['Paid plan buttons on the pricing page now lead directly into hosted checkout.'],
      },
      {
        tag: 'V-0.3.1',
        date: '2026-12-13',
        title: 'Homepage announcement bar removed',
        items: ['Removed the announcement bar from the top of the landing page.'],
      },
      {
        tag: 'V-0.3.0',
        date: '2026-12-13',
        title: 'Hosted subscriptions, usage page, and AGPL license',
        items: [
          'Hosted URLs moved to app.gloamingreader.com.',
          'Wired Waffo hosted checkout, plan changes, the customer portal, and webhooks.',
          'Added a usage page with quota meters for AI, speech, and shelf capacity, including reset times.',
          'Raised the Free plan’s daily AI quota to 40 requests.',
          'Reworked pricing cards and the pricing FAQ; subscription status now appears in the account menu and account page.',
          'Switched the license to AGPL-3.0-or-later and refreshed README screenshots.',
        ],
      },
      {
        tag: 'V-0.2.3',
        date: '2026-12-01',
        title: 'Plainer explanations and reliable listen highlighting',
        items: [
          'Dictionary and reading-assist prompts now prefer plain everyday English.',
          'Fixed the selection toolbar disappearing after Safari collapses a selection.',
          'Restored TTS word highlighting using Speech SDK word timings.',
        ],
      },
      {
        tag: 'V-0.2.2',
        date: '2026-11-29',
        title: 'Site icon, upload tolerance, and default models',
        items: [
          'Added a dismissible announcement bar and generated a site favicon from the brand mark.',
          'When AI is not configured, the error now points directly to reading settings.',
          'Upload validation tolerates EPUB files without an extension via content sniffing.',
          'New users are assigned each provider’s default model.',
        ],
      },
      {
        tag: 'V-0.2.1',
        date: '2026-11-19',
        title: 'Reader interface polish',
        items: [
          'Book information is now edited in a dialog.',
          'Improved contrast of the dictionary’s “Ask AI” button.',
          'Improved AI drawer history and mobile chrome.',
          'Top chrome can auto-hide while reading and stays visible when overlays are open.',
        ],
      },
      {
        tag: 'V-0.2.0',
        date: '2026-11-19',
        title: 'Library becomes upload-only',
        items: [
          'Removed the built-in Discover catalog; the Library now holds only the EPUBs you upload.',
          'Restyled the bookshelf as an aligned grid and added in-place upload from an empty shelf.',
          'Re-uploading the same EPUB is deduplicated with clear feedback.',
          'Simplified settings to instance-level models and voice preferences, with models grouped by provider.',
          'Updated landing screenshots and fixed several dictionary, bilingual view, and top chrome issues.',
        ],
      },
      {
        tag: 'V-0.1.2',
        date: '2026-11-12',
        title: 'Page-turn route loading',
        items: [
          'Added a page-turn style route loading transition.',
          'Replaced hard navigations with the Next.js router.',
        ],
      },
      {
        tag: 'V-0.1.1',
        date: '2026-11-11',
        title: 'Session cache and request cuts',
        items: ['Cached auth sessions in Redis and cut round-trips on list pages.'],
      },
      {
        tag: 'V-0.1.0',
        commit: '2ee02e742c80734255e4169fb787cfb57c77b8a6',
        date: '2026-11-10',
        title: 'Homepage rebuilt around real reading',
        items: [
          'Rebuilt the homepage around the reading story with real product screenshots.',
          'The TTS mini player now morphs from the cover circle and exposes chapter listening progress.',
          'More stable dictionary AI enrichment; fixed reader focus restoration, keyboard handling, and justified text on narrow columns.',
          'Improved the personal library, tag management, and reading history interactions.',
        ],
      },
      {
        tag: 'V-0.0.1',
        commit: 'a024d1ee610aedeace1ce438f07ec1de6ad212a6',
        date: '2026-09-17',
        title: 'First public release',
        items: ['Tagged the first public release (V-0.0.1).', 'Fixed worker entrypoint selection by service role.'],
      },
    ],
  },
};
