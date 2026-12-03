---
title: 个人网站脚手架
summary: 用 Astro 搭的个人主页与博客模板，零 JS 输出、自动生成 sitemap 和 RSS，部署到 Vercel 只需一次 git push。
order: 100
stack: ['Astro', 'TypeScript', 'CSS']
year: 2026
repo: https://github.com/yourname/personal-site
highlight: true
---

## 解决的问题

每次做个人站都要从零配一遍 SEO、RSS、暗色模式、404 页，重复劳动太多。这个模板把这些一次性做好，内容全放在 Markdown 里。

## 做法

- 用 Astro 的 content collections 管理文章和项目，字段有 schema 校验，写错 frontmatter 会直接构建失败
- 全局只用一个 `src/config.ts` 放个人信息，换人只需改一个文件
- 主题通过 CSS 变量实现，暗色模式跟随系统，也支持手动切换并记忆
- 构建产物是纯静态 HTML，没有任何客户端框架

## 结果

首页首屏 JS 体积为 0（只有一段约 1KB 的内联脚本处理主题和滚动状态），Lighthouse 四项均在 95 以上。
