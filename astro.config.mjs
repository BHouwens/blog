import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeEmbeds from './src/plugins/rehype-embeds.mjs';
import rehypeTickers from './src/plugins/rehype-tickers.mjs';
import rehypeTufteSidenotes from './src/plugins/rehype-tufte-sidenotes.mjs';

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
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
    rehypePlugins: [rehypeEmbeds, rehypeTickers, rehypeTufteSidenotes],
  },
});
