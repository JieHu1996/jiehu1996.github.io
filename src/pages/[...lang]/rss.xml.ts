import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../../config';
import { type Lang } from '../../i18n/ui';

// 英文是默认语言，部署在根路径；其余语言在 /<lang> 下
export function getStaticPaths() {
  return [
    { params: { lang: undefined } },
    { params: { lang: 'zh' } },
    { params: { lang: 'de' } },
  ];
}

export async function GET(context: APIContext) {
  const lang: Lang = (context.params.lang as Lang) ?? 'en';

  const posts = (
    await getCollection('blog', ({ data }) => !data.draft && data.lang === lang)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const title = lang === 'zh' ? `${site.name} — 笔记` : `${site.name} — Writing`;
  const description =
    lang === 'zh'
      ? '关于研究、工程实践与取舍的记录。'
      : 'Notes on research, engineering practice, and trade-offs.';

  // 英文在根路径，中文在 /zh
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const base = new URL(`${prefix}/`, context.site!);

  return rss({
    title,
    description,
    site: base,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `${prefix}/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: `<language>${lang === 'zh' ? 'zh-CN' : 'en'}</language>`,
  });
}
