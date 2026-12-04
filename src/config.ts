// 站点与个人信息：改这一个文件就能把整站换成你自己的内容
import type { Lang } from './i18n/ui';

export const site = {
  /** 站点名，显示在导航和标题里（所有语言一致） */
  name: 'Jie Hu',
  /** 邮箱：只在图标链接里使用，不直接显示明文 */
  email: 'hujie4529@gmail.com',
};

/** 按语言区分的文案 */
export const content: Record<Lang, { tagline: string; description: string }> = {
  en: {
    tagline: 'PhD student · Embodied AI & Accessibility',
    description:
      'Jie Hu — PhD student at Hunan University. Embodied AI, accessibility, publications and code.',
  },
  zh: {
    tagline: '博士在读 · 具身智能与无障碍技术',
    description: '胡杰 · 湖南大学博士在读。研究方向、论文发表、项目与代码。',
  },
  de: {
    tagline: 'Doktorand · Embodied AI & Barrierefreiheit',
    description:
      'Jie Hu — Doktorand an der Hunan University. Embodied AI, Barrierefreiheit, Publikationen und Code.',
  },
};

/**
 * 联系方式。首页个人信息区按顺序渲染成图标按钮，
 * 想加新渠道在这里追加一条即可（icon 见 components/Icon.astro）。
 */
export const socials = [
  {
    icon: 'mail' as const,
    label: 'Email',
    href: 'mailto:hujie4529@gmail.com',
    /** true 时不显示文本，只显示图标 */
    iconOnly: true,
  },
  {
    icon: 'github' as const,
    label: 'GitHub',
    href: 'https://github.com/JieHu1996',
    iconOnly: true,
  },
  {
    icon: 'linkedin' as const,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jiehu1996',
    iconOnly: true,
  },
  {
    icon: 'scholar' as const,
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=pczxi2QAAAAJ&hl=en',
    iconOnly: true,
  },
  {
    icon: 'orcid' as const,
    label: 'ORCID',
    href: 'https://orcid.org/0009-0002-8917-4703',
    iconOnly: true,
  },
  {
    icon: 'alphaxiv' as const,
    label: 'alphaXiv',
    href: 'https://www.alphaxiv.org/@jie-hu-3',
    iconOnly: true,
  },
] as const;
