---
title: 为什么我把个人站做成了纯静态
description: 从「需要备案 + 服务器」到「一个域名就够」，聊聊个人站的技术选型里那些真正影响成本的决定。
date: 2026-11-20
tags: ['Astro', '静态站点', '建站']
---

个人网站最容易死掉的原因，不是设计不好看，而是**维护成本太高**。服务器要续费、系统要打补丁、证书三个月一换、备案信息变了要改。任何一项忘掉，站就打不开。

所以我给自己定了条规则：**这个站，我一年不动它也必须能正常访问。**

## 静态优先

个人主页和博客的本质是「读多写少」。内容变了才需要重新构建，其余时间就是一堆 HTML 文件躺在 CDN 上。这类场景用服务器是浪费：

| | 动态（服务器） | 静态（CDN） |
|---|---|---|
| 攻击面 | 大（系统、运行时、依赖） | 几乎为零 |
| 证书 | 手动续期 | 平台自动 |
| 备案 | 国内节点必须 | 不需要 |
| 成本 | 300+/年 | 0 |
| 发布 | SSH / CI 部署 | `git push` |

静态站唯一的代价是「不能即时写入数据库」。但博客的写作流程本来就是本地写、提交、构建，有没有数据库毫无影响。

## 为什么是 Astro

试过几套方案：

- **Next.js**：能做，但为纯展示引入一个 React 运行时，构建产物里塞了一堆用不上的 JS。
- **Hugo**：快得离谱，但模板语法（Go template）写复杂布局时很痛苦，改主题像在考古。
- **Hexo**：生态老，插件质量参差，依赖树里常年躺着一堆废弃包。

Astro 的取舍正好卡在我需要的位置：**组件语法接近 JSX，但默认输出零 JavaScript**。想加交互时再给单个组件加 `client:` 指令，不需要为了一个开关按钮把整页都变成 SPA。

```astro
---
// 构建时执行，不会进浏览器
const posts = await getCollection('blog');
---
<ul>
  {posts.map((p) => <li>{p.data.title}</li>)}
</ul>
```

上面这段在构建后就变成了纯 HTML，`getCollection` 完全不会出现在客户端产物里。

## 内容用 Markdown，但要有类型

Astro 的 content collections 允许给 frontmatter 定义 schema：

```ts
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});
```

好处是**写错字段会直接构建失败**，而不是上线之后才发现某篇文章没显示。对一个只有我自己维护的站来说，构建期的报错比运行期的调试友好得多。

## 部署

`git push` → Vercel 自动构建 → 全球 CDN 分发。绑定自定义域名只需要在 DNS 加一条 CNAME。

如果哪天真的需要后端（评论、搜索、统计），再单独加 Serverless Function 或者接第三方服务（Giscus、Umami），完全不必推翻现在的架构。

> 结论：个人站的技术选型，应该按「我能坚持维护多久」来排优先级，而不是按「哪个技术更酷」。
