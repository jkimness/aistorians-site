// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';
import rehypeFigure from './src/lib/rehype-figure.mjs';
import fs from 'node:fs';

// site.config.json: koLive false = English only (Korean pages are not published, see postbuild).
const siteConfig = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));
/** @param {string} page */
const isKo = (page) => /^\/ko(\/|$)/.test(new URL(page).pathname);

// Only dated articles get lastmod. Use editorial dates even in shallow CI checkouts.
const dates = new Map();
for (const [folder, route] of [['essays/en', '/ai-storians'], ['thoughts/en', '/daily-thought'], ['essays/ko', '/ko/essays']]) {
  for (const file of fs.globSync('src/content/' + folder + '/*.md')) {
    const header = fs.readFileSync(file, 'utf8').split(/^---\s*$/m)[1] ?? '';
    const date = header.match(/^modified: (\d{4}-\d{2}-\d{2})$/m) ?? header.match(/^date: (\d{4}-\d{2}-\d{2})$/m);
    if (date) dates.set(route + '/' + file.split(/[\\/]/).pop()?.slice(0, -3), date[1]);
  }
}

export default defineConfig({
  // www is the live canonical host today (LinkedIn and Substack links point at it)
  site: 'https://www.aistorians.com',
  vite: { resolve: { alias: { "site-fonts.css": fs.realpathSync(siteConfig.koLive ? "src/styles/korean-fonts.css" : "src/styles/english-fonts.css") } } },
  // keep the exact Squarespace URLs (/ai-storians/<slug>, no trailing slash)
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({
    serialize(item) {
      const date = dates.get(new URL(item.url).pathname);
      if (date) item.lastmod = date;
      return item;
    },
    filter: (page) => !page.includes('contact-thanks') && !page.endsWith('/404') && (siteConfig.koLive || !isKo(page)) })],
  markdown: {
    processor: unified({ remarkPlugins: [remarkBreaks], rehypePlugins: [rehypeFigure] }),
  },
  image: { layout: 'constrained' },
});
