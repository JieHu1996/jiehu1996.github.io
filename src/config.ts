// 站点与个人信息：改这一个文件就能把整站换成你自己的内容
import type { Lang } from './i18n/ui';

export const site = {
  /** 站点名，显示在导航和标题里（两个语言一致） */
  name: 'Jie Hu',
  /** 邮箱 */
  email: 'hujie4529@gmail.com',
  /** 是否公开显示"开放合作"提示；博士期间通常不需要，设为 false 即可隐藏 */
  openToWork: false,
};

/** 按语言区分的文案 */
export const content: Record<
  Lang,
  { tagline: string; intro: string; description: string }
> = {
  en: {
    tagline: 'PhD student · research, and some code.',
    intro:
      'I am Jie Hu, a PhD student. This site collects my research notes, experiment code, and a few questions I have not figured out yet.',
    description: 'Jie Hu — PhD student. Research, papers, projects and notes.',
  },
  zh: {
    tagline: '博士在读 · 研究，也写点代码。',
    intro:
      '我是胡杰，目前在读博士。这个站点用来归档我的研究笔记、实验代码，以及一些还没想清楚的问题。',
    description: '胡杰 · 博士在读。研究方向、论文、项目与笔记。',
  },
};

/** icon 取值见 components/Icon.astro 里支持的键名 */
export const socials = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/JieHu1996' },
  { icon: 'mail', label: 'Email', href: 'mailto:hujie4529@gmail.com' },
] as const;
