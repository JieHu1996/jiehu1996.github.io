/**
 * 实验室 / 研究组的展示信息与官网链接。
 * 自我介绍与经历条目都从这里取，改一处即可全站生效。
 */
export interface Lab {
  /** 页面显示的名称 */
  name: string;
  href: string;
}

export const labs = {
  insai: {
    name: 'InSAI Lab',
    href: 'https://insailab.org/',
  },
  cvhci: {
    name: 'cv:hci',
    href: 'https://cvhci.iar.kit.edu/',
  },
  mrt: {
    name: 'MRT',
    href: 'https://www.mrt.kit.edu/english/index.php',
  },
} as const satisfies Record<string, Lab>;
