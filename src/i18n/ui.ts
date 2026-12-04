/** 支持的语言。key 会成为 URL 前缀（默认语言不带前缀） */
export const languages = {
  en: 'English',
  zh: '中文',
  de: 'Deutsch',
} as const;

export type Lang = keyof typeof languages;

/** 默认语言：部署在站点根路径 */
export const defaultLang: Lang = 'en';

/** 每个语言对应的 <html lang> 与 Open Graph locale */
export const htmlLang: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-CN',
  de: 'de',
};

export const ogLocale: Record<Lang, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  de: 'de_DE',
};

/**
 * 界面文案。新增文案时所有语言都要加，
 * TypeScript 会检查 key 是否对齐。
 */
export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.research': 'Publications',
    'nav.blog': 'Blog',
    'nav.academic': 'Academic',

    'site.skip': 'Skip to content',
    'site.theme': 'Toggle theme',
    'site.lang': 'Change language',
    'site.rss': 'RSS',

    'hero.bio.1':
      'I am a PhD student at ',
    'hero.bio.2':
      ', Hunan University. I received my B.Eng. from the Harbin Institute of Technology in 2019 and my M.Sc. from the Karlsruhe Institute of Technology in 2024. Before my PhD, I was a research assistant at KIT\'s ',
    'hero.bio.3': ' and ',
    'hero.bio.4':
      ' labs and at ',
    'hero.bio.5':
      '. My research interests include semantic segmentation, vision-language navigation, and multimodal large language models.',
    'hero.links': 'Links',

    'papers.title': 'Publications',
    'papers.subtitle': 'Peer-reviewed work, preprints, and datasets.',
    'papers.first': 'First author',
    'papers.coauthor': 'Co-authored',
    'papers.first.desc': '',
    'papers.coauthor.desc': '',
    'papers.accepted': 'Accepted & published',
    'papers.preprint': 'Preprints',
    'papers.preprint.desc': 'Not yet accepted — comments welcome.',
    'papers.arxiv': 'arXiv',
    'papers.code': 'Code',
    'papers.dataset': 'Dataset',
    'papers.project': 'Project',
    'papers.empty': 'Nothing here yet.',
    'papers.all': 'All publications',
    'papers.viewAll': 'View all',

    'acad.title': 'Academic Service',
    'acad.intro': 'Reviewing and organizing work for the research community.',
    'acad.reviewing': 'Reviewer',
    'acad.reviewing.desc': 'Journals and conferences I review for.',
    'acad.organizing': 'Organizing',
    'acad.organizing.desc': 'Workshops and conferences I help organize.',

    'news.title': 'Spotlights',
    'news.subtitle': 'Recent updates.',

    'edu.education': 'Education',
    'edu.experience': 'Experience',

    'research.title': 'Publications',
    'research.desc': 'Published and ongoing work.',
    'research.empty': 'Papers are being organized and will appear here soon.',
    'research.empty.hint': 'For background, see the',
    'research.about': 'About',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Featured',

    'blog.title': 'Blog',
    'blog.desc': 'Not frequent, but each piece tries to explain one thing well.',
    'blog.intro':
      'Notes on deep learning, computer vision, large language models, and papers I am reading — mostly what I understood, and what I am still confused about.',
    'blog.series': 'Series',
    'blog.standalone': 'Standalone notes',
    'blog.seriesNav': 'In this series',
    'blog.readOverview': 'Read the overview',
    'blog.count': 'posts',
    'blog.empty': 'Nothing published yet — the first piece is on its way.',
    'blog.subscribe': 'Subscribe via RSS',
    'blog.back': 'Back to writing',
    'blog.toc': 'Contents',
    'blog.minutes': 'min read',
    'blog.prev': 'Previous',
    'blog.next': 'Next',

    'project.back': 'Back to projects',

    '404.title': 'Page not found',
    '404.desc': 'This page does not exist — the link may be out of date.',
    '404.home': 'Go home',
    '404.blog': 'Read the writing',
  },

  zh: {
    'nav.home': '首页',
    'nav.research': '论文发表',
    'nav.blog': '博客',
    'nav.academic': '学术服务',

    'site.skip': '跳到主要内容',
    'site.theme': '切换深浅色',
    'site.lang': '切换语言',
    'site.rss': 'RSS',

    'hero.bio.1': '湖南大学 ',
    'hero.bio.2':
      ' 博士在读。2019 年于哈尔滨工业大学获学士学位，2024 年于卡尔斯鲁厄理工学院获硕士学位。读博前曾在 KIT 的 ',
    'hero.bio.3': '、',
    'hero.bio.4': ' 实验室及 ',
    'hero.bio.5':
      ' 担任研究助理。研究兴趣包括语义分割、视觉-语言导航与多模态大语言模型。',
    'hero.links': '联系方式',

    'papers.title': '论文发表',
    'papers.subtitle': '同行评审论文、预印本与数据集。',
    'papers.first': '第一作者',
    'papers.coauthor': '合作论文',
    'papers.first.desc': '',
    'papers.coauthor.desc': '',
    'papers.accepted': '已接收 / 已发表',
    'papers.preprint': '预印本',
    'papers.preprint.desc': '尚未接收，欢迎交流。',
    'papers.arxiv': 'arXiv',
    'papers.code': '代码',
    'papers.dataset': '数据集',
    'papers.project': '项目页',
    'papers.empty': '暂无。',
    'papers.all': '全部论文',
    'papers.viewAll': '查看全部',

    'acad.title': '学术服务',
    'acad.intro': '为研究社区提供审稿与组织工作。',
    'acad.reviewing': '审稿',
    'acad.reviewing.desc': '担任审稿人的期刊与会议。',
    'acad.organizing': '组织工作',
    'acad.organizing.desc': '参与组织的 workshop 与会议。',

    'news.title': '亮点',
    'news.subtitle': '最近更新。',

    'edu.education': '教育',
    'edu.experience': '经历',

    'research.title': '论文发表',
    'research.desc': '已发表和进行中的工作。',
    'research.empty': '论文正在整理中，稍后会发布在这里。',
    'research.empty.hint': '想了解我的研究背景，可以看看',
    'research.about': '关于',
    'research.page': '论文',
    'research.code': '代码',
    'research.featured': '代表作',

    'blog.title': '博客',
    'blog.desc': '写得不频繁，但每篇都尽量讲清楚一件事。',
    'blog.intro':
      '这里放一些深度学习和计算机视觉的学习笔记，以及大语言模型和相关前沿论文的阅读报告与个人思考。写下来的多半是已经想明白的部分，也保留没想通的地方。',
    'blog.series': '系列笔记',
    'blog.standalone': '独立笔记',
    'blog.seriesNav': '本系列',
    'blog.readOverview': '读系列总览',
    'blog.count': '篇',
    'blog.empty': '还没有发布笔记，第一篇文章正在路上。',
    'blog.subscribe': '订阅 RSS',
    'blog.back': '返回笔记',
    'blog.toc': '目录',
    'blog.minutes': '分钟',
    'blog.prev': '上一篇',
    'blog.next': '下一篇',

    'project.back': '返回项目',

    '404.title': '页面不存在',
    '404.desc': '这个页面不在了，可能是链接过期。',
    '404.home': '回到首页',
    '404.blog': '看看笔记',
  },

  de: {
    'nav.home': 'Start',
    'nav.research': 'Publikationen',
    'nav.blog': 'Blog',
    'nav.academic': 'Engagement',

    'site.skip': 'Zum Inhalt springen',
    'site.theme': 'Design umschalten',
    'site.lang': 'Sprache ändern',
    'site.rss': 'RSS',

    'hero.bio.1': 'Promovend am ',
    'hero.bio.2':
      ' der Hunan University. 2019 schloss ich mein B.Eng. am Harbin Institute of Technology ab, 2024 mein M.Sc. am Karlsruhe Institute of Technology. Zuvor war ich wissenschaftliche Hilfskraft am ',
    'hero.bio.3': ' und ',
    'hero.bio.4': ' des KIT sowie am ',
    'hero.bio.5':
      '. Meine Schwerpunkte sind semantische Segmentierung, Vision-Language Navigation und multimodale große Sprachmodelle.',
    'hero.links': 'Links',

    'papers.title': 'Publikationen',
    'papers.subtitle': 'Begutachtete Arbeiten, Preprints und Datensätze.',
    'papers.first': 'Erstautor',
    'papers.coauthor': 'Koautor',
    'papers.first.desc': '',
    'papers.coauthor.desc': '',
    'papers.accepted': 'Angenommen & veröffentlicht',
    'papers.preprint': 'Preprints',
    'papers.preprint.desc': 'Noch nicht angenommen — Feedback willkommen.',
    'papers.arxiv': 'arXiv',
    'papers.code': 'Code',
    'papers.dataset': 'Datensatz',
    'papers.project': 'Projektseite',
    'papers.empty': 'Noch nichts vorhanden.',
    'papers.all': 'Alle Publikationen',
    'papers.viewAll': 'Alle ansehen',

    'acad.title': 'Engagement in der Forschung',
    'acad.intro': 'Gutachten und Organisation für die Forschungsgemeinschaft.',
    'acad.reviewing': 'Gutachtertätigkeit',
    'acad.reviewing.desc': 'Zeitschriften und Konferenzen, für die ich begutachte.',
    'acad.organizing': 'Organisation',
    'acad.organizing.desc': 'Workshops und Konferenzen, die ich mitorganisiere.',

    'news.title': 'Spotlights',
    'news.subtitle': 'Aktuelle Meldungen.',

    'edu.education': 'Ausbildung',
    'edu.experience': 'Werdegang',

    'research.title': 'Publikationen',
    'research.desc': 'Veröffentlichte und laufende Arbeiten.',
    'research.empty': 'Die Arbeiten werden derzeit zusammengestellt.',
    'research.empty.hint': 'Hintergrundinformationen stehen auf der',
    'research.about': 'Über-mich-Seite',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Ausgewählt',

    'blog.title': 'Blog',
    'blog.desc': 'Nicht häufig, aber jeder Beitrag erklärt eine Sache.',
    'blog.intro':
      'Notizen zu Deep Learning, Computer Vision, großen Sprachmodellen und aktuellen Papern — vor allem das, was ich verstanden habe, und das, was noch offen ist.',
    'blog.series': 'Serien',
    'blog.standalone': 'Einzelne Notizen',
    'blog.seriesNav': 'In dieser Serie',
    'blog.readOverview': 'Zur Übersicht',
    'blog.count': 'Beiträge',
    'blog.empty': 'Noch nichts veröffentlicht.',
    'blog.subscribe': 'Per RSS abonnieren',
    'blog.back': 'Zurück zu den Notizen',
    'blog.toc': 'Inhalt',
    'blog.minutes': 'Min. Lesezeit',
    'blog.prev': 'Zurück',
    'blog.next': 'Weiter',

    'project.back': 'Zurück zu den Projekten',

    '404.title': 'Seite nicht gefunden',
    '404.desc': 'Diese Seite existiert nicht — der Link ist vielleicht veraltet.',
    '404.home': 'Zur Startseite',
    '404.blog': 'Zu den Notizen',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
