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
    'nav.research': 'Research',
    'nav.projects': 'Projects',
    'nav.blog': 'Writing',
    'nav.about': 'About',

    'site.skip': 'Skip to content',
    'site.theme': 'Toggle theme',
    'site.lang': 'Change language',
    'site.rss': 'RSS',

    'hero.greeting': 'Hi, I am',
    'hero.role': 'PhD student at Hunan University',
    'hero.bio':
      'I work on embodied AI and accessibility — making visual assistants actually usable for Blind and Low-Vision users. Currently a PhD student at InSAI Lab, Hunan University, advised by Prof. Jiaming Zhang.',
    'hero.links': 'Links',

    'papers.title': 'Publications',
    'papers.subtitle': 'Peer-reviewed work, preprints, and datasets.',
    'papers.first': 'First author',
    'papers.coauthor': 'Co-authored',
    'papers.first.desc': 'Work I led.',
    'papers.coauthor.desc': 'Work I contributed to.',
    'papers.accepted': 'Accepted & published',
    'papers.preprint': 'Preprints',
    'papers.preprint.desc': 'Not yet accepted — comments welcome.',
    'papers.arxiv': 'arXiv',
    'papers.code': 'Code',
    'papers.dataset': 'Dataset',
    'papers.project': 'Project',
    'papers.empty': 'Nothing here yet.',
    'papers.all': 'Full list on Google Scholar',
    'papers.firstTag': '1st author',

    'news.title': 'News',
    'news.subtitle': 'Recent updates.',

    'edu.title': 'Education & Experience',

    'home.contact': 'Get in touch',
    'home.contact.lead':
      'Happy to hear about research, collaborations, or anything accessibility-related.',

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
    'projects.desc':
      'A selection of work where I can explain the problem, the approach, and the outcome.',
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
      'PhD student working on embodied AI and accessibility. I like cutting a problem down to the smallest thing that can be verified, and writing the process down.',
    'about.now': 'Now',
    'about.now.p1':
      'PhD student at InSAI Lab, Hunan University, advised by Prof. Jiaming Zhang.',
    'about.now.p2':
      'I believe reproducibility matters more than a good number, that a baseline has to run before we talk about novelty, and that a simple method you can explain beats a complicated one you cannot.',
    'about.interests': 'Interests',
    'about.education': 'Education & Experience',
    'about.skills': 'Skills',
    'about.skills.languages': 'Languages',
    'about.skills.tools': 'Tools',
    'about.contact': 'Contact',
    'about.contact.p1': 'Email is the most direct way.',

    'project.back': 'Back to projects',

    '404.title': 'Page not found',
    '404.desc': 'This page does not exist — the link may be out of date.',
    '404.home': 'Go home',
    '404.blog': 'Read the writing',
  },

  zh: {
    'nav.home': '首页',
    'nav.research': '研究',
    'nav.projects': '项目',
    'nav.blog': '笔记',
    'nav.about': '关于',

    'site.skip': '跳到主要内容',
    'site.theme': '切换深浅色',
    'site.lang': '切换语言',
    'site.rss': 'RSS',

    'hero.greeting': '你好，我是',
    'hero.role': '湖南大学博士在读',
    'hero.bio':
      '研究方向是具身智能与无障碍技术 —— 让视觉辅助系统真正能被视障用户使用。目前在湖南大学 InSAI Lab 读博，导师是张佳明教授。',
    'hero.links': '联系方式',

    'papers.title': '论文发表',
    'papers.subtitle': '同行评审论文、预印本与数据集。',
    'papers.first': '第一作者',
    'papers.coauthor': '合作论文',
    'papers.first.desc': '我主导的工作。',
    'papers.coauthor.desc': '我参与的工作。',
    'papers.accepted': '已接收 / 已发表',
    'papers.preprint': '预印本',
    'papers.preprint.desc': '尚未接收，欢迎交流。',
    'papers.arxiv': 'arXiv',
    'papers.code': '代码',
    'papers.dataset': '数据集',
    'papers.project': '项目页',
    'papers.empty': '暂无。',
    'papers.all': '完整列表见 Google Scholar',
    'papers.firstTag': '一作',

    'news.title': '近况',
    'news.subtitle': '最近更新。',

    'edu.title': '教育与经历',

    'home.contact': '联系',
    'home.contact.lead': '关于研究、合作或任何无障碍相关的话题，都欢迎联系我。',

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
      '博士在读，研究具身智能与无障碍技术。喜欢把问题拆到能验证的最小单位，也喜欢把实验过程写下来。',
    'about.now': '现在',
    'about.now.p1': '在湖南大学 InSAI Lab 读博，导师是张佳明教授。',
    'about.now.p2':
      '我相信「可复现」比「效果好」更重要，相信 baseline 跑通了才配谈创新，也相信一个能讲清楚的简单方法胜过一个讲不清楚的复杂模型。',
    'about.interests': '研究兴趣',
    'about.education': '教育与经历',
    'about.skills': '技能',
    'about.skills.languages': '语言',
    'about.skills.tools': '工具',
    'about.contact': '联系',
    'about.contact.p1': '最直接的方式是邮件。',

    'project.back': '返回项目',

    '404.title': '页面不存在',
    '404.desc': '这个页面不在了，可能是链接过期。',
    '404.home': '回到首页',
    '404.blog': '看看笔记',
  },

  de: {
    'nav.home': 'Start',
    'nav.research': 'Forschung',
    'nav.projects': 'Projekte',
    'nav.blog': 'Notizen',
    'nav.about': 'Über mich',

    'site.skip': 'Zum Inhalt springen',
    'site.theme': 'Design umschalten',
    'site.lang': 'Sprache ändern',
    'site.rss': 'RSS',

    'hero.greeting': 'Hallo, ich bin',
    'hero.role': 'Doktorand an der Hunan University',
    'hero.bio':
      'Ich forsche zu Embodied AI und Barrierefreiheit — damit visuelle Assistenzsysteme für blinde und sehbehinderte Menschen tatsächlich nutzbar werden. Derzeit Doktorand am InSAI Lab der Hunan University, betreut von Prof. Jiaming Zhang.',
    'hero.links': 'Links',

    'papers.title': 'Publikationen',
    'papers.subtitle': 'Begutachtete Arbeiten, Preprints und Datensätze.',
    'papers.first': 'Erstautor',
    'papers.coauthor': 'Koautor',
    'papers.first.desc': 'Arbeiten, die ich geleitet habe.',
    'papers.coauthor.desc': 'Arbeiten, zu denen ich beigetragen habe.',
    'papers.accepted': 'Angenommen & veröffentlicht',
    'papers.preprint': 'Preprints',
    'papers.preprint.desc': 'Noch nicht angenommen — Feedback willkommen.',
    'papers.arxiv': 'arXiv',
    'papers.code': 'Code',
    'papers.dataset': 'Datensatz',
    'papers.project': 'Projektseite',
    'papers.empty': 'Noch nichts vorhanden.',
    'papers.all': 'Vollständige Liste auf Google Scholar',
    'papers.firstTag': 'Erstautor',

    'news.title': 'Neuigkeiten',
    'news.subtitle': 'Aktuelle Meldungen.',

    'edu.title': 'Ausbildung & Werdegang',

    'home.contact': 'Kontakt',
    'home.contact.lead':
      'Ich freue mich über Austausch zu Forschung, Kooperationen oder Barrierefreiheit.',

    'research.eyebrow': 'Research',
    'research.title': 'Forschung',
    'research.desc': 'Veröffentlichte und laufende Arbeiten.',
    'research.empty': 'Die Arbeiten werden derzeit zusammengestellt.',
    'research.empty.hint': 'Hintergrundinformationen stehen auf der',
    'research.about': 'Über-mich-Seite',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Ausgewählt',

    'projects.eyebrow': 'Projects',
    'projects.title': 'Projekte',
    'projects.desc':
      'Eine Auswahl an Arbeiten, bei denen ich Problem, Vorgehen und Ergebnis erklären kann.',
    'projects.empty': 'Die Projekte werden zusammengestellt. Code auf',
    'projects.live': 'Live-Seite',
    'projects.code': 'Quellcode',
    'projects.detail': 'Details',
    'projects.year': 'Jahr',
    'projects.stack': 'Technik',

    'blog.eyebrow': 'Writing',
    'blog.title': 'Notizen',
    'blog.desc': 'Nicht häufig, aber jeder Beitrag erklärt eine Sache.',
    'blog.count': 'Beiträge',
    'blog.empty': 'Noch nichts veröffentlicht.',
    'blog.subscribe': 'Per RSS abonnieren',
    'blog.back': 'Zurück zu den Notizen',
    'blog.toc': 'Inhalt',
    'blog.minutes': 'Min. Lesezeit',
    'blog.prev': 'Zurück',
    'blog.next': 'Weiter',

    'about.eyebrow': 'About',
    'about.title': 'Über mich',
    'about.intro':
      'Doktorand in Embodied AI und Barrierefreiheit. Ich zerlege Probleme gern auf den kleinsten überprüfbaren Kern und schreibe den Prozess mit.',
    'about.now': 'Aktuell',
    'about.now.p1':
      'Doktorand am InSAI Lab der Hunan University, betreut von Prof. Jiaming Zhang.',
    'about.now.p2':
      'Reproduzierbarkeit ist mir wichtiger als eine gute Zahl: Erst muss die Baseline laufen, dann lässt sich über Neuheit sprechen.',
    'about.interests': 'Interessen',
    'about.education': 'Ausbildung & Werdegang',
    'about.skills': 'Kenntnisse',
    'about.skills.languages': 'Sprachen',
    'about.skills.tools': 'Werkzeuge',
    'about.contact': 'Kontakt',
    'about.contact.p1': 'E-Mail ist der direkteste Weg.',

    'project.back': 'Zurück zu den Projekten',

    '404.title': 'Seite nicht gefunden',
    '404.desc': 'Diese Seite existiert nicht — der Link ist vielleicht veraltet.',
    '404.home': 'Zur Startseite',
    '404.blog': 'Zu den Notizen',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
