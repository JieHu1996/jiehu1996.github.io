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
    lang: z.enum(['en', 'zh', 'de']).default('en'),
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
    lang: z.enum(['en', 'zh', 'de']).default('en'),
    translationOf: z.string().optional(),
  }),
});

export const collections = { blog, projects };
