import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { transform } from 'esbuild';
import rehypeEmbeds from './src/plugins/rehype-embeds.mjs';
import rehypeTickers from './src/plugins/rehype-tickers.mjs';
import rehypeTufteSidenotes from './src/plugins/rehype-tufte-sidenotes.mjs';

function walkHtml(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

/** Minify inline JavaScript blocks at build time so single-request HTML stays tiny without losing readable source. */
function minifyInlineScripts() {
  return {
    name: 'minify-inline-scripts',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const outDir = fileURLToPath(dir);
        for (const file of walkHtml(outDir)) {
          const html = readFileSync(file, 'utf8');
          const matches = [...html.matchAll(/<script(\b[^>]*)>([\s\S]*?)<\/script>/gi)];
          let next = '';
          let cursor = 0;
          for (const m of matches) {
            const [full, attrs, body] = m;
            const start = m.index ?? 0;
            next += html.slice(cursor, start);
            const skip =
              /\bsrc\s*=/i.test(attrs) ||
              /type\s*=\s*["']?(?:speculationrules|application\/ld\+json)/i.test(attrs) ||
              !body.trim();
            if (skip) {
              next += full;
            } else {
              const res = await transform(body, { loader: 'js', minify: true, target: 'es2020' });
              next += `<script${attrs}>${res.code.trim().replace(/<\/script/gi, '<\\/script')}</script>`;
            }
            cursor = start + full.length;
          }
          next += html.slice(cursor);
          if (next !== html) writeFileSync(file, next);
        }
      },
    },
  };
}

// Automatically populated by .github/workflows/deploy.yml on GitHub Pages.
// Locally defaults to '/' so `npm run dev` serves cleanly at http://localhost:4321/.
// To test a GitHub Pages project subpath locally, run:
//   BASE_PATH=/my-blog-repo npm run build && npm run preview
const site = process.env.SITE_URL || 'https://BHouwens.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [mdx(), minifyInlineScripts()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
    rehypePlugins: [rehypeEmbeds, rehypeTickers, rehypeTufteSidenotes],
  },
});
