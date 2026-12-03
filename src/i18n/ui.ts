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
    'nav.about': 'About',

    'site.skip': 'Skip to content',
    'site.theme': 'Toggle theme',
    'site.lang': 'Change language',
    'site.rss': 'RSS',

    'hero.greeting': 'Hi, I am',
    'hero.role': 'PhD student at Hunan University',
    'hero.bio':
      'I am a PhD student at the InSAI Lab, Hunan University, advised by Prof. Jiaming Zhang. I received my B.Eng. degree in Mechatronics Engineering from the Harbin Institute of Technology (HIT), China, in 2019, and my M.Sc. degree in Mechatronics and Information Technology from the Karlsruhe Institute of Technology (KIT), Germany, in 2024. Before starting my PhD, I worked as a research assistant at the Computer Vision for Human-Computer Interaction (CV:HCI) Lab and the Institute of Measurement and Control Systems (MRT) at KIT, and at the InSAI Lab, Hunan University. My research interests include semantic segmentation, vision-language navigation, and multimodal large language models.',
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
    'papers.firstTag': '1st author',

    'news.title': 'News',
    'news.subtitle': 'Recent updates.',

    'edu.title': 'Education & Experience',

    'home.contact': 'Get in touch',
    'home.contact.lead':
      'Happy to hear about research, collaborations, or anything accessibility-related.',

    'research.eyebrow': 'Publications',
    'research.title': 'Publications',
    'research.desc': 'Published and ongoing work.',
    'research.empty': 'Papers are being organized and will appear here soon.',
    'research.empty.hint': 'For background, see the',
    'research.about': 'About',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Featured',

    'blog.eyebrow': 'Blog',
    'blog.title': 'Blog',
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
      'PhD student at Hunan University, advised by Prof. Jiaming Zhang. My research interests include semantic segmentation, vision-language navigation, and multimodal large language models.',
    'about.now': 'Now',
    'about.now.p1':
      'PhD student at InSAI Lab, Hunan University, advised by Prof. Jiaming Zhang.',
    'about.now.p2':
      'I believe reproducibility matters more than a good number, that a baseline has to run before we talk about novelty, and that a simple method you can explain beats a complicated one you cannot.',
    'about.interests': 'Research interests',
    'about.education': 'Education & Experience',
    'about.selected': 'Selected publications',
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
    'nav.research': '论文发表',
    'nav.blog': '博客',
    'nav.about': '关于',

    'site.skip': '跳到主要内容',
    'site.theme': '切换深浅色',
    'site.lang': '切换语言',
    'site.rss': 'RSS',

    'hero.greeting': '你好，我是',
    'hero.role': '湖南大学博士在读',
    'hero.bio':
      '目前在湖南大学 InSAI Lab 攻读博士，导师为张嘉明教授。2019 年于哈尔滨工业大学（HIT）获得机械电子工程学士学位，2024 年于德国卡尔斯鲁厄理工学院（KIT）获得机电与信息技术硕士学位。读博之前，曾在 KIT 的计算机视觉与人机交互实验室（CV:HCI）和测量与控制研究所（MRT），以及湖南大学 InSAI Lab 担任研究助理。研究兴趣包括语义分割、视觉-语言导航与多模态大语言模型。',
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
    'papers.firstTag': '一作',

    'news.title': '近况',
    'news.subtitle': '最近更新。',

    'edu.title': '教育与经历',

    'home.contact': '联系',
    'home.contact.lead': '关于研究、合作或任何无障碍相关的话题，都欢迎联系我。',

    'research.eyebrow': 'Publications',
    'research.title': '论文发表',
    'research.desc': '已发表和进行中的工作。',
    'research.empty': '论文正在整理中，稍后会发布在这里。',
    'research.empty.hint': '想了解我的研究背景，可以看看',
    'research.about': '关于',
    'research.page': '论文',
    'research.code': '代码',
    'research.featured': '代表作',

    'blog.eyebrow': 'Blog',
    'blog.title': '博客',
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
      '湖南大学博士在读，导师为张嘉明教授。研究兴趣包括语义分割、视觉-语言导航与多模态大语言模型。',
    'about.now': '现在',
    'about.now.p1': '在湖南大学 InSAI Lab 读博，导师是张嘉明教授。',
    'about.now.p2':
      '我相信「可复现」比「效果好」更重要，相信 baseline 跑通了才配谈创新，也相信一个能讲清楚的简单方法胜过一个讲不清楚的复杂模型。',
    'about.interests': '研究兴趣',
    'about.education': '教育与经历',
    'about.selected': '代表性论文',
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
    'nav.research': 'Publikationen',
    'nav.blog': 'Blog',
    'nav.about': 'Über mich',

    'site.skip': 'Zum Inhalt springen',
    'site.theme': 'Design umschalten',
    'site.lang': 'Sprache ändern',
    'site.rss': 'RSS',

    'hero.greeting': 'Hallo, ich bin',
    'hero.role': 'Doktorand an der Hunan University',
    'hero.bio':
      'Ich bin Doktorand am InSAI Lab der Hunan University, betreut von Prof. Jiaming Zhang. Meinen B.Eng. in Mechatronik erwarb ich 2019 am Harbin Institute of Technology (HIT), China, meinen M.Sc. in Mechatronik und Informationstechnik 2024 am Karlsruhe Institute of Technology (KIT). Zuvor war ich als wissenschaftliche Hilfskraft am Computer Vision for Human-Computer Interaction (CV:HCI) Lab und am Institut für Mess- und Regelungstechnik (MRT) am KIT sowie am InSAI Lab der Hunan University tätig. Meine Forschungsschwerpunkte sind semantische Segmentierung, Vision-Language Navigation und multimodale große Sprachmodelle.',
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
    'papers.firstTag': 'Erstautor',

    'news.title': 'Neuigkeiten',
    'news.subtitle': 'Aktuelle Meldungen.',

    'edu.title': 'Ausbildung & Werdegang',

    'home.contact': 'Kontakt',
    'home.contact.lead':
      'Ich freue mich über Austausch zu Forschung, Kooperationen oder Barrierefreiheit.',

    'research.eyebrow': 'Publications',
    'research.title': 'Publikationen',
    'research.desc': 'Veröffentlichte und laufende Arbeiten.',
    'research.empty': 'Die Arbeiten werden derzeit zusammengestellt.',
    'research.empty.hint': 'Hintergrundinformationen stehen auf der',
    'research.about': 'Über-mich-Seite',
    'research.page': 'Paper',
    'research.code': 'Code',
    'research.featured': 'Ausgewählt',

    'blog.eyebrow': 'Blog',
    'blog.title': 'Blog',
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
      'Doktorand an der Hunan University, betreut von Prof. Jiaming Zhang. Meine Schwerpunkte sind semantische Segmentierung, Vision-Language Navigation und multimodale große Sprachmodelle.',
    'about.now': 'Aktuell',
    'about.now.p1':
      'Doktorand am InSAI Lab der Hunan University, betreut von Prof. Jiaming Zhang.',
    'about.now.p2':
      'Reproduzierbarkeit ist mir wichtiger als eine gute Zahl: Erst muss die Baseline laufen, dann lässt sich über Neuheit sprechen.',
    'about.interests': 'Interessen',
    'about.education': 'Ausbildung & Werdegang',
    'about.selected': 'Ausgewählte Publikationen',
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
