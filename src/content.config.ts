import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * 所有内容集合都带 lang 字段：
 * 英文内容放 en/ 子目录，中文放 zh/，页面按 lang 过滤。
 */

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // 用 YYYY-MM-DD，统一转成 Date 方便排序
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'zh']).default('en'),
    /** 同一篇文章的中英文版本用同一个值关联，用于切换链接 */
    translationOf: z.string().optional(),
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
    lang: z.enum(['en', 'zh']).default('en'),
    translationOf: z.string().optional(),
  }),
});

/**
 * 论文 / 研究成果。
 * 新增一篇就加一个 md 文件。论文标题本身通常不翻译，
 * 所以中英文页可以共用同一条记录 —— 但它只归到 lang 指定的语言下。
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
    lang: z.enum(['en', 'zh']).default('en'),
    translationOf: z.string().optional(),
  }),
});

export const collections = { blog, projects, papers };
