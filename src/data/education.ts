import type { Lang } from '../i18n/ui';

export interface EducationEntry {
  period: string;
  /** 学位 / 职位，按语言 */
  title: Record<Lang, string>;
  org: string;
  orgDetail?: string;
  /** 导师、方向等补充说明 */
  detail?: Record<Lang, string>;
  /** 高亮当前阶段 */
  current?: boolean;
}

export const education: EducationEntry[] = [
  {
    period: '2026 — present',
    title: {
      en: 'PhD',
      zh: '博士在读',
      de: 'Promotion',
    },
    org: 'InSAI Lab, Hunan University',
    detail: {
      en: 'Advised by Prof. Jiaming Zhang. Embodied AI and accessibility.',
      zh: '导师：张嘉明教授。研究方向为具身智能与无障碍技术。',
      de: 'Betreut von Prof. Jiaming Zhang. Embodied AI und Barrierefreiheit.',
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
    org: 'KIT & Hunan University',
    orgDetail: 'cv:hci · MRT · InSAI Lab',
    detail: {
      en: 'Computer Vision for Human-Computer Interaction Lab (cv:hci) and Institute of Measurement and Control Systems (MRT) at KIT, then InSAI Lab at Hunan University.',
      zh: '先后在 KIT 的 cv:hci（Computer Vision for Human-Computer Interaction Lab）、MRT（Institute of Measurement and Control Systems）以及湖南大学 InSAI Lab 担任研究助理。',
      de: 'Computer Vision for Human-Computer Interaction Lab (cv:hci) und Institut für Mess- und Regelungstechnik (MRT) am KIT, danach InSAI Lab an der Hunan University.',
    },
  },
  {
    period: '2021 — 2024',
    title: {
      en: 'MSc',
      zh: '硕士',
      de: 'Master',
    },
    org: 'Karlsruhe Institute of Technology (KIT)',
    detail: {
      en: 'Supervised by Prof. Rainer Stiefelhagen and Prof. Jiaming Zhang.',
      zh: '导师：Rainer Stiefelhagen 教授与张嘉明教授。',
      de: 'Betreut von Prof. Rainer Stiefelhagen und Prof. Jiaming Zhang.',
    },
  },
  {
    period: '2015 — 2019',
    title: {
      en: 'BEng',
      zh: '本科',
      de: 'Bachelor',
    },
    org: 'Harbin Institute of Technology (HIT)',
    detail: {
      en: '',
      zh: '',
      de: '',
    },
  },
];
