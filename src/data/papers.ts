/**
 * 论文列表。
 *
 * status 决定归到哪个区域：
 *   'published' → Accepted / Published（会议或期刊已接收）
 *   'preprint'  → Preprints（仅 arXiv，尚未接收）
 *
 * isFirstAuthor 决定归到 "First-author" 还是 "Co-authored"。
 *
 * 有译文需求时可在对应字段加 { zh: '...', de: '...' }，
 * 缺省则回落到英文。
 */
export type PaperStatus = 'published' | 'preprint';

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  /** 会议/期刊简称，如 'ICML 2026'；preprint 填 'arXiv' */
  venue: string;
  venueFull?: string;
  year: number;
  status: PaperStatus;
  isFirstAuthor: boolean;
  arxiv?: string;
  code?: string;
  dataset?: string;
  project?: string;
  /** 附加说明，如 "Oral"、"Spotlight"、track 名称 */
  note?: string;
}

export const papers: Paper[] = [
  {
    id: 'vlan',
    title: 'VLAN: Vision-Language Accessible Navigation',
    authors: [
      'Jie Hu',
      'Yu Zheng',
      'Wenzhi Wu',
      'Weixing Feng',
      'Cunlei Cheng',
      'Jiaming Zhang',
    ],
    venue: 'NeurIPS 2026',
    venueFull: 'NeurIPS 2026 — Datasets & Benchmarks Track',
    year: 2026,
    status: 'published',
    isFirstAuthor: true,
    arxiv: 'https://arxiv.org/abs/2611.18346',
    code: 'https://github.com/InSAI-Lab/VLAN',
    dataset: 'https://huggingface.co/datasets/InSAI-Lab/VLAN',
  },
  {
    id: 'icml-position',
    title: 'Position: Assistive Agents Need Accessibility Alignment',
    authors: ['Jie Hu', 'Changyuan Yan', 'Yu Zheng', 'Ziqian Wang', 'Jiaming Zhang'],
    venue: 'ICML 2026',
    venueFull: 'ICML 2026 — Position Paper',
    year: 2026,
    status: 'published',
    isFirstAuthor: true,
    arxiv: 'https://arxiv.org/abs/2605.13579',
  },
  {
    id: 'deformable-mamba',
    title: 'Deformable Mamba for Wide Field of View Segmentation',
    authors: [
      'Jie Hu',
      'Junwei Zheng',
      'Jiale Wei',
      'Jiaming Zhang',
      'Rainer Stiefelhagen',
    ],
    venue: 'arXiv',
    year: 2025,
    status: 'preprint',
    isFirstAuthor: true,
    arxiv: 'https://arxiv.org/abs/2411.16481',
    code: 'https://github.com/JieHu1996/DeformableMamba',
  },
  {
    id: 'occstress',
    title: 'OccStress: Stress-Testing the 4D Occupancy Forecasting Chain',
    authors: [
      'Yu Zheng',
      'Jie Hu',
      'Jiaqi Xiong',
      'Ruiping Liu',
      'Junwei Zheng',
      'Kailun Yang',
      'Jiaming Zhang',
    ],
    venue: 'NeurIPS 2026',
    year: 2026,
    status: 'published',
    isFirstAuthor: false,
    arxiv: 'https://arxiv.org/abs/2512.15621',
  },
];
