import type { Lang } from '../i18n/ui';

export interface EducationEntry {
  period: string;
  /** 学位 / 职位，按语言 */
  title: Record<Lang, string>;
  /** 机构名（首都大写加粗显示） */
  org: string;
  /** 补充说明，如导师、细分方向 */
  detail?: Record<Lang, string>;
  /** 同一段经历下的多个地点，每个渲染成一行 */
  places?: { org: string; detail?: Record<Lang, string> }[];
  /** 高亮当前阶段 */
  current?: boolean;
}

export const education: EducationEntry[] = [
  {
    period: '2026 — present',
    title: { en: 'PhD', zh: '博士在读', de: 'Promotion' },
    org: 'InSAI Lab, Hunan University',
    detail: {
      en: 'Advised by Prof. Jiaming Zhang.',
      zh: '导师：张嘉明教授。',
      de: 'Betreut von Prof. Jiaming Zhang.',
    },
    current: true,
  },
  {
    period: '2024 — 2026',
    title: {
      en: 'Research Assistant',
      zh: '研究助理',
      de: 'Wissenschaftliche Hilfskraft',
    },
    org: 'KIT · Hunan University',
    places: [
      {
        org: 'Computer Vision for Human-Computer Interaction Lab (CV:HCI), KIT',
      },
      {
        org: 'Institute of Measurement and Control Systems (MRT), KIT',
      },
      {
        org: 'InSAI Lab, Hunan University',
      },
    ],
  },
  {
    period: '2021 — 2024',
    title: { en: 'MSc', zh: '硕士', de: 'Master' },
    org: 'Karlsruhe Institute of Technology (KIT)',
    detail: {
      en: 'Mechatronics and Information Technology. Supervised by Prof. Rainer Stiefelhagen and Prof. Jiaming Zhang.',
      zh: '机电与信息技术专业。导师：Rainer Stiefelhagen 教授与张嘉明教授。',
      de: 'Mechatronik und Informationstechnik. Betreut von Prof. Rainer Stiefelhagen und Prof. Jiaming Zhang.',
    },
  },
  {
    period: '2015 — 2019',
    title: { en: 'BEng', zh: '本科', de: 'Bachelor' },
    org: 'Harbin Institute of Technology (HIT)',
    detail: {
      en: 'Mechatronics Engineering.',
      zh: '机械电子工程专业。',
      de: 'Mechatronik.',
    },
  },
];
