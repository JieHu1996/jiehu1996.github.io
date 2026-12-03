import type { Lang } from '../i18n/ui';

export type LocalizedText = string | Partial<Record<Lang, string>>;

export interface NewsItem {
  /** YYYY-MM */
  date: string;
  text: LocalizedText;
  /** 只把论文名做成链接，不是整段可点 */
  primaryLink?: { label: string; href: string };
  /** 位于标题之后、可用于补充的次要链接 */
  highlight?: boolean;
}

export const news: NewsItem[] = [
  {
    date: '2026-11',
    text: {
      en: ' got accepted to NeurIPS 2026.',
      zh: ' 被 NeurIPS 2026 接收。',
      de: ' wurde bei NeurIPS 2026 angenommen.',
    },
    primaryLink: { label: 'VLAN', href: 'https://arxiv.org/abs/2611.18346' },
    highlight: true,
  },
  {
    date: '2026-10',
    text: {
      en: ' got accepted to IEEE TPAMI.',
      zh: ' 被 IEEE TPAMI 接收。',
      de: ' wurde bei IEEE TPAMI angenommen.',
    },
    primaryLink: {
      label: 'OneBEV++',
      href: 'https://doi.org/10.1109/TPAMI.2026.3719109',
    },
    highlight: true,
  },
  {
    date: '2026-05',
    text: {
      en: ' got accepted to ICML 2026.',
      zh: ' 被 ICML 2026 接收。',
      de: ' wurde bei ICML 2026 angenommen.',
    },
    primaryLink: {
      label: 'Position: Assistive Agents Need Accessibility Alignment',
      href: 'https://arxiv.org/abs/2605.13579',
    },
    highlight: true,
  },
  {
    date: '2026-09',
    text: {
      en: ' got accepted to NeurIPS 2026.',
      zh: ' 被 NeurIPS 2026 接收。',
      de: ' wurde bei NeurIPS 2026 angenommen.',
    },
    primaryLink: { label: 'OccStress', href: 'https://arxiv.org/abs/2512.15621' },
  },
];
