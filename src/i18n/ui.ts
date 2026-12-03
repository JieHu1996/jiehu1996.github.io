/** 支持的语言。key 会成为 URL 前缀（默认语言不带前缀） */
export const languages = {
  en: 'English',
  zh: '中文',
} as const;

export type Lang = keyof typeof languages;

/** 默认语言：部署在站点根路径 */
export const defaultLang: Lang = 'en';

/** 每个语言对应的 <html lang> 与 Open Graph locale */
export const htmlLang: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-CN',
};

export const ogLocale: Record<Lang, string> = {
  en: 'en_US',
  zh: 'zh_CN',
};

/**
 * 界面文案。新增文案时两个语言都要加，
 * TypeScript 会检查 key 是否对齐。
 */
export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.projects': 'Projects',
    'nav.blog': 'Writing',
    'nav.about': 'About',

    'site.skip': 'Skip to content',
    'site.theme': 'Toggle theme',
    'site.lang': 'Switch to 中文',
    'site.rss': 'RSS',

    'home.open': 'Open to collaboration',
    'home.cta.research': 'See my research',
    'home.research': 'Research',
    'home.research.all': 'All research',
    'home.research.empty':
      'Papers are in preparation. See the About page for what I work on.',
    'home.projects': 'Projects',
    'home.projects.all': 'All projects',
    'home.writing': 'Recent writing',
    'home.writing.all': 'All writing',
    'home.writing.empty': 'Nothing published yet.',
    'home.contact': 'Get in touch',
    'home.contact.lead':
      'Happy to hear about research, code, or anything academic. Email is the most reliable way.',

    'research.eyebrow': 'Research',
    'research.title': 'Research',
    'research.desc': 'Published and ongoing work.',
    'research.empty': 'Papers are being organized and will appear here soon.',
    'research.empty.hint': 'For background, see the',
    'research.about': 'About',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Featured',

    'projects.eyebrow': 'Projects',
    'projects.title': 'Projects',
    'projects.desc': 'A selection of work where I can explain the problem, the approach, and the outcome.',
    'projects.empty': 'Projects are being organized. Code lives on',
    'projects.live': 'Live site',
    'projects.code': 'Source',
    'projects.detail': 'Details',
    'projects.year': 'Year',
    'projects.stack': 'Stack',

    'blog.eyebrow': 'Writing',
    'blog.title': 'Writing',
    'blog.desc': 'Not frequent, but each piece tries to explain one thing well.',
    'blog.count': 'posts',
    'blog.empty': 'Nothing published yet — the first piece is on its way.',
    'blog.subscribe': 'Subscribe via RSS',
    'blog.back': 'Back to writing',
    'blog.toc': 'Contents',
    'blog.minutes': 'min read',
    'blog.prev': 'Previous',
    'blog.next': 'Next',

    'about.eyebrow': 'About',
    'about.title': 'About',
    'about.intro':
      'PhD student. I like cutting a problem down to the smallest thing that can be verified, and writing the process down — if it cannot be explained, it is probably not understood yet.',
    'about.now': 'Now',
    'about.now.p1':
      'Most days: reading papers, writing experiment code, and overturning yesterday’s ideas.',
    'about.now.p2':
      'I believe reproducibility matters more than a good number, that a baseline has to run before we talk about novelty, and that a simple method you can explain beats a complicated one you cannot.',
    'about.interests': 'Interests',
    'about.education': 'Education',
    'about.skills': 'Skills',
    'about.skills.languages': 'Languages',
    'about.skills.tools': 'Tools',
    'about.contact': 'Contact',
    'about.contact.p1': 'Email is the most direct way:',

    'project.back': 'Back to projects',

    '404.title': 'Page not found',
    '404.desc': 'This page does not exist — the link may be out of date.',
    '404.home': 'Go home',
    '404.blog': 'Read the writing',

    'footer.built': '',
  },

  zh: {
    'nav.home': '首页',
    'nav.research': '研究',
    'nav.projects': '项目',
    'nav.blog': '笔记',
    'nav.about': '关于',

    'site.skip': '跳到主要内容',
    'site.theme': '切换深浅色',
    'site.lang': 'Switch to English',
    'site.rss': 'RSS',

    'home.open': '开放合作机会',
    'home.cta.research': '看看我的研究',
    'home.research': '研究',
    'home.research.all': '全部研究',
    'home.research.empty': '论文正在准备中。想了解我在做什么，可以先看关于页。',
    'home.projects': '项目',
    'home.projects.all': '全部项目',
    'home.writing': '最近写的',
    'home.writing.all': '全部笔记',
    'home.writing.empty': '还没有发布笔记。',
    'home.contact': '联系',
    'home.contact.lead': '关于研究、代码或者任何学术上的讨论，都欢迎直接发邮件。',

    'research.eyebrow': 'Research',
    'research.title': '研究',
    'research.desc': '已发表和进行中的工作。',
    'research.empty': '论文正在整理中，稍后会发布在这里。',
    'research.empty.hint': '想了解我的研究背景，可以看看',
    'research.about': '关于',
    'research.page': '论文',
    'research.code': '代码',
    'research.featured': '代表作',

    'projects.eyebrow': 'Projects',
    'projects.title': '项目',
    'projects.desc': '选了一些能讲清楚「问题—做法—结果」的项目。代码大多在 GitHub 上。',
    'projects.empty': '项目还在整理中。代码可以先看',
    'projects.live': '线上地址',
    'projects.code': '源码',
    'projects.detail': '详情',
    'projects.year': '年份',
    'projects.stack': '技术栈',

    'blog.eyebrow': 'Writing',
    'blog.title': '笔记',
    'blog.desc': '写得不频繁，但每篇都尽量讲清楚一件事。',
    'blog.count': '篇',
    'blog.empty': '还没有发布笔记，第一篇文章正在路上。',
    'blog.subscribe': '订阅 RSS',
    'blog.back': '返回笔记',
    'blog.toc': '目录',
    'blog.minutes': '分钟',
    'blog.prev': '上一篇',
    'blog.next': '下一篇',

    'about.eyebrow': 'About',
    'about.title': '关于我',
    'about.intro':
      '博士在读。喜欢把问题拆到能验证的最小单位，也喜欢把实验过程写下来 —— 写不清楚，多半是还没想清楚。',
    'about.now': '现在',
    'about.now.p1': '日常是读论文、写实验代码，以及大量地推翻自己前一天的想法。',
    'about.now.p2':
      '我相信「可复现」比「效果好」更重要，相信 baseline 跑通了才配谈创新，也相信一个能讲清楚的简单方法胜过一个讲不清楚的复杂模型。',
    'about.interests': '研究兴趣',
    'about.education': '教育',
    'about.skills': '技能',
    'about.skills.languages': '语言',
    'about.skills.tools': '工具',
    'about.contact': '联系',
    'about.contact.p1': '最直接的方式是邮件：',

    'project.back': '返回项目',

    '404.title': '页面不存在',
    '404.desc': '这个页面不在了，可能是链接过期。',
    '404.home': '回到首页',
    '404.blog': '看看笔记',

    'footer.built': '',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
