# Gloaming Reader 产品站（gloaming-site）

Gloaming Reader（书灯阅读）的独立对外产品站，对应域名 `https://gloamingreader.com`。
Next.js App Router + Tailwind CSS v4，纯静态导出（`output: 'export'`），无数据库、无 CMS；所有文案集中在 `content/`。

## 快速开始

```bash
pnpm install
pnpm dev        # 本地开发：http://localhost:3100
pnpm build      # 静态导出到 ./out
pnpm serve      # 用 scripts/serve-out.mjs 预览 ./out：http://127.0.0.1:3100
```

其他脚本：

```bash
pnpm lint           # ESLint（next core-web-vitals + typescript）
pnpm typecheck      # tsc --noEmit
pnpm format:check   # Prettier 检查（pnpm format 可自动格式化）
pnpm og             # 重新生成 public/og/og-zh.png、og-en.png（需要本机 Chrome，可用 CHROME_BIN 指定）
pnpm indexnow       # 向 IndexNow 提交线上 sitemap 的全部 URL（等价于 node scripts/indexnow.mjs --all）
```

## 路由

中文在根路径，英文在 `/en/`，全部带尾部斜杠（`trailingSlash: true`）。

| 页面                                                               | 中文          | English          |
| ------------------------------------------------------------------ | ------------- | ---------------- |
| 首页                                                               | `/`           | `/en/`           |
| 定价                                                               | `/pricing/`   | `/en/pricing/`   |
| FAQ（快速上手 / 使用指南 / 使用限制 / 自部署与配置 / 计费 / 通用） | `/faq/`       | `/en/faq/`       |
| 更新日志                                                           | `/changelog/` | `/en/changelog/` |
| 关于                                                               | `/about/`     | `/en/about/`     |
| 服务条款                                                           | `/terms/`     | `/en/terms/`     |
| 隐私政策                                                           | `/privacy/`   | `/en/privacy/`   |
| AI 使用规范                                                        | `/aup/`       | `/en/aup/`       |
| 退款政策                                                           | `/refund/`    | `/en/refund/`    |

另有 `out/sitemap.xml`、`out/robots.txt`、`out/404.html`（由 `app/sitemap.ts`、`app/robots.ts`、`app/global-not-found.tsx` 生成）。

## 目录结构

```
.github/workflows/
  indexnow.yml          push 到 main 后等部署上线，再向 IndexNow 提交受影响 URL
app/
  (zh)/                 中文根布局与页面（/、/pricing/ …）
  (en)/                 英文根布局与页面（/en/、/en/pricing/ …）
  global-not-found.tsx  双语 404（静态导出为 404.html）
  globals.css           设计 token 与工具类（SSOT: gloaming-reader/DESIGN.md）
  sitemap.ts, robots.ts SEO 元数据路由
  icon.png, apple-icon.png
components/             布局与交互组件（顶栏、导航、主题菜单、语言切换、定价套餐切换、JSON-LD 等）
content/                全部文案（zh / en 成对出现）
  site.ts               品牌、导航、页脚、主题与语言切换标签
  home.ts               首页
  pricing.ts            定价页 + 套餐文案
  faq.ts                FAQ 分组与条目、快速开始命令
  changelog.ts          更新日志（按 tag 倒序）
  about.ts              关于页
  legal.ts              法律条款（Terms / Privacy / AUP / Refund）
lib/
  site-config.ts        站点/应用/GitHub/邮箱等外链与名称常量
  i18n.ts               语言定义与 pick 工具
  routes.ts             路由 key 与路径生成
  seo.ts                metadata（canonical、hreflang、Open Graph、Twitter、构建提交标记）
  structured-data.ts    JSON-LD 节点（Organization、WebSite、SoftwareApplication、BreadcrumbList）
  pricing.ts            价格、额度、年付折算与省幅计算
views/                  各页面视图（服务端组件）
public/
  brand/ landing/       复制自 gloaming-reader 的 logo 与产品截图（landing 含 -960 / -1440 响应式尺寸）
  og/                   OG 分享图（由 pnpm og 生成）
  <32位密钥>.txt          IndexNow 密钥文件（文件名即密钥，内容为密钥本身）
scripts/
  serve-out.mjs         零依赖静态预览服务器
  generate-og.mjs       OG 图生成（无头 Chrome 截 1200×630 HTML 卡片）
  indexnow.mjs          IndexNow 提交脚本（--all 整站 sitemap；--changed 按 CHANGED_FILES 映射）
.nvmrc                  Node 24（Vercel 构建使用）
vercel.json             响应头（静态资源长缓存、nosniff、Referrer-Policy），不覆盖构建配置
```

## 部署

托管平台为 **Vercel**，连接 GitHub 仓库 `zguiyang/gloaming-site` 自动部署：推送到 `main` 即构建上线。`pnpm build` 是纯静态导出（`out/`），运行时不需要 Node。

- Vercel 项目设置：Framework Preset 选 Next.js（自动识别），Install Command `pnpm install`，Build Command `pnpm build`，Output Directory `out`（静态导出会自动带出）；Node 版本由 `.nvmrc`（24）指定。`vercel.json` 只声明响应头。
- 域名：`gloamingreader.com` 绑定为生产域名，`www.gloamingreader.com` 跳转到主域名；DNS 在 Cloudflare。DNS 切换后确认线上 `/robots.txt` 是站内生成版本（含 `Allow: /` 与 `Sitemap:`），而不是 Cloudflare 托管的 robots 内容。
- 其他平台（如 Cloudflare Pages）同样可用：Framework preset 选 Next.js (Static HTML Export)，构建命令 `pnpm build`，输出目录 `out`，`NODE_VERSION=24`。
- `404.html` 为双语 404 页面，以 404 状态返回即可。
- 所有外链（应用、GitHub、邮箱）集中在 `lib/site-config.ts`；CTA 指向 `https://app.gloamingreader.com/library`，套餐按钮指向 `https://app.gloamingreader.com/pricing`。

## SEO 与收录

- **Metadata**：每页的 title、description、canonical、hreflang（`zh-CN` / `en` / `x-default`）、Open Graph 与 Twitter 由 `lib/seo.ts` 的 `buildPageMetadata` 生成；页面同时带 `<meta name="x-build-commit">`（构建提交 SHA，供 IndexNow 工作流判断本次部署是否已上线）。
- **结构化数据**：`lib/structured-data.ts` 定义节点，`components/json-ld.tsx` 统一注入。首页输出 Organization + WebSite + SoftwareApplication（`@graph`），FAQ 页输出 FAQPage（含代码块答案）与 BreadcrumbList，其余内页输出 BreadcrumbList。
- **Sitemap / Robots**：`app/sitemap.ts` 输出 18 个 URL（9 个路由 × 中英文），每个 URL 带 `xhtml:link` hreflang（zh-CN / en / x-default）。内容有实质更新时同步更新 `LAST_MODIFIED`；`app/robots.ts` 允许全站并指向 sitemap。
- **IndexNow**（Bing、Yandex、Naver、Seznam、Yep、Amazon 等；**Google 不参与**，Google 侧在 Search Console 提交 sitemap）：
  - 密钥文件：`public/b7d661c5677bd3b4674a464b8fe31786.txt`，内容即密钥。更换密钥时同时改文件名与内容；脚本会自动发现 `public/` 下唯一的 32 位十六进制 `.txt`。
  - 自动提交：`.github/workflows/indexnow.yml` 在推送到 `main` 且改动涉及 `app/`、`views/`、`components/`、`content/`、`lib/`、`public/`、`next.config.ts` 或依赖时触发。它先轮询 `https://gloamingreader.com/` 的 `x-build-commit` 直到本次提交上线（最多约 10 分钟），再用 `scripts/indexnow.mjs --changed` 只提交受影响路由的中英文 URL；共享文件变动则提交 sitemap 全部 URL。若部署迟迟未上线，工作流给出 warning 并跳过提交，不影响 Vercel 部署。
  - 手动提交：Actions → IndexNow → Run workflow，或本地 `pnpm indexnow`（`scripts/indexnow.mjs --all`，提交 sitemap 全部 URL）。首次上线后运行一次即可。
  - 本地演练：`DRY_RUN=1 CHANGED_FILES='content/pricing.ts' node scripts/indexnow.mjs --changed` 只打印不发请求。
- **响应式截图**：`public/landing/` 每张截图都有 `-960.webp`、`-1440.webp` 与原始 3634px 三个尺寸，首页通过 `LandingShot` 的 `srcSet` / `sizes` 选择合适大小；首屏截图由 React 自动生成带 `imageSrcSet` 的 preload。

## 内容维护约定

- **改文案**：直接编辑 `content/*.ts`，每个字段都有 `zh` / `en` 两份；页面与 metadata 都从同一处读取。
- **改价格**：`lib/pricing.ts` 的 `PLAN_PRICES`（含早鸟价与常规价）与 `PLAN_QUOTAS`；定价页底部的早鸟公告、首页定价预览、FAQ 中的年付折算（Pro 省约 29%、Max 省约 33%）都按数据计算或从 `content/` 读取，改价时请同步检查 `content/pricing.ts`、`content/home.ts`、`content/faq.ts` 里的文字描述。
- **早鸟价**：当前展示早鸟价（Pro $6.9/月、$59/年；Max $14.9/月、$119/年），并注明将恢复常规价（Pro $8.9/月、$69/年；Max $17.9/月、$149/年）。恢复常规价时需同时更新价格表、文案与早鸟公告（结束日期尚未确定，确定后建议在 `earlyBird` 文案中补充）。
- **更新日志**：只记录 gloaming-reader 仓库中可核验的 tag 与提交；新增版本时在 `content/changelog.ts` 顶部追加条目，并更新 `app/sitemap.ts` 的 `LAST_MODIFIED`。
- **法律条款**：`content/legal.ts` 英文版逐字对应 gloaming-reader 的法律页，中文版为对应译文；两处日期保持同步（当前为 2026-12-13）。修改条款时请先改 gloaming-reader 源文件，再同步到这里的中英文两份。
- **替换截图**：把新截图放到 `public/landing/`（保持 `shot-*.webp` 命名），并用 cwebp 生成 `-960.webp`、`-1440.webp` 两个尺寸（`cwebp -q 78 -m 6 -sharp_yuv -resize 960 0 shot-x.webp -o shot-x-960.webp`，1440 同理）；再更新 `lib/site-config.ts` 的 `SHOT_ASSET_VERSION` 以刷新缓存。
- **新增或删除路由**：同步更新 `scripts/indexnow.mjs` 的 `ROUTE_SEGMENTS` 与 `ROUTE_SCOPED_FILES`（未识别的改动文件会回退为提交 sitemap 全部 URL）。
- **OG 图**：修改首页标题或品牌视觉后运行 `pnpm og` 重新生成 `public/og/og-zh.png`、`public/og/og-en.png`（1200×630）。
- **不对外展示的内容**：站点不提供内置书库；上传仅支持 EPUB（单本 ≤ 50 MB）；只售卖 Free / Pro / Max 三档，不提及内部 `unlimited` 套餐。
