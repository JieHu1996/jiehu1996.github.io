/**
 * 近况 / News。按 date 倒序显示，最新的在最上面。
 *
 * text 支持多语言：{ zh: '...', de: '...' }，缺省回落英文。
 */
export type LocalizedText = string | Partial<Record<'en' | 'zh' | 'de', string>>;

export interface NewsItem {
  /** YYYY-MM */
  date: string;
  text: LocalizedText;
  /** 可选：点进去的链接 */
  href?: string;
  /** 高亮成强调色，用于庆祝性消息 */
  highlight?: boolean;
}

export const news: NewsItem[] = [
  {
    date: '2026-11',
    text: {
      en: 'VLAN got accepted to NeurIPS 2026 (Datasets & Benchmarks Track). Dataset and code are released.',
      zh: 'VLAN 被 NeurIPS 2026（Datasets & Benchmarks Track）接收，数据集与代码已公开。',
      de: 'VLAN wurde bei NeurIPS 2026 (Datasets & Benchmarks Track) angenommen. Datensatz und Code sind veröffentlicht.',
    },
    href: 'https://arxiv.org/abs/2611.18346',
    highlight: true,
  },
  {
    date: '2026-05',
    text: {
      en: '“Assistive Agents Need Accessibility Alignment” accepted as a position paper at ICML 2026.',
      zh: '《Assistive Agents Need Accessibility Alignment》作为 position paper 被 ICML 2026 接收。',
      de: '„Assistive Agents Need Accessibility Alignment“ wurde als Position Paper bei der ICML 2026 angenommen.',
    },
    href: 'https://arxiv.org/abs/2605.13579',
    highlight: true,
  },
  {
    date: '2026-01',
    text: {
      en: 'Started my PhD at InSAI Lab, Hunan University, advised by Prof. Jiaming Zhang.',
      zh: '开始在湖南大学 InSAI Lab 攻读博士，导师为张佳明教授。',
      de: 'Promotion am InSAI Lab der Hunan University begonnen, betreut von Prof. Jiaming Zhang.',
    },
  },
];
