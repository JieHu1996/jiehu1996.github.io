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

export const collections = { blog };
