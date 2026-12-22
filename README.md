# Editorial Blog (Astro + Tufte Sidenotes + GitHub Pages)

A lightweight, adjustable editorial blog built with **Astro** for serialized long-form writing, automatic **Edward Tufte-style sidenotes**, and zero-config **GitHub Pages** deployment.

## Local Preview

```bash
cd blog
npm run dev
# Opens at http://localhost:4321
```

To verify a production build (including GitHub Pages project subpath):

```bash
BASE_PATH=/your-repo-name npm run build
npm run preview
```

## Writing Posts & Tufte Sidenotes

Create a Markdown file in `src/content/posts/` (e.g. `issue-02-why-smart-stories-die.md`):

```markdown
---
title: "Why Smart Stories Die"
subtitle: "Why airtight economic logic still loses money — and how untradeable anomalies become 0-bps armor."
pubDate: 2026-12-29
series: "Building a 1-Man Hedge Fund"
seriesSlug: "building-a-1-man-hedge-fund"
issue: 2
dropcap: true
draft: false
---

Standard prose with a numbered Tufte sidenote.[^1]

[^1]: Automatically floats into the right margin on desktop (`>= 1080px`) and expands inline when tapped on mobile.

You can also add an unnumbered margin aside.[^mn-aside]

[^mn-aside]: Prefix any footnote ID with `mn-` or `margin-` for an unnumbered margin note.
```

## Customizing the Editorial Style

- **Permanent defaults:** Edit CSS custom properties in `src/styles/theme.css` (palette, accent ink, serif/sans fonts, column measure, sidenote width, drop-cap toggle).
- **Live preview controls:** Use the **Aa · Paper** button in the top-right masthead to switch between *Strand Paper*, *White*, *Sepia*, and *Night* palettes, typefaces, and column measures in real time.
- **Publication title & tagline:** Edit `src/lib/site.ts`.

## Publishing to GitHub Pages (One-Time Setup)

This directory is an independent git repository (ignored by the parent `calligraphy` repo so private research stays completely isolated).

1. Create a new **public** GitHub repository (e.g. `field-notes` or `blog`) under `BHouwens`.
2. Push this directory:
   ```bash
   cd blog
   git remote add origin git@github.com:BHouwens/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` automatically detects the repo's `SITE_URL` and `BASE_PATH` and deploys to `https://BHouwens.github.io/<repo-name>/`.
   - *Switching to a custom domain later:* just add your domain in GitHub Pages Settings (or add `public/CNAME`) — the workflow's `configure-pages` output automatically adjusts `SITE_URL` and `BASE_PATH`.
