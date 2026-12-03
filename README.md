# 个人网站（Astro）

一个纯静态的个人主页 + 作品集 + 博客模板。构建产物是无 JavaScript 依赖的 HTML，
可以直接托管在 Vercel / Cloudflare Pages / GitHub Pages / 任意静态服务器上。

## 快速开始

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 输出到 dist/
npm run preview    # 本地预览构建产物
npm run check      # TypeScript 类型检查
```

> 注：本机 `npm` 的全局缓存目录只读，所以本项目把缓存指到了项目内。如果 `npm install`
> 报 `EPERM ... /.npm`，加上 `--cache ./.npm-cache` 即可。

## 上线前必须改的三处

1. **`src/config.ts`** — 你的名字、一句话介绍、邮箱、社交链接。
2. **`astro.config.mjs`** — 把 `SITE_URL` 改成你的真实域名（影响 canonical / OG / sitemap / RSS）。
3. **`public/robots.txt`** — 把 `Sitemap:` 那一行的域名换掉。

可选：`public/og.png`（分享卡片，1200×630）、`public/favicon.svg`、`public/apple-touch-icon.png`。

## 目录结构

```
src/
├── config.ts              # 站点与个人信息，改这里
├── content.config.ts      # 内容集合的 schema 定义
├── content/
│   ├── blog/*.md          # 文章，一个文件一篇
│   └── projects/*.md      # 作品，一个文件一个
├── layouts/Layout.astro   # 全站外壳：head / 页头 / 页脚 / 主题
├── components/Icon.astro  # 内联 SVG 图标
├── styles/
│   ├── global.css         # 设计令牌 + 全局样式
│   └── article.css        # Markdown 正文样式
└── pages/
    ├── index.astro        # 首页
    ├── about.astro        # 关于
    ├── contact.astro      # 联系
    ├── projects/          # 作品列表 + 详情
    ├── blog/              # 文章列表 + 详情
    ├── rss.xml.ts         # RSS 订阅
    └── 404.astro          # 404 页
```

## 加一篇新文章

在 `src/content/blog/` 下新建 Markdown 文件，文件名就是 URL：

```md
---
title: 文章标题
description: 一句话摘要，会显示在列表和搜索结果里
date: 2026-12-01
tags: ['标签一', '标签二']
---

正文……
```

字段缺失或类型不对会**直接构建失败**（schema 校验），不会静默上线一个坏页面。
写 `draft: true` 可以暂时不发布。

加作品同理，字段见 `src/content.config.ts`。

## 换主题色

改 `src/styles/global.css` 顶部的 CSS 变量。`--accent` 是主色，深浅色各有一份：

```css
:root {
  --accent: #2d5bff;      /* 浅色模式 */
}
:root[data-theme='dark'] {
  --accent: #7c96ff;      /* 深色模式 */
}
```

## 部署

### Vercel（推荐）

```bash
npx vercel
```

或在 vercel.com 上导入 Git 仓库，框架会自动识别为 Astro。`vercel.json` 已配好缓存头和安全头。

### Cloudflare Pages

构建命令 `npm run build`，输出目录 `dist`。

### GitHub Pages

启用 `.github/workflows/deploy.yml`，然后在仓库 Settings → Pages 选 "GitHub Actions"。
项目页（`用户名.github.io/仓库名`）需要在 `astro.config.mjs` 里加 `base: '/仓库名'`。

## 绑定自己的域名（阿里云域名 + Vercel 为例）

1. 阿里云域名控制台 → 云解析 DNS → 添加记录：
   - `A` `@` → Vercel 给的 IP（`76.76.21.21`），或按 Vercel 提示用 `A`/`ALIAS`
   - `CNAME` `www` → `cname.vercel-dns.com`
2. Vercel 项目 → Settings → Domains → 添加 `yourdomain.com` 和 `www.yourdomain.com`
3. 证书由 Vercel 自动签发，几分钟生效
4. 在 Vercel 里把 `www` 设为跳转到裸域（或反过来），避免重复内容

**不需要 ICP 备案**，因为服务器在境外。如果想用国内服务器，见 `docs/个人网站建设路线图.md`。

## 部署后检查

- [ ] `curl -I https://你的域名` 返回 200
- [ ] 手机 4G/5G 各打开一次
- [ ] `/rss.xml`、`/sitemap-index.xml`、`/robots.txt` 能访问
- [ ] 分享链接到微信/X，卡片图正常
- [ ] PageSpeed Insights 跑一次
