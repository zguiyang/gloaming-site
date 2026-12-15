#!/usr/bin/env node
/**
 * Minimal zero-dependency static server for the exported site in ./out.
 * Run `pnpm build` first, then `pnpm serve` (http://127.0.0.1:3100 by default).
 *
 * Environment:
 *   PORT  port to listen on (default 3100)
 *   HOST  host to bind (default 127.0.0.1)
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'out');
const port = Number(process.env.PORT || 3100);
const host = process.env.HOST || '127.0.0.1';

if (!existsSync(path.join(outDir, 'index.html'))) {
  console.error('out/index.html not found. Run `pnpm build` first.');
  process.exit(1);
}

const notFoundPage = path.join(outDir, '404.html');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function sendFile(req, res, filePath, status) {
  const stats = statSync(filePath);
  const type = MIME_TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream';

  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': stats.size,
    'Cache-Control': 'no-cache',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

function sendNotFound(req, res) {
  if (existsSync(notFoundPage)) {
    sendFile(req, res, notFoundPage, 404);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(req.url ?? '/', 'http://localhost');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const filePath = path.resolve(outDir, `.${pathname}`);
  if (filePath !== outDir && !filePath.startsWith(`${outDir}${path.sep}`)) {
    sendNotFound(req, res);
    return;
  }

  if (existsSync(filePath)) {
    const stats = statSync(filePath);

    if (stats.isDirectory()) {
      // Mirror static hosts: directory URLs end with a slash.
      if (!pathname.endsWith('/')) {
        res.writeHead(308, { Location: `${pathname}/${url.search}` });
        res.end();
        return;
      }
      const indexFile = path.join(filePath, 'index.html');
      if (existsSync(indexFile)) {
        sendFile(req, res, indexFile, 200);
        return;
      }
    } else if (stats.isFile()) {
      sendFile(req, res, filePath, 200);
      return;
    }
  }

  sendNotFound(req, res);
});

server.listen(port, host, () => {
  console.log(`Serving ./out at http://${host}:${port}/`);
});
