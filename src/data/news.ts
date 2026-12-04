import type { Lang } from '../i18n/ui';

export type LocalizedText = string | Partial<Record<Lang, string>>;

export interface NewsItem {
  /** YYYY-MM */
  date: string;
  text: LocalizedText;
  /** 只把论文名做成链接，不是整段可点 */
  primaryLink?: { label: string; href: string };
  /** 显示强调圆点 */
  highlight?: boolean;
}

export const news: NewsItem[] = [
  {
    date: '2026-11',
    text: {
      en: ' has been accepted to NeurIPS 2026.',
      zh: ' 已被 NeurIPS 2026 接收。',
      de: ' wurde bei NeurIPS 2026 angenommen.',
    },
    primaryLink: { label: 'VLAN', href: 'https://arxiv.org/abs/2611.18346' },
    highlight: true,
  },
  {
    date: '2026-07',
    text: {
      en: ' has been published in IEEE TPAMI.',
      zh: ' 已发表于 IEEE TPAMI。',
      de: ' wurde in IEEE TPAMI veröffentlicht.',
    },
    primaryLink: {
      label: 'OneBEV++',
      href: 'https://doi.org/10.1109/TPAMI.2026.3719109',
    },
    highlight: true,
  },
  {
    date: '2026-11',
    text: {
      en: ' has been accepted to NeurIPS 2026.',
      zh: ' 已被 NeurIPS 2026 接收。',
      de: ' wurde bei NeurIPS 2026 angenommen.',
    },
    primaryLink: { label: 'OccStress', href: 'https://arxiv.org/abs/2512.15621' },
    highlight: true,
  },
  {
    date: '2026-05',
    text: {
      en: ' has been accepted to ICML 2026 as a Spotlight paper.',
      zh: ' 被 ICML 2026 接收，并获评 Spotlight 论文。',
      de: ' wurde als Spotlight-Beitrag bei der ICML 2026 angenommen.',
    },
    primaryLink: {
      label: 'Position: Assistive Agents Need Accessibility Alignment',
      href: 'https://arxiv.org/abs/2605.13579',
    },
    highlight: true,
  },
];
