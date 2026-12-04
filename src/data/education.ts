import type { Lang } from '../i18n/ui';

/**
 * 一条时间线条目。
 * 第一行：机构名（加粗）+ 右侧时间
 * 第二行：角色 / 学位 · 所在地（带定位图标）
 * 第三行：补充说明（可选）
 */
export interface TimelineEntry {
  /** 起止时间，按语言区分（'Since 2026' / '2026 至今'） */
  period: Record<Lang, string>;
  /** 机构名（加粗显示），按语言区分 */
  org: Record<Lang, string>;
  /** 学位 / 职位 / 角色 */
  role: Record<Lang, string>;
  /** 专业、方向等补充信息，可省略 */
  field?: Record<Lang, string>;
  /** 所在地：仅国家 */
  location?: Record<Lang, string>;
  /** 关联实验室，用于在角色后附官网链接 */
  lab?: { name: string; href: string };
  /** 高亮当前阶段 */
  current?: boolean;
}

const CN: Record<Lang, string> = { en: 'China', zh: '中国', de: 'China' };
const DE: Record<Lang, string> = { en: 'Germany', zh: '德国', de: 'Deutschland' };

export const education: TimelineEntry[] = [
  {
    period: { en: 'Since 2026', zh: '2026 至今', de: 'Seit 2026' },
    org: {
      en: 'Hunan University',
      zh: '湖南大学',
      de: 'Hunan-Universität',
    },
    role: { en: 'Ph.D. Student', zh: '博士在读', de: 'Doktorand' },
    field: {
      en: 'Embodied AI and Accessibility',
      zh: '具身智能与无障碍技术',
      de: 'Embodied AI und Barrierefreiheit',
    },
    lab: { name: 'InSAI Lab', href: 'https://insailab.org/' },
    location: CN,
    current: true,
  },
  {
    period: { en: '2021 – 2024', zh: '2021 – 2024', de: '2021 – 2024' },
    org: {
      en: 'Karlsruhe Institute of Technology',
      zh: '卡尔斯鲁厄理工学院',
      de: 'Karlsruher Institut für Technologie',
    },
    role: { en: 'M.Sc.', zh: '硕士', de: 'M.Sc.' },
    field: {
      en: 'Mechatronics and Information Technology',
      zh: '机电与信息技术',
      de: 'Mechatronik und Informationstechnik',
    },
    location: DE,
  },
  {
    period: { en: '2015 – 2019', zh: '2015 – 2019', de: '2015 – 2019' },
    org: {
      en: 'Harbin Institute of Technology',
      zh: '哈尔滨工业大学',
      de: 'Polytechnische Universität Harbin',
    },
    role: { en: 'B.Eng.', zh: '本科', de: 'B.Eng.' },
    field: {
      en: 'Mechatronics Engineering',
      zh: '机械电子工程',
      de: 'Mechatronik',
    },
    location: CN,
  },
];

/**
 * 工作 / 研究经历。
 * 顺序按时间倒序（最近的在前）。
 * TODO: 三段 RA 的起止时间待补充。
 */
export const experience: TimelineEntry[] = [
  {
    period: { en: '2025 – 2026', zh: '2025 – 2026', de: '2025 – 2026' },
    org: {
      en: 'Hunan University',
      zh: '湖南大学',
      de: 'Hunan-Universität',
    },
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
    lab: { name: 'InSAI Lab', href: 'https://insailab.org/' },
    location: CN,
  },
  {
    period: { en: '2025 – 2025', zh: '2025 – 2025', de: '2025 – 2025' },
    org: {
      en: 'Karlsruhe Institute of Technology',
      zh: '卡尔斯鲁厄理工学院',
      de: 'Karlsruher Institut für Technologie',
    },
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
    lab: { name: 'MRT', href: 'https://www.mrt.kit.edu/english/index.php' },
    location: DE,
  },
  {
    period: { en: '2024 – 2025', zh: '2024 – 2025', de: '2024 – 2025' },
    org: {
      en: 'Karlsruhe Institute of Technology',
      zh: '卡尔斯鲁厄理工学院',
      de: 'Karlsruher Institut für Technologie',
    },
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
    lab: { name: 'cv:hci', href: 'https://cvhci.iar.kit.edu/' },
    location: DE,
  },
  {
    period: { en: '2016 – 2018', zh: '2016 – 2018', de: '2016 – 2018' },
    org: {
      en: 'Harbin Institute of Technology',
      zh: '哈尔滨工业大学',
      de: 'Polytechnische Universität Harbin',
    },
    role: {
      en: 'HIT Racing Team (HRT)',
      zh: 'HIT Racing Team (HRT)',
      de: 'HIT Racing Team (HRT)',
    },
    field: {
      en: 'Formula Student China (FSC)',
      zh: '中国大学生方程式大赛（FSC）',
      de: 'Formula Student China (FSC)',
    },
    location: CN,
  },
];
