// 站点与个人信息：改这一个文件就能把整站换成你自己的内容
export const site = {
  /** 站点名，显示在导航和标题里 */
  name: 'Jie Hu',
  /** 一句话定位，出现在首页大标题下方 */
  tagline: '写代码，也写点别的。',
  /** 首页自述段落（1~3 句，别写成简历） */
  intro:
    '我是一名软件工程师，关注 Web 工程化、开发者工具和一点点设计。这里放我的作品、笔记，以及一些尚未成型的想法。',
  /** 站点描述，用于 SEO 和分享卡片 */
  description: '个人主页与作品集：项目、文章、联系方式。',
  /** 用于 RSS / sitemap 的语言标记 */
  lang: 'zh-CN',
  /** 邮箱：建议换成域名邮箱，如 hi@yourdomain.com */
  email: 'hi@example.com',
  /** 所在城市，可留空 */
  location: '中国 · 杭州',
  /** 是否公开显示"正在找工作"提示 */
  openToWork: true,
};

export const nav = [
  { href: '/', label: '首页' },
  { href: '/projects', label: '作品' },
  { href: '/blog', label: '笔记' },
  { href: '/about', label: '关于' },
  { href: '/contact', label: '联系' },
];

/** icon 取值见 components/Icon.astro 里支持的键名 */
export const socials = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/yourname' },
  { icon: 'mail', label: 'Email', href: 'mailto:hi@example.com' },
  { icon: 'x', label: 'X', href: 'https://x.com/yourname' },
] as const;
