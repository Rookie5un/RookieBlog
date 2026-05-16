import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rookie5un.github.io',
  base: '/RookieBlog',
  integrations: [mdx(), sitemap()],
  markdown: {
    smartypants: false,
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
