import type { Locale } from '@/lib/i18n';

export type LegalKey = 'terms' | 'privacy' | 'aup' | 'refund';

export type LegalBlock = { type: 'p'; text: string } | { type: 'ul'; items: string[] };

export type LegalSection = { heading: string; blocks: LegalBlock[] };

export type LegalDoc = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  sections: LegalSection[];
};

export type LegalText = {
  updatedPrefix: string;
  docs: Record<LegalKey, LegalDoc>;
};

/*
  Inline tokens used in legal text (rendered by views/legal-view.tsx):
  **bold**  → <strong>
  [[email]] → support email link (mailto)
  [[aup]]   → localized Acceptable Use Policy link

  Source of truth: gloaming-reader/app/{terms,privacy,aup,refund}/page.tsx
  (last updated there: December 13, 2026). The Chinese text is a translation of
  the English legal pages; keep both in sync when the app's legal text changes.
*/
export const LEGAL_TEXT: Record<Locale, LegalText> = {
  zh: {
    updatedPrefix: '最后更新：',
    docs: {
      terms: {
        metaTitle: '服务条款 · Gloaming Reader',
        metaDescription: 'Gloaming Reader 托管服务条款：账号、合理使用、你的内容、AI 生成内容、订阅、可用性与责任。',
        title: '服务条款',
        updated: '2026 年 12 月 13 日',
        sections: [
          {
            heading: '托管服务',
            blocks: [
              {
                type: 'p',
                text: 'Gloaming Reader 的源代码是基于 AGPL-3.0 的自由软件。本条款仅适用于由维护者运营的托管实例。如果你自行部署 Gloaming，你的部署受许可证约束，而不受本条款约束，也不涉及任何计费。',
              },
            ],
          },
          {
            heading: '你的账号',
            blocks: [
              {
                type: 'ul',
                items: ['提供准确的账号信息，并妥善保管登录凭据。', '每人一个账号。你需对自己账号下发生的活动负责。'],
              },
            ],
          },
          {
            heading: '合理使用',
            blocks: [
              {
                type: 'p',
                text: '托管套餐包含针对 AI 请求、语音合成和书架数量的合理使用额度，具体见定价页。设置额度是为了让托管服务保持可负担——它们不是功能锁。自动化滥用、共享账号以规避额度，或试图干扰服务的行为，可能导致账号被暂停。',
              },
            ],
          },
          {
            heading: '你的内容',
            blocks: [
              {
                type: 'p',
                text: '你保留上传文件与所写笔记的全部权利。上传作品即表示授权我们仅为提供服务而存储和处理该作品。删除作品会从托管实例中移除其已存储的内容。',
              },
            ],
          },
          {
            heading: 'AI 生成内容',
            blocks: [
              {
                type: 'p',
                text: '阅读辅助、翻译和语音合成会产生 AI 生成的输出。输出可能不准确或不完整——重要内容请自行核实。这些功能只能按照我们的 [[aup]] 使用，该政策禁止以下类别的内容：',
              },
              {
                type: 'ul',
                items: [
                  '色情或 NSFW 内容。',
                  '暴力或血腥内容。',
                  '仇恨言论。',
                  '危害未成年人的内容，包括儿童性虐待材料（CSAM）。',
                  '深度伪造或冒充真实人物。',
                  '侵犯版权或商标的内容。',
                ],
              },
              {
                type: 'p',
                text: '该政策还说明了 AI 内容如何审核、如何举报违规输出（[[email]]），以及我们可能采取的处理措施：移除内容、重置额度或限制功能、暂停账号或终止账号。',
              },
            ],
          },
          {
            heading: '订阅',
            blocks: [
              {
                type: 'p',
                text: '付费套餐通过结账时列出的支付服务商计费。当前价格与额度见定价页。我们可以调整额度，并在本网站通知。退款遵循退款政策。',
              },
            ],
          },
          {
            heading: '可用性与责任',
            blocks: [
              {
                type: 'p',
                text: '托管服务按尽力而为的方式提供，可能因维护而中断。在法律允许的范围内，我们的全部责任以你在索赔前十二个月内为该服务支付的金额为上限。',
              },
            ],
          },
          {
            heading: '变更',
            blocks: [
              {
                type: 'p',
                text: '我们可能更新本条款；重大变更会在本页面公布并更新日期。变更后继续使用托管服务，即表示你接受更新后的条款。',
              },
            ],
          },
          {
            heading: '联系方式',
            blocks: [{ type: 'p', text: '如对本条款有疑问：[[email]]' }],
          },
        ],
      },
      privacy: {
        metaTitle: '隐私政策 · Gloaming Reader',
        metaDescription: 'Gloaming Reader 隐私政策：我们存储哪些数据、如何使用、第三方处理方、保留与删除、Cookie。',
        title: '隐私政策',
        updated: '2026 年 12 月 13 日',
        sections: [
          {
            heading: '我们存储什么',
            blocks: [
              {
                type: 'ul',
                items: [
                  '账号身份信息：用户名、邮箱以及登录元数据。',
                  '阅读数据：你的书库条目、阅读进度和个人标签。',
                  '你在阅读器中创建的 AI 对话与翻译，以便你随时查看历史记录。',
                  '技术日志：AI 与语音调用的请求元数据，包括错误详情。',
                ],
              },
            ],
          },
          {
            heading: '我们如何使用',
            blocks: [
              {
                type: 'p',
                text: '用于运行阅读器、保留你的历史记录、执行合理使用额度、保障服务安全以及诊断故障。我们不投放广告，也不出售个人数据。',
              },
            ],
          },
          {
            heading: '第三方处理方',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**AI 模型提供商**会接收你为获取辅助或翻译而发送的文本，以及相关上下文和指令，用于生成回复。根据各功能所选的模型，请求会发送至 OpenAI（GPT 模型）、Anthropic（Claude 模型）、Google（Gemini 模型），或使用 OpenAI 兼容 API 的提供商（如 DeepSeek、Qwen）。当前启用的模型可在应用内「阅读设置 → 阅读能力」中查看。',
                  '**Microsoft Azure Speech** 根据你选择朗读的文本合成音频。',
                  '**邮件发送**服务用于处理登录与账号相关邮件。',
                  '**支付平台**（Waffo）处理结账、订阅计费和支付信息；银行卡数据不会到达我们的服务器。',
                ],
              },
            ],
          },
          {
            heading: '保留与删除',
            blocks: [
              {
                type: 'p',
                text: '在你账号存续期间，我们会保留相关数据。删除作品会移除其已存储的内容。如需删除账号及关联数据，请联系 [[email]]。',
              },
            ],
          },
          {
            heading: 'Cookie',
            blocks: [
              {
                type: 'p',
                text: '我们使用会话 Cookie 用于登录，并在本地保存界面语言偏好。不使用任何广告追踪器。',
              },
            ],
          },
          {
            heading: '联系方式',
            blocks: [{ type: 'p', text: '隐私相关问题：[[email]]' }],
          },
        ],
      },
      aup: {
        metaTitle: 'AI 使用规范 · Gloaming Reader',
        metaDescription: 'Gloaming Reader AI 使用规范：AI 模型与服务、禁止内容、内容审核、举报、处理措施与申诉。',
        title: 'AI 使用规范：AI 生成内容',
        updated: '2026 年 12 月 13 日',
        sections: [
          {
            heading: '适用范围',
            blocks: [
              {
                type: 'p',
                text: '本政策适用于托管版 Gloaming Reader 实例上的 AI 生成内容：阅读助手回复、翻译和合成语音，以及你提交的提示词与指令。它是对服务条款的补充。自部署实例不在本政策范围内——它们受 AGPL-3.0 许可证及该部署运营者的约束。',
              },
            ],
          },
          {
            heading: 'AI 模型与服务',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**阅读辅助与翻译**由大语言模型驱动。根据各功能所选的模型，托管实例上的请求会发送至以下之一：OpenAI GPT 模型（OpenAI API）、Anthropic Claude 模型、Google Gemini 模型，或使用 OpenAI 兼容 API 的提供商（如 DeepSeek、Qwen）。',
                  '**语音合成**使用 Microsoft Azure Speech 神经网络语音。',
                  '阅读辅助与翻译当前启用的模型可在应用内「阅读设置 → 阅读能力」中查看。提供商内置的安全过滤保持启用。',
                  'AI 输出为自动生成，可能不准确或不完整，并在应用内标注为 AI 生成内容。在依赖任何重要信息之前，请自行核实。',
                ],
              },
            ],
          },
          {
            heading: '禁止的内容',
            blocks: [
              {
                type: 'p',
                text: '你不得使用提示词、指令或 AI 功能生成、索取或传播：',
              },
              {
                type: 'ul',
                items: [
                  '色情或 NSFW 内容。',
                  '暴力或血腥内容。',
                  '仇恨言论。',
                  '危害未成年人的内容，包括儿童性虐待材料（CSAM）。',
                  '深度伪造或冒充真实人物。',
                  '侵犯版权或商标的内容。',
                ],
              },
              {
                type: 'p',
                text: '同样禁止：利用 AI 功能骚扰或欺诈他人、批量生成虚假信息或垃圾信息，或提交试图绕过提供商安全措施的越狱提示词。',
              },
            ],
          },
          {
            heading: '内容审核',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**上游安全过滤**：请求由所选模型的提供商启用其安全系统进行处理。我们不会关闭这些系统，也不提供原始、未经过滤的模型访问。',
                  '**日志与额度**：AI 与语音请求会连同请求元数据被记录，按套餐设置的额度与速率限制用于遏制自动化或批量滥用。',
                  '**人工复核**：违规内容的举报由人工复核，确认违规后将按下方处理阶梯采取措施。',
                  '**内容移除**：违反本政策的 AI 对话、翻译或其他已存储内容可能会被删除。',
                ],
              },
            ],
          },
          {
            heading: '举报',
            blocks: [
              {
                type: 'p',
                text: '如果托管实例上的 AI 生成内容违反本政策——或你遇到有害、辱骂性或侵权输出——请发送邮件至 [[email]]。请说明内容是什么、出现在哪里（例如阅读助手回复或翻译）、大致发生时间，并尽可能附上截图。举报将保密处理。我们力争在五个工作日内确认收到举报，并优先处理儿童安全与可信威胁相关的举报。故意提交虚假或滥用性举报的行为本身也可能被处理。',
              },
            ],
          },
          {
            heading: '处理措施',
            blocks: [
              {
                type: 'p',
                text: '确认违规后，可能视严重程度与重复次数采取以下一项或多项措施：',
              },
              {
                type: 'ul',
                items: [
                  '警告。',
                  '移除违规内容。',
                  '重置额度或限制功能。',
                  '临时暂停账号。',
                  '永久终止账号。',
                  '在法律要求的情况下移交执法机关。',
                ],
              },
              {
                type: 'p',
                text: '零容忍内容——CSAM、可信威胁或煽动暴力——将导致立即终止账号，并在适当情况下向有关部门报告。',
              },
            ],
          },
          {
            heading: '申诉',
            blocks: [
              {
                type: 'p',
                text: '如果你认为某项处理措施有误，请在收到通知后 30 天内发送邮件至 [[email]]，说明你的账号和具体情况。我们会重新审查并以书面形式答复。',
              },
            ],
          },
          {
            heading: '变更与联系方式',
            blocks: [
              {
                type: 'p',
                text: '重大变更会在本页面公布并更新日期。问题与举报：[[email]]',
              },
            ],
          },
        ],
      },
      refund: {
        metaTitle: '退款政策 · Gloaming Reader',
        metaDescription: 'Gloaming Reader 退款政策：支付后 14 天内可退款，每账号限一次，到账时间与例外情况。',
        title: '退款政策',
        updated: '2026 年 12 月 13 日',
        sections: [
          {
            heading: '14 天期限',
            blocks: [
              {
                type: 'p',
                text: '托管订阅在支付后 14 天内可申请退款，无需说明理由。',
              },
            ],
          },
          {
            heading: '每个账号限一次',
            blocks: [
              {
                type: 'p',
                text: '每个账号仅可使用一次该退款，无论支付了多少笔订单。',
              },
            ],
          },
          {
            heading: '如何申请退款',
            blocks: [
              {
                type: 'ul',
                items: [
                  '发送邮件至 [[email]]，附上你的账号邮箱以及支付平台提供的订单号。',
                  '退款将退回原支付方式。',
                  '退款发放后，付费套餐随即终止；账号保留 Free 套餐。',
                ],
              },
            ],
          },
          {
            heading: '退款到账时间',
            blocks: [
              {
                type: 'p',
                text: '退款发放后会自动提交至支付渠道，无需额外审核。到账时间取决于原支付方式：',
              },
              {
                type: 'ul',
                items: [
                  '微信支付 / 支付宝：退款审核通过后立即到账。',
                  '银行卡 / 信用卡：通常为 3 至 10 个工作日，视发卡银行而定，最长可达 14 个工作日。',
                ],
              },
              {
                type: 'p',
                text: '如果银行卡退款在 14 个工作日后仍未到账，请发送邮件至 [[email]]，我们会与支付平台核实。',
              },
            ],
          },
          {
            heading: '例外情况',
            blocks: [
              {
                type: 'p',
                text: '超过 14 天的支付无法退款，同一账号也不能重复退款。如果发现扣款异常，请在发起拒付（chargeback）之前联系我们——我们通常能更快解决。',
              },
            ],
          },
        ],
      },
    },
  },
  en: {
    updatedPrefix: 'Last updated: ',
    docs: {
      terms: {
        metaTitle: 'Terms of Service · Gloaming Reader',
        metaDescription:
          'Gloaming Reader hosted service terms: your account, fair use, your content, AI-generated content, subscriptions, availability and liability.',
        title: 'Terms of Service',
        updated: 'December 13, 2026',
        sections: [
          {
            heading: 'The hosted service',
            blocks: [
              {
                type: 'p',
                text: 'Gloaming Reader’s source code is free software under the AGPL-3.0. These terms cover only the hosted instance operated by the maintainer. If you self-host Gloaming, your deployment is governed by the license, not by these terms, and no billing applies.',
              },
            ],
          },
          {
            heading: 'Your account',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Provide accurate account information and keep your credentials secure.',
                  'One account per person. You are responsible for activity under your account.',
                ],
              },
            ],
          },
          {
            heading: 'Fair use',
            blocks: [
              {
                type: 'p',
                text: 'Hosted plans include fair-use quotas for AI requests, speech synthesis, and shelf size, shown on the pricing page. Quotas exist to keep the hosted service affordable — they are not feature locks. Automated abuse, sharing accounts to circumvent quotas, or attempts to disrupt the service may lead to suspension.',
              },
            ],
          },
          {
            heading: 'Your content',
            blocks: [
              {
                type: 'p',
                text: 'You keep all rights to the files you upload and the notes you write. Uploading a work lets us store and process it solely to provide the service. Deleting a work removes its stored content from the hosted instance.',
              },
            ],
          },
          {
            heading: 'AI-generated content',
            blocks: [
              {
                type: 'p',
                text: 'Reading assistance, translation, and speech synthesis produce AI-generated output. Output may be inaccurate or incomplete — verify anything important. These features may only be used under our [[aup]], which prohibits the following categories of content:',
              },
              {
                type: 'ul',
                items: [
                  'Pornography or NSFW content.',
                  'Violence or gore.',
                  'Hate speech.',
                  'Child-unsafe content, including child sexual abuse material (CSAM).',
                  'Deepfakes or impersonation of real people.',
                  'Content that infringes copyrights or trademarks.',
                ],
              },
              {
                type: 'p',
                text: 'The policy also describes how AI content is moderated, how to report violating output ([[email]]), and the enforcement actions we may take: content removal, quota reset or feature restriction, suspension, or termination.',
              },
            ],
          },
          {
            heading: 'Subscriptions',
            blocks: [
              {
                type: 'p',
                text: 'Paid plans are billed through the payment provider listed at checkout. Current prices and quotas are shown on the pricing page. We may adjust quotas with notice on this site. Refunds follow the refund policy.',
              },
            ],
          },
          {
            heading: 'Availability and liability',
            blocks: [
              {
                type: 'p',
                text: 'The hosted service is provided on a best-effort basis and may be interrupted for maintenance. To the extent permitted by law, our total liability is limited to the amount you paid for the service in the twelve months before the claim.',
              },
            ],
          },
          {
            heading: 'Changes',
            blocks: [
              {
                type: 'p',
                text: 'We may update these terms; material changes appear on this page with a new date. Continuing to use the hosted service after a change means you accept the updated terms.',
              },
            ],
          },
          {
            heading: 'Contact',
            blocks: [{ type: 'p', text: 'Questions about these terms: [[email]]' }],
          },
        ],
      },
      privacy: {
        metaTitle: 'Privacy Policy · Gloaming Reader',
        metaDescription:
          'Gloaming Reader privacy policy: what we store, how we use it, third-party processors, retention and deletion, cookies.',
        title: 'Privacy Policy',
        updated: 'December 13, 2026',
        sections: [
          {
            heading: 'What we store',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Account identity: username, email, and sign-in metadata.',
                  'Reading data: your library entries, reading progress, and personal tags.',
                  'AI conversations and translations you create in the reader, so history stays available to you.',
                  'Technical logs: request metadata for AI and speech calls, including error details.',
                ],
              },
            ],
          },
          {
            heading: 'How we use it',
            blocks: [
              {
                type: 'p',
                text: 'To run the reader, keep your history available, enforce fair-use quotas, secure the service, and diagnose failures. We do not run advertising and we do not sell personal data.',
              },
            ],
          },
          {
            heading: 'Third-party processors',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**AI model providers** receive the text you send for assistance or translation, together with surrounding context and instructions, to generate the response. Depending on the model selected for each feature, requests go to OpenAI (GPT models), Anthropic (Claude models), Google (Gemini models), or a provider using an OpenAI-compatible API such as DeepSeek or Qwen. The active models are shown in the app under Reading settings → Reading capabilities.',
                  '**Microsoft Azure Speech** synthesizes audio from the text you choose to listen to.',
                  '**Email delivery** handles sign-in and account messages.',
                  '**Payment platform** (Waffo) processes checkout, subscription billing, and payment details; card data never reaches our servers.',
                ],
              },
            ],
          },
          {
            heading: 'Retention and deletion',
            blocks: [
              {
                type: 'p',
                text: 'Data is kept while your account exists. Deleting a work removes its stored content. To delete your account and associated data, contact [[email]].',
              },
            ],
          },
          {
            heading: 'Cookies',
            blocks: [
              {
                type: 'p',
                text: 'We use a session cookie for sign-in and a local preference for the interface language. No advertising trackers are used.',
              },
            ],
          },
          {
            heading: 'Contact',
            blocks: [{ type: 'p', text: 'Privacy questions: [[email]]' }],
          },
        ],
      },
      aup: {
        metaTitle: 'Acceptable Use Policy · Gloaming Reader',
        metaDescription:
          'Gloaming Reader Acceptable Use Policy for AI-generated content: AI models and services, prohibited content, moderation, reporting, enforcement, and appeals.',
        title: 'Acceptable Use Policy — AI-Generated Content',
        updated: 'December 13, 2026',
        sections: [
          {
            heading: 'Scope',
            blocks: [
              {
                type: 'p',
                text: 'This policy governs AI-generated content on the hosted Gloaming Reader instance: reading-assistant replies, translations, and synthesized speech, together with the prompts and instructions you submit. It supplements the Terms of Service. Self-hosted deployments are outside its scope — they are governed by the AGPL-3.0 license and by the operator of that deployment.',
              },
            ],
          },
          {
            heading: 'AI models and services',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**Reading assistance and translation** run on large language models. Depending on the model selected for each feature, requests on the hosted instance go to one of: OpenAI GPT models (OpenAI API), Anthropic Claude models, Google Gemini models, or a provider using an OpenAI-compatible API such as DeepSeek or Qwen.',
                  '**Speech synthesis** uses Microsoft Azure Speech neural voices.',
                  'The active model for reading assistance and for translation is shown in the app under Reading settings → Reading capabilities. The providers’ built-in safety filtering stays enabled.',
                  'AI output is generated automatically, may be inaccurate or incomplete, and is presented in the app as AI-generated content. Verify anything important before relying on it.',
                ],
              },
            ],
          },
          {
            heading: 'Prohibited content',
            blocks: [
              {
                type: 'p',
                text: 'You may not use prompts, instructions, or the AI features to generate, request, or spread:',
              },
              {
                type: 'ul',
                items: [
                  'Pornography or NSFW content.',
                  'Violence or gore.',
                  'Hate speech.',
                  'Child-unsafe content, including child sexual abuse material (CSAM).',
                  'Deepfakes or impersonation of real people.',
                  'Content that infringes copyrights or trademarks.',
                ],
              },
              {
                type: 'p',
                text: 'Also prohibited: using the AI features to harass or defraud others, to mass-generate misinformation or spam, or to submit jailbreak prompts that try to bypass provider safety measures.',
              },
            ],
          },
          {
            heading: 'Content moderation',
            blocks: [
              {
                type: 'ul',
                items: [
                  '**Upstream safety filtering:** requests are processed by the provider of the selected model with its safety systems enabled. We do not disable them, and we do not offer raw, unfiltered model access.',
                  '**Logging and quotas:** AI and speech requests are logged with request metadata, and per-plan quotas and rate limits restrict automated or bulk abuse.',
                  '**Human review:** reports of violating content are reviewed manually, and confirmed violations are actioned under the enforcement ladder below.',
                  '**Content removal:** AI conversations, translations, or other stored content that violates this policy may be deleted.',
                ],
              },
            ],
          },
          {
            heading: 'Reporting',
            blocks: [
              {
                type: 'p',
                text: 'If AI-generated content on the hosted instance violates this policy — or you encounter output that is harmful, abusive, or infringing — email [[email]]. Include what the content was, where it appeared (for example a reading-assistant reply or a translation), approximately when it happened, and a screenshot if possible. Reports are handled confidentially. We aim to acknowledge reports within five business days, prioritizing child-safety and credible-threat reports. Deliberately false or abusive reports may themselves be actioned.',
              },
            ],
          },
          {
            heading: 'Enforcement',
            blocks: [
              {
                type: 'p',
                text: 'Confirmed violations may lead to one or more of the following, proportionate to severity and repetition:',
              },
              {
                type: 'ul',
                items: [
                  'Warning.',
                  'Removal of the violating content.',
                  'Quota reset or feature restriction.',
                  'Temporary account suspension.',
                  'Permanent account termination.',
                  'Referral to law enforcement where required by law.',
                ],
              },
              {
                type: 'p',
                text: 'Zero-tolerance content — CSAM, credible threats, or incitement to violence — leads to immediate termination and, where appropriate, a report to the authorities.',
              },
            ],
          },
          {
            heading: 'Appeals',
            blocks: [
              {
                type: 'p',
                text: 'If you believe an enforcement action was mistaken, email [[email]] within 30 days of the notice with your account and the context. The decision is re-examined and answered in writing.',
              },
            ],
          },
          {
            heading: 'Changes and contact',
            blocks: [
              {
                type: 'p',
                text: 'Material changes appear on this page with a new date. Questions and reports: [[email]]',
              },
            ],
          },
        ],
      },
      refund: {
        metaTitle: 'Refund Policy · Gloaming Reader',
        metaDescription:
          'Gloaming Reader refund policy: refunds within 14 days of payment, once per account, how to request, arrival times, and exceptions.',
        title: 'Refund Policy',
        updated: 'December 13, 2026',
        sections: [
          {
            heading: '14-day window',
            blocks: [
              {
                type: 'p',
                text: 'A hosted subscription can be refunded within 14 days of the payment, no questions asked.',
              },
            ],
          },
          {
            heading: 'Once per account',
            blocks: [
              {
                type: 'p',
                text: 'Each account can use this refund once, regardless of how many payments were made.',
              },
            ],
          },
          {
            heading: 'How to request a refund',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Email [[email]] with your account email and the order reference from the payment platform.',
                  'The refund returns through the original payment method.',
                  'The paid plan ends when the refund is issued; the account keeps the Free plan.',
                ],
              },
            ],
          },
          {
            heading: 'When the refund arrives',
            blocks: [
              {
                type: 'p',
                text: 'Once issued, the refund is submitted to the payment channel automatically — no extra review is required. The time it takes depends on the original payment method:',
              },
              {
                type: 'ul',
                items: [
                  'WeChat Pay / Alipay: the funds arrive immediately after the refund is approved.',
                  'Bank card / credit card: usually 3 to 10 business days, and up to 14 business days depending on the issuing bank.',
                ],
              },
              {
                type: 'p',
                text: 'If a bank card refund has not arrived after 14 business days, email [[email]] and we will check it with the payment platform.',
              },
            ],
          },
          {
            heading: 'Exceptions',
            blocks: [
              {
                type: 'p',
                text: 'We cannot refund payments older than 14 days or a second refund on the same account. If something looks wrong with a charge, contact us before starting a chargeback — we can usually resolve it faster.',
              },
            ],
          },
        ],
      },
    },
  },
};
