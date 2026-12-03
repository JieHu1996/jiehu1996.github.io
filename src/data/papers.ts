/**
 * 论文列表。
 *
 * status 决定归到哪个区域：
 *   'published' → 已接收 / 已发表（会议或期刊）
 *   'preprint'  → 仅 arXiv，尚未接收
 *
 * isFirstAuthor 决定归到 "First-author" 还是 "Co-authored"。
 */
export type PaperStatus = 'published' | 'preprint';

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  /** 会议/期刊简称，如 'NeurIPS 2026'、'IEEE TPAMI'；preprint 填 'arXiv' */
  venue: string;
  year: number;
  status: PaperStatus;
  isFirstAuthor: boolean;
  arxiv?: string;
  code?: string;
  dataset?: string;
  project?: string;
  /** 附加说明，如 'Oral'、'Spotlight' */
  note?: string;
  /** DOI 或出版社链接 */
  doi?: string;
}

export const papers: Paper[] = [
  // ---------- 第一作者 ----------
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
    year: 2026,
    status: 'published',
    isFirstAuthor: true,
    arxiv: 'https://arxiv.org/abs/2605.13579',
    note: 'Spotlight',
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

  // ---------- 合作论文 ----------
  {
    id: 'onebev-plus-plus',
    title:
      "OneBEV++: Towards Unifying Bird's-Eye-View Semantic Mapping with Panoramas",
    authors: [
      'Jiale Wei',
      'Zhifeng Teng',
      'Fei Teng',
      'Junwei Zheng',
      'Ruiping Liu',
      'Yufan Chen',
      'Jie Hu',
      'Kailun Yang',
      'Jiaming Zhang',
      'Rainer Stiefelhagen',
    ],
    venue: 'IEEE TPAMI',
    year: 2026,
    status: 'published',
    isFirstAuthor: false,
    doi: 'https://doi.org/10.1109/TPAMI.2026.3719109',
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
  {
    id: 'onebev',
    title: "OneBEV: Using One Panoramic Image for Bird's-Eye-View Semantic Mapping",
    authors: [
      'Jiale Wei',
      'Junwei Zheng',
      'Ruiping Liu',
      'Jie Hu',
      'Jiaming Zhang',
      'Rainer Stiefelhagen',
    ],
    venue: 'ACCV 2024',
    year: 2024,
    status: 'published',
    isFirstAuthor: false,
    arxiv: 'https://arxiv.org/abs/2409.13912',
  },
  {
    id: 'biharmonic',
    title: 'Learning-Based Biharmonic Augmentation for Point Cloud Classification',
    authors: ['Jiacheng Wei', 'Guosheng Lin', 'Henghui Ding', 'Jie Hu', 'Kim-Hui Yap'],
    venue: 'arXiv',
    year: 2023,
    status: 'preprint',
    isFirstAuthor: false,
    arxiv: 'https://arxiv.org/abs/2311.06070',
  },
];
