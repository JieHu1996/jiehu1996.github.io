import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // 用 YYYY-MM-DD，统一转成 Date 方便排序
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    lang: z.enum(['zh', 'en']).default('zh'),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // 想排序就手动指定，越大越靠前
    order: z.number().default(0),
    stack: z.array(z.string()).default([]),
    year: z.number().optional(),
    repo: z.url().optional(),
    link: z.url().optional(),
    highlight: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/**
 * 论文 / 研究成果。
 * 新增一篇就加一个 md 文件，slug 用有意义的英文短名。
 */
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    /** 作者列表，按论文顺序；把自己名字写全 */
    authors: z.array(z.string()).default([]),
    /** 发表会议 / 期刊；在投或预印本可填 'arXiv preprint' */
    venue: z.string(),
    year: z.number(),
    /** 一句话讲清楚这篇做了什么 */
    summary: z.string(),
    /** arXiv / 会议 / PDF 链接 */
    paperUrl: z.url().optional(),
    codeUrl: z.url().optional(),
    /** 高亮标记：代表作设为 true，会排在前面并加大显示 */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, papers };
