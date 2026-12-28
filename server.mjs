#!/usr/bin/env node
/**
 * 零依赖本地静态服务器（仅用于本地学习研究）。
 * node server.mjs         →  http://127.0.0.1:4173/  源码
 * node server.mjs --dist  →  http://127.0.0.1:4174/  仅预览静态交付目录
 * 也可用任意静态服务器（如 `npx serve .`、`python -m http.server`）。
 */
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const preview = args.includes('--dist');
const ROOT = resolve(fileURLToPath(new URL(preview ? './dist/' : './', import.meta.url)));
const PORT = Number(process.env.PORT || args.find(arg => !arg.startsWith('--')) || (preview ? 4174 : 4173));
if (preview && !existsSync(join(ROOT, 'index.html'))) {
  console.error('找不到 dist/index.html，请先运行 npm run build:preview。');
  process.exit(1);
}
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    if (pathname === '/favicon.ico') pathname = '/public/assets/favicon.svg';
    // Resolve inside ROOT only.
    let filePath = normalize(join(ROOT, pathname));
    if (filePath !== ROOT && !filePath.startsWith(ROOT + sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><meta charset="utf-8"><title>404</title><body style="background:#0b0d10;color:#e9eef2;font:16px system-ui;padding:48px"><h1>404</h1><p>${pathname} 不存在。返回 <a href="/" style="color:#67dcf0">触摸屏主页</a>。</p>`);
      return;
    }
    const stat = statSync(filePath);
    const ext = extname(filePath).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.glb' ? 'public, max-age=3600' : 'no-cache',
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
    };
    // Range support is useful for large GLB assets.
    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (m) {
        let start = m[1] === '' ? null : Number(m[1]);
        let end = m[2] === '' ? null : Number(m[2]);
        if (start === null && end !== null) {
          start = Math.max(0, stat.size - end);
          end = stat.size - 1;
        } else {
          start = start ?? 0;
          end = end ?? stat.size - 1;
        }
        if (start <= end && start < stat.size) {
          end = Math.min(end, stat.size - 1);
          res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
          createReadStream(filePath, { start, end }).pipe(res);
          return;
        }
      }
    }
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(filePath).pipe(res);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`500 ${err?.message || 'Server error'}`);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Tesla Model 3 · ${preview ? 'dist 静态部署预览' : '本地开发预览'}`);
  console.log(`→ http://${HOST}:${server.address().port}/`);
});
