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

1. **`src/config.ts`** — 名字、邮箱、社交链接（首页图标按钮按数组顺序渲染，加一条就多一个图标）。
2. **`astro.config.mjs`** — 把 `SITE_URL` 改成你的真实域名（影响 canonical / OG / sitemap / RSS）。
3. **`public/robots.txt`** — 把 `Sitemap:` 那一行的域名换掉。

可选：`public/og.png`（分享卡片，1200×630）、`public/favicon.svg`、`public/apple-touch-icon.png`。

## 目录结构

```
src/
├── config.ts              # 站点与个人信息，改这里
├── i18n/
│   ├── ui.ts              # 界面文案（中 / 英 / 德三套）
│   └── utils.ts           # 语言判断与路径生成
├── data/
│   ├── papers.ts          # 论文列表（首页按一作/合作、已接收/预印本分组）
│   ├── news.ts            # 近况
│   └── education.ts       # 教育与经历时间线
├── content.config.ts      # 内容集合的 schema 定义
├── content/
│   ├── blog/{en,zh}/*.md  # 笔记，一个文件一篇
│   ├── projects/{en,zh}/  # 项目，一个文件一个
│   └── papers/{en,zh}/    # 论文条目
├── layouts/Layout.astro   # 全站外壳：head / 页头 / 页脚 / 主题
├── components/Icon.astro  # 内联 SVG 图标
├── styles/
│   ├── global.css         # 设计令牌 + 全局样式
│   └── article.css        # Markdown 正文样式
└── pages/
    └── [...lang]/         # 语言可选段：英文无前缀，中文 /zh
        ├── index.astro    # 首页
        ├── about.astro    # 关于（含联系方式）
        ├── research.astro # 论文列表
        ├── projects/      # 项目列表 + 详情
        ├── blog/          # 文章列表 + 详情
        ├── rss.xml.ts     # 每种语言一份 RSS
        └── 404.astro      # 404 页
```

## 多语言

- **英文是默认语言**，部署在根路径：`/`、`/about`
- **中文在 `/zh` 下**，**德语在 `/de` 下**
- 页头右上角是语言下拉菜单，切换后停留在**当前页面**（不是跳回首页）
- 每个页面都输出 `hreflang` 交替链接，便于搜索引擎理解

要改界面文案，编辑 `src/i18n/ui.ts`（两个语言的 key 必须对齐，TypeScript 会检查）。
内容文件的 `lang` 字段决定它属于哪个语言版本。

## 加一篇新文章

在 `src/content/blog/en/` 或 `src/content/blog/zh/` 下新建 Markdown 文件，文件名就是 URL：

```md
---
title: 文章标题
description: 一句话摘要，会显示在列表和搜索结果里
date: 2026-12-01
tags: ['tag-one']
lang: en          # en 或 zh，决定归属哪个语言版本
---

正文……
```

字段缺失或类型不对会**直接构建失败**（schema 校验），不会静默上线一个坏页面。
写 `draft: true` 可以暂时不发布。

加项目和论文同理，格式参考各自目录下的 `_template.md`（模板文件设了 `draft: true`，
不会出现在线上；抄一份改名再把 draft 去掉即可）。所有字段定义见 `src/content.config.ts`。

`src/content/` 下的三个集合：

| 集合 | 目录 | 用途 |
|---|---|---|
| `blog` | `blog/` | 笔记 / 博客 |
| `projects` | `projects/` | 代码项目 |
| `papers` | `papers/` | 论文、预印本 |

## 维护首页内容

首页的论文、近况、教育经历都在 `src/data/` 下，改数据即可，不需要碰页面结构。

**加一篇论文** —— 编辑 `src/data/papers.ts`：

```ts
{
  id: 'my-paper',
  title: 'Paper Title',
  authors: ['Jie Hu', 'Co-author'],   // 会自动把你加粗
  venue: 'CVPR 2027',
  venueFull: 'CVPR 2027 — Oral',
  year: 2027,
  status: 'published',   // 'published' = 已接收；'preprint' = 仅 arXiv
  isFirstAuthor: true,   // 决定进「一作」还是「合作」分组
  arxiv: 'https://arxiv.org/abs/...',
  code: 'https://github.com/...',      // 可选
  dataset: 'https://huggingface.co/datasets/...',  // 可选
}
```

首页自动分成四个区域：**一作 × 已接收**、**一作 × 预印本**、**合作 × 已接收**、**合作 × 预印本**。

**加一条近况** —— 编辑 `src/data/news.ts`，`date` 用 `YYYY-MM`，`text` 支持三种语言。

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

### GitHub Pages（当前方案）

站点已配置为部署到 `https://jiehu1996.github.io`：

1. 新建仓库 `jiehu1996.github.io`（public，不要初始化 README）
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**
3. 推送代码即可，`.github/workflows/deploy.yml` 会自动构建部署

### Vercel（备选）

```bash
npx vercel
```

或在 vercel.com 上导入 Git 仓库，框架会自动识别为 Astro。`vercel.json` 已配好缓存头和安全头。

### Cloudflare Pages

构建命令 `npm run build`，输出目录 `dist`。

## 以后想换自定义域名

在 GitHub 仓库 Settings → Pages → Custom domain 填入域名，并在 DNS 添加
`CNAME www → jiehu1996.github.io` 和 `A @ → 185.199.108.153`（共 4 条 A 记录）。
同时把 `astro.config.mjs` 的 `SITE_URL` 和 `public/robots.txt` 改成新域名。

以下是以 Vercel 为例的说明，供备选参考：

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
