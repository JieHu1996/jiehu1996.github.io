import type { Lang } from '../i18n/ui';

/** 一条时间线条目。学校/机构名加粗，其余为普通文本。 */
export interface TimelineEntry {
  /** 起止时间，如 'Since 2026'、'2020 – 2022' */
  period: string;
  /** 机构名（加粗显示） */
  org: string;
  /** 学位 / 职位 / 角色 */
  role: Record<Lang, string>;
  /** 专业、方向等补充信息，可省略 */
  field?: Record<Lang, string>;
  /** 高亮当前阶段（显示圆点） */
  current?: boolean;
}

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
  },
];

export const experience: TimelineEntry[] = [
  {
    period: '2024 – 2026',
    org: 'KIT · CV:HCI',
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
  },
  {
    period: '2024 – 2026',
    org: 'KIT · MRT',
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
  },
  {
    period: '2024 – 2026',
    org: 'Hunan University · InSAI Lab',
    role: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
  },
  {
    period: '2016 – 2018',
    org: 'HIT Racing Team (HRT)',
    role: {
      en: 'Formula Student China',
      zh: '中国大学生方程式大赛',
      de: 'Formula Student China',
    },
    field: {
      en: 'Harbin Institute of Technology',
      zh: '哈尔滨工业大学',
      de: 'Harbin Institute of Technology',
    },
  },
];
