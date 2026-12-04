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

    /**
     * 所属系列。同一个系列的文章会：
     *   - 在 /blog/<series> 汇总成一个目录页
     *   - 在文章详情页左侧生成系列内导航
     * 不填则是独立文章。
     */
    series: z.string().optional(),
    /** 系列内的排序，数字小的在前 */
    order: z.number().default(0),
    /** 外部链接（如 arXiv、PDF），显示在文章头部 */
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    /** 预计阅读时长覆盖值（分钟），不填自动估算 */
    minutes: z.number().optional(),
  }),
});

export const collections = { blog };
