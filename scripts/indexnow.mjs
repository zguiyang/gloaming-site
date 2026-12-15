#!/usr/bin/env node
/**
 * Submit URLs to IndexNow (Bing, Yandex, Naver, Seznam, Yep, Amazon).
 * Google does not participate in IndexNow — use Search Console for Google.
 *
 * Usage:
 *   node scripts/indexnow.mjs --all       submit every URL in the live sitemap
 *   CHANGED_FILES="$(git diff --name-only A B)" node scripts/indexnow.mjs --changed
 *
 * The key is discovered from public/<key>.txt (32 hex chars, file content = key).
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://gloamingreader.com';
const HOST = 'gloamingreader.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_REQUEST = 10000;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const KEY_FILE_PATTERN = /^[0-9a-f]{32}\.txt$/;

const ROUTE_SEGMENTS = {
  home: '',
  pricing: 'pricing',
  faq: 'faq',
  changelog: 'changelog',
  about: 'about',
  terms: 'terms',
  privacy: 'privacy',
  aup: 'aup',
  refund: 'refund',
};

const LEGAL_ROUTES = ['terms', 'privacy', 'aup', 'refund'];

// Files that only affect some routes. Any other changed file (shared layout,
// components, lib, public assets, config) maps to the whole site via the sitemap.
const ROUTE_SCOPED_FILES = {
  'content/home.ts': ['home'],
  'content/pricing.ts': ['pricing'],
  'content/faq.ts': ['faq'],
  'content/changelog.ts': ['changelog'],
  'content/about.ts': ['about'],
  'content/legal.ts': LEGAL_ROUTES,
  'views/home-view.tsx': ['home'],
  'views/pricing-view.tsx': ['pricing'],
  'views/faq-view.tsx': ['faq'],
  'views/changelog-view.tsx': ['changelog'],
  'views/about-view.tsx': ['about'],
  'views/legal-view.tsx': LEGAL_ROUTES,
};

function discoverKey() {
  const candidates = readdirSync(publicDir)
    .filter((name) => KEY_FILE_PATTERN.test(name))
    .sort();
  if (candidates.length !== 1) {
    throw new Error(`Expected exactly one IndexNow key file public/<32-hex>.txt, found ${candidates.length}`);
  }
  const file = candidates[0];
  const key = file.slice(0, -'.txt'.length);
  const content = readFileSync(path.join(publicDir, file), 'utf8').trim();
  if (content !== key) {
    throw new Error(`Key file public/${file} must contain exactly the key`);
  }
  return key;
}

function routeUrls(route) {
  const segment = ROUTE_SEGMENTS[route];
  return segment ? [`${SITE}/${segment}/`, `${SITE}/en/${segment}/`] : [`${SITE}/`, `${SITE}/en/`];
}

async function fetchSitemapUrls() {
  const response = await fetch(`${SITE}/sitemap.xml`, { headers: { accept: 'application/xml' } });
  if (!response.ok) {
    throw new Error(`GET ${SITE}/sitemap.xml failed: HTTP ${response.status}`);
  }
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
  if (urls.length === 0) {
    throw new Error('Live sitemap.xml contains no <loc> entries');
  }
  const foreign = urls.find((url) => !url.startsWith(`${SITE}/`));
  if (foreign) {
    throw new Error(`Sitemap contains a URL outside ${SITE}: ${foreign}`);
  }
  return urls;
}

async function collectUrls(mode) {
  if (mode === '--all') {
    return { urls: await fetchSitemapUrls(), reason: 'full sitemap' };
  }

  const changedFiles = (process.env.CHANGED_FILES ?? '')
    .split(/\r?\n/)
    .map((file) => file.trim())
    .filter(Boolean);
  if (changedFiles.length === 0) {
    throw new Error('--changed requires CHANGED_FILES (newline-separated paths) from git diff');
  }

  const routes = new Set();
  for (const file of changedFiles) {
    const scoped = ROUTE_SCOPED_FILES[file];
    if (!scoped) {
      return { urls: await fetchSitemapUrls(), reason: `shared files changed: ${changedFiles.join(', ')}` };
    }
    scoped.forEach((route) => routes.add(route));
  }
  return { urls: [...routes].flatMap(routeUrls), reason: `routes: ${[...routes].join(', ')}` };
}

async function submit(key, urlList) {
  if (process.env.DRY_RUN === '1') {
    console.log(`Dry run: skipped POST of ${urlList.length} URL(s) to ${ENDPOINT}`);
    return;
  }
  const keyLocation = `${SITE}/${key}.txt`;
  for (let i = 0; i < urlList.length; i += MAX_URLS_PER_REQUEST) {
    const batch = urlList.slice(i, i + MAX_URLS_PER_REQUEST);
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key, keyLocation, urlList: batch }),
    });
    const body = (await response.text()).trim();
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(`IndexNow rejected batch (${batch.length} URLs): HTTP ${response.status} ${body}`);
    }
    console.log(`IndexNow accepted ${batch.length} URL(s): HTTP ${response.status}${body ? ` — ${body}` : ''}`);
  }
}

const mode = process.argv[2];
if (mode !== '--all' && mode !== '--changed') {
  console.error('Usage: node scripts/indexnow.mjs --all | --changed   (--changed reads CHANGED_FILES)');
  process.exit(1);
}

try {
  const key = discoverKey();
  const { urls, reason } = await collectUrls(mode);
  console.log(`Submitting ${urls.length} URL(s) (${reason})`);
  for (const url of urls) console.log(`  ${url}`);
  await submit(key, urls);
} catch (error) {
  console.error(`IndexNow submission failed: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
