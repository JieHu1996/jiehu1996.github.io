// 站点与个人信息：改这一个文件就能把整站换成你自己的内容
export const site = {
  /** 站点名，显示在导航和标题里 */
  name: 'Jie Hu',
  /** 一句话定位，出现在首页大标题下方 */
  tagline: 'PhD student · 研究，也写代码。',
  /** 首页自述段落（1~3 句，别写成简历） */
  intro:
    '我是胡杰，目前在读博士。这个站点用来归档我的研究笔记、实验代码，以及一些还没想清楚的问题。',
  /** 站点描述，用于 SEO 和分享卡片 */
  description: 'Jie Hu 的个人主页：研究方向、论文、开源项目与笔记。',
  /** 用于 RSS / sitemap 的语言标记 */
  lang: 'zh-CN',
  /** 邮箱 */
  email: 'hujie4529@gmail.com',
  /** 所在城市 / 单位，留空则不显示 */
  location: '',
  /** 是否公开显示"开放合作"提示；博士期间通常不需要，设为 false 即可隐藏 */
  openToWork: false,
};

export const nav = [
  { href: '/', label: '首页' },
  { href: '/research', label: '研究' },
  { href: '/projects', label: '项目' },
  { href: '/blog', label: '笔记' },
  { href: '/about', label: '关于' },
];

/** icon 取值见 components/Icon.astro 里支持的键名 */
export const socials = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/JieHu1996' },
  { icon: 'mail', label: 'Email', href: 'mailto:hujie4529@gmail.com' },
] as const;
