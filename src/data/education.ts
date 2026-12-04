import type { Lang } from '../i18n/ui';

/**
 * 一条时间线条目。
 * 第一行：机构名（加粗）+ 右侧时间
 * 第二行：角色 / 学位 · 所在地（带定位图标）
 * 第三行：补充说明（可选）
 */
export interface TimelineEntry {
  /** 起止时间，如 'Since 2026'、'2021 – 2024' */
  period: string;
  /** 机构名（加粗显示） */
  org: string;
  /** 学位 / 职位 / 角色 */
  role: Record<Lang, string>;
  /** 专业、方向等补充信息，可省略 */
  field?: Record<Lang, string>;
  /** 所在地：城市 + 国家 */
  location?: { city: Record<Lang, string>; country: Record<Lang, string> };
  /** 高亮当前阶段 */
  current?: boolean;
}

const CN = {
  city: { en: 'Changsha', zh: '长沙', de: 'Changsha' },
  country: { en: 'China', zh: '中国', de: 'China' },
};
const CN_HARBIN = {
  city: { en: 'Harbin', zh: '哈尔滨', de: 'Harbin' },
  country: { en: 'China', zh: '中国', de: 'China' },
};
const DE = {
  city: { en: 'Karlsruhe', zh: '卡尔斯鲁厄', de: 'Karlsruhe' },
  country: { en: 'Germany', zh: '德国', de: 'Deutschland' },
};

export const education: TimelineEntry[] = [
  {
    period: 'Since 2026',
    org: 'Hunan University',
    role: { en: 'Ph.D. Student', zh: '博士在读', de: 'Doktorand' },
    field: {
      en: 'InSAI Lab · Embodied AI and Accessibility',
      zh: 'InSAI Lab · 具身智能与无障碍技术',
      de: 'InSAI Lab · Embodied AI und Barrierefreiheit',
    },
    location: CN,
    current: true,
  },
  {
    period: '2021 – 2024',
    org: 'Karlsruhe Institute of Technology',
    role: { en: 'M.Sc.', zh: '硕士', de: 'M.Sc.' },
    field: {
      en: 'Mechatronics and Information Technology',
      zh: '机电与信息技术',
      de: 'Mechatronik und Informationstechnik',
    },
    location: DE,
  },
  {
    period: '2015 – 2019',
    org: 'Harbin Institute of Technology',
    role: { en: 'B.Eng.', zh: '本科', de: 'B.Eng.' },
    field: {
      en: 'Mechatronics Engineering',
      zh: '机械电子工程',
      de: 'Mechatronik',
    },
    location: CN_HARBIN,
  },
];

/**
 * 工作 / 研究经历。
 * 顺序按时间倒序（最近的在前）。
 * TODO: 三段 RA 的起止时间待补充。
 */
export const experience: TimelineEntry[] = [
  {
    period: '2025 – 2026',
    org: 'Hunan University',
    role: {
      en: 'Research Assistant · InSAI Lab',
      zh: '研究助理 · InSAI Lab',
      de: 'Wissenschaftliche Hilfskraft · InSAI Lab',
    },
    location: CN,
  },
  {
    period: '2025',
    org: 'Karlsruhe Institute of Technology',
    role: {
      en: 'Research Assistant · MRT Lab',
      zh: '研究助理 · MRT 实验室',
      de: 'Wissenschaftliche Hilfskraft · MRT',
    },
    location: DE,
  },
  {
    period: '2024 – 2025',
    org: 'Karlsruhe Institute of Technology',
    role: {
      en: 'Research Assistant · cv:hci Lab',
      zh: '研究助理 · cv:hci 实验室',
      de: 'Wissenschaftliche Hilfskraft · cv:hci',
    },
    location: DE,
  },
  {
    period: '2016 – 2018',
    org: 'Harbin Institute of Technology',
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
    location: CN_HARBIN,
  },
];
