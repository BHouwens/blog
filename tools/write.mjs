#!/usr/bin/env node
// Local writing studio for the blog. Zero dependencies.
// Run: npm run write   →  http://127.0.0.1:4323
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const POSTS = path.resolve(here, '../src/content/posts');
const PAGES = path.resolve(here, '../src/content/pages');
const IMAGES = path.resolve(here, '../public/images');
const IMG_TYPES = { png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', gif:'image/gif', webp:'image/webp', svg:'image/svg+xml', avif:'image/avif' };
const PORT = Number(process.env.PORT || 4323);
const HOST = '127.0.0.1';

const KNOWN = ['title','subtitle','description','topic','pubDate','tags','draft'];

function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { fm: {}, order: [], body: src };
  const fm = {}, order = [];
  for (const line of m[1].split(/\r?\n/)) {
    const k = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!k) continue;
    fm[k[1]] = k[2]; order.push(k[1]);
  }
  return { fm, order, body: m[2] };
}
const unq = (v) => {
  if (v == null) return '';
  v = v.trim();
  if (/^".*"$/.test(v)) { try { return JSON.parse(v); } catch {} }
  if (/^'.*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
  return v;
};
function toMeta(fm) {
  let tags = [];
  try { tags = JSON.parse(fm.tags || '[]'); } catch { tags = unq(fm.tags).split(',').map(s=>s.trim()).filter(Boolean); }
  return {
    title: unq(fm.title), subtitle: unq(fm.subtitle), description: unq(fm.description),
    topic: unq(fm.topic) || 'finance',
    pubDate: unq(fm.pubDate) || new Date().toISOString().slice(0,10),
    tags, draft: unq(fm.draft) === 'true',
  };
}
function serialize(meta, body, rawFm = {}, order = [], isPage = false) {
  const vals = isPage ? {
    title: JSON.stringify(meta.title || 'Untitled'),
    ...(meta.subtitle ? { subtitle: JSON.stringify(meta.subtitle) } : {}),
  } : {
    title: JSON.stringify(meta.title || 'Untitled'),
    ...(meta.subtitle ? { subtitle: JSON.stringify(meta.subtitle) } : {}),
    pubDate: meta.pubDate,
    ...(meta.description ? { description: JSON.stringify(meta.description) } : {}),
    topic: JSON.stringify(meta.topic),
    tags: JSON.stringify(meta.tags || []).replace(/","/g, '", "'),
    draft: String(!!meta.draft),
  };
  const keys = [...new Set([...order, ...Object.keys(vals)])]
    .filter(k => !KNOWN.includes(k) || k in vals);
  const lines = keys.map(k => `${k}: ${k in vals ? vals[k] : rawFm[k]}`);
  return `---\n${lines.join('\n')}\n---\n\n${body.replace(/^\s*\n/, '')}`;
}
const safe = (f) => typeof f === 'string' && /^(pages\/)?[\w.-]+\.mdx?$/.test(f) && !f.includes('..');
const isPageFile = (f) => f.startsWith('pages/');
const fullPath = (f) => isPageFile(f) ? path.join(PAGES, f.slice(6)) : path.join(POSTS, f);
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g,'').trim().replace(/[\s_]+/g,'-').replace(/-+/g,'-').slice(0,70) || 'untitled';

async function list() {
  const out = [];
  for (const [dir, prefix] of [[POSTS, ''], [PAGES, 'pages/']]) {
    const names = (await fs.readdir(dir).catch(() => [])).filter((n) => safe(prefix + n));
    for (const n of names) {
      const src = await fs.readFile(path.join(dir, n), 'utf8');
      const { fm, body } = parseFrontmatter(src);
      const stat = await fs.stat(path.join(dir, n));
      out.push({ file: prefix + n, page: !!prefix, ...toMeta(fm), words: (body.match(/\S+/g) || []).length, mtime: stat.mtimeMs });
    }
  }
  return out.sort((a, b) => b.mtime - a.mtime);
}

const readJson = (req) => new Promise((res, rej) => {
  let d = ''; req.on('data', c => { d += c; if (d.length > 5e6) req.destroy(); });
  req.on('end', () => { try { res(JSON.parse(d || '{}')); } catch (e) { rej(e); } });
});
const readRaw = (req, max = 15e6) => new Promise((res, rej) => {
  const chunks = []; let n = 0;
  req.on('data', c => { n += c.length; if (n > max) { rej(new Error('image too large (15 MB max)')); req.destroy(); } else chunks.push(c); });
  req.on('end', () => res(Buffer.concat(chunks)));
  req.on('error', rej);
});
const send = (res, code, data, type = 'application/json') => {
  res.writeHead(code, { 'content-type': type + '; charset=utf-8', 'cache-control': 'no-store' });
  res.end(type === 'application/json' ? JSON.stringify(data) : data);
};

http.createServer(async (req, res) => {
  try {
    // Guard against DNS-rebinding / cross-site requests: only our own origin.
    const host = req.headers.host || '';
    if (!/^(127\.0\.0\.1|localhost):\d+$/.test(host)) return send(res, 403, { error: 'forbidden' });
    const origin = req.headers.origin;
    if (origin && !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)) return send(res, 403, { error: 'forbidden' });

    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/' ) return send(res, 200, await fs.readFile(path.join(here, 'editor.html'), 'utf8'), 'text/html');
    if (url.pathname === '/api/posts' && req.method === 'GET') return send(res, 200, await list());
    if (url.pathname === '/api/post' && req.method === 'GET') {
      const f = url.searchParams.get('file'); if (!safe(f)) return send(res, 400, { error: 'bad file' });
      const { fm, body } = parseFrontmatter(await fs.readFile(fullPath(f), 'utf8'));
      return send(res, 200, { file: f, page: isPageFile(f), meta: toMeta(fm), body });
    }
    if (url.pathname === '/api/post' && req.method === 'POST') {
      const { file, meta, body } = await readJson(req);
      if (!safe(file)) return send(res, 400, { error: 'bad file' });
      const p = fullPath(file);
      const { fm: rawFm, order } = parseFrontmatter(await fs.readFile(p, 'utf8'));
      const tmp = p + '.tmp';
      await fs.writeFile(tmp, serialize(meta, body, rawFm, order, isPageFile(file)));
      await fs.rename(tmp, p);
      return send(res, 200, { ok: true, savedAt: Date.now() });
    }
    if (url.pathname === '/api/new' && req.method === 'POST') {
      const { title = 'Untitled', topic = 'finance' } = await readJson(req);
      let base = slugify(title), file = base + '.md', n = 2;
      while (await fs.stat(path.join(POSTS, file)).then(() => true, () => false)) file = `${base}-${n++}.md`;
      const meta = { title, subtitle: '', description: '', topic, tags: [], draft: true, pubDate: new Date().toISOString().slice(0,10) };
      await fs.writeFile(path.join(POSTS, file), serialize(meta, '\n'));
      return send(res, 200, { file });
    }
    if (url.pathname === '/api/upload' && req.method === 'POST') {
      const raw = (url.searchParams.get('name') || 'image.png').toLowerCase();
      const ext = (raw.match(/\.(\w+)$/) || [])[1];
      if (!IMG_TYPES[ext]) return send(res, 400, { error: 'unsupported image type' });
      const stem = slugify(raw.replace(/\.\w+$/, '')) || 'image';
      await fs.mkdir(IMAGES, { recursive: true });
      let name = `${stem}.${ext}`, n = 2;
      while (await fs.stat(path.join(IMAGES, name)).then(() => true, () => false)) name = `${stem}-${n++}.${ext}`;
      await fs.writeFile(path.join(IMAGES, name), await readRaw(req));
      return send(res, 200, { path: `/images/${name}` });
    }
    if (url.pathname.startsWith('/images/') && req.method === 'GET') {
      const name = decodeURIComponent(url.pathname.slice(8));
      if (!/^[\w.-]+$/.test(name) || name.includes('..') || !IMG_TYPES[name.split('.').pop().toLowerCase()]) return send(res, 400, { error: 'bad file' });
      const buf = await fs.readFile(path.join(IMAGES, name)).catch(() => null);
      if (!buf) return send(res, 404, { error: 'not found' });
      res.writeHead(200, { 'content-type': IMG_TYPES[name.split('.').pop().toLowerCase()] });
      return res.end(buf);
    }
    send(res, 404, { error: 'not found' });
  } catch (e) { send(res, 500, { error: String(e.message || e) }); }
}).listen(PORT, HOST, () => console.log(`\n  ✎ Writing studio → http://${HOST}:${PORT}\n    editing ${POSTS}\n`));
