#!/usr/bin/env node
/**
 * Renders the 1200×630 Open Graph cards (zh + en) into public/og/.
 *
 * Mirrors the site's editorial opening spread: running head, serif headline,
 * a cropped plate of the real reader UI, and a ruled footer. Uses the local
 * @fontsource-variable package files and the brand mark, so the cards match
 * the site's typography without any network access.
 * Requires Google Chrome / Chromium; override the binary with CHROME_BIN.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'og');

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((candidate) => existsSync(candidate));
if (!chrome) {
  console.error('Chrome/Chromium not found. Set CHROME_BIN to the browser binary and re-run.');
  process.exit(1);
}

const fontUrl = (pkg) => pathToFileURL(path.join(root, 'node_modules', '@fontsource-variable', pkg, 'index.css')).href;

const FONT_LINKS = ['source-sans-3', 'source-serif-4', 'noto-sans-sc', 'noto-serif-sc']
  .map((pkg) => `<link rel="stylesheet" href="${fontUrl(pkg)}">`)
  .join('\n    ');

const logoUrl = pathToFileURL(path.join(root, 'public', 'brand', 'gloaming-mark.png')).href;
const shotUrl = pathToFileURL(path.join(root, 'public', 'landing', 'shot-reader.webp')).href;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const CARDS = {
  zh: {
    lang: 'zh-CN',
    eyebrow: 'AI 原生英语阅读环境 · 正式版',
    lines: ['真实原文值得读，', '但经常读不下去。'],
    sub: '导入自己的 EPUB，在正文旁查词、双语对照、问 AI、听朗读。',
    chips: ['仅支持 EPUB', '没有内置书库', '开源 AGPL-3.0'],
  },
  en: {
    lang: 'en',
    eyebrow: 'AI-NATIVE ENGLISH READING · OFFICIAL RELEASE',
    lines: ['Real source texts are worth reading,', 'but they’re hard to finish.'],
    sub: 'Bring your own EPUB. Look up words, read bilingual translations, ask AI in the page, and listen with TTS — without leaving the book.',
    chips: ['EPUB only', 'No built-in library', 'Open source · AGPL-3.0'],
  },
};

function renderHtml(card) {
  const chips = card.chips.map((chip) => `<span>${chip}</span>`).join('<span class="sep">·</span>');

  return `<!doctype html>
<html lang="${card.lang}">
  <head>
    <meta charset="utf-8">
    ${FONT_LINKS}
    <style>
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        width: 1200px;
        height: 630px;
        overflow: hidden;
        position: relative;
        background: #fff8f5;
        color: #1e1b19;
        font-family: 'Source Sans 3 Variable', 'Noto Sans SC Variable', sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .grain {
        position: absolute;
        inset: 0;
        opacity: 0.035;
        pointer-events: none;
        background-image: ${GRAIN};
      }
      .card {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 46px 64px 40px;
      }
      .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding-bottom: 16px;
        border-bottom: 1.5px solid color-mix(in oklab, #8d7168 32%, transparent);
      }
      .brand { display: flex; align-items: center; gap: 12px; }
      .brand img { display: block; height: 44px; width: auto; }
      .word {
        font-family: 'Source Serif 4 Variable', 'Noto Serif SC Variable', serif;
        font-size: 27px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .word span { margin-left: 6px; font-weight: 400; color: #59413a; }
      .eyebrow {
        color: #9b2f00;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.09em;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .main {
        flex: 1;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 360px;
        align-items: center;
        gap: 52px;
        padding: 26px 0 22px;
      }
      h1 {
        margin: 0;
        font-family: 'Source Serif 4 Variable', 'Noto Serif SC Variable', serif;
        font-weight: 600;
        line-height: 1.16;
        letter-spacing: -0.018em;
      }
      html[lang='zh-CN'] h1 { font-size: 64px; }
      html[lang='en'] h1 { font-size: 47px; letter-spacing: -0.022em; }
      .sub {
        margin-top: 20px;
        max-width: 660px;
        color: #59413a;
        font-family: 'Source Serif 4 Variable', 'Noto Serif SC Variable', serif;
        font-size: 22px;
        line-height: 1.6;
      }
      .plate {
        height: 396px;
        border-radius: 16px;
        overflow: hidden;
        border: 1.5px solid color-mix(in oklab, #8d7168 32%, transparent);
        background: #faf2ee;
      }
      .plate img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
      }
      .foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding-top: 14px;
        border-top: 1.5px solid color-mix(in oklab, #8d7168 32%, transparent);
      }
      .chips {
        display: flex;
        align-items: baseline;
        gap: 10px;
        color: #59413a;
        font-size: 18px;
        font-weight: 500;
      }
      .chips .sep { color: #9b2f00; }
      .domain {
        color: #9b2f00;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }
    </style>
  </head>
  <body>
    <div class="grain"></div>
    <div class="card">
      <div class="top">
        <div class="brand">
          <img src="${logoUrl}" alt="">
          <div class="word">Gloaming<span>Reader</span></div>
        </div>
        <div class="eyebrow">${card.eyebrow}</div>
      </div>
      <div class="main">
        <div class="copy">
          <h1>${card.lines.join('<br>')}</h1>
          <div class="sub">${card.sub}</div>
        </div>
        <div class="plate">
          <img src="${shotUrl}" alt="">
        </div>
      </div>
      <div class="foot">
        <div class="chips">${chips}</div>
        <div class="domain">gloamingreader.com</div>
      </div>
    </div>
  </body>
</html>
`;
}

mkdirSync(outDir, { recursive: true });
const workDir = mkdtempSync(path.join(tmpdir(), 'gloaming-og-'));

try {
  for (const [locale, card] of Object.entries(CARDS)) {
    const htmlPath = path.join(workDir, `og-${locale}.html`);
    const outPath = path.join(outDir, `og-${locale}.png`);
    writeFileSync(htmlPath, renderHtml(card), 'utf8');

    execFileSync(
      chrome,
      [
        '--headless',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        '--no-default-browser-check',
        '--allow-file-access-from-files',
        `--user-data-dir=${path.join(workDir, 'profile')}`,
        '--force-device-scale-factor=1',
        '--window-size=1200,630',
        '--virtual-time-budget=8000',
        `--screenshot=${outPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'pipe' },
    );

    if (!existsSync(outPath)) {
      throw new Error(`Chrome did not produce ${outPath}`);
    }
    console.log(`wrote public/og/og-${locale}.png (${Math.round(statSync(outPath).size / 1024)} KB)`);
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
