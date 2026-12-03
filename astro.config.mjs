// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署前把这里改成你的真实域名（带 https://，结尾不要斜杠）
// 这个值会用于：canonical、Open Graph、sitemap、RSS
export const SITE_URL = 'https://jiehu1996.github.io';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      // 404 页和 RSS 不需要被搜索引擎收录
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
  build: {
    // 输出纯静态 HTML，可直接丢到 Vercel / Cloudflare Pages / GitHub Pages / Nginx
    format: 'directory',
  },
});
