import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://trojan2001.github.io',
  integrations: [mdx(), sitemap()],
  // Prism marks code up with classes. Shiki would add inline styles, which the CSP blocks.
  markdown: { syntaxHighlight: 'prism' },
  // Keep every script, style and font in its own file, so the CSP can stay at 'self'.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
