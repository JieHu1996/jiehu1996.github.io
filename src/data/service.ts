import type { Lang } from '../i18n/ui';

/** 审稿服务的期刊 / 会议 */
export interface ReviewVenue {
  /** 简称，如 'RA-L' */
  abbr: string;
  /** 全称，可选 */
  full?: string;
  /** 角色：审稿人 / 副主编等 */
  role: Record<Lang, string>;
}

export const reviewing: ReviewVenue[] = [
  {
    abbr: 'RA-L',
    full: 'IEEE Robotics and Automation Letters',
    role: { en: 'Reviewer', zh: '审稿人', de: 'Gutachter' },
  },
  {
    abbr: 'ACCV',
    full: 'Asian Conference on Computer Vision',
    role: { en: 'Reviewer', zh: '审稿人', de: 'Gutachter' },
  },
  {
    abbr: 'ICLR',
    full: 'International Conference on Learning Representations',
    role: { en: 'Reviewer', zh: '审稿人', de: 'Gutachter' },
  },
  {
    abbr: 'NeurIPS',
    full: 'Conference on Neural Information Processing Systems',
    role: { en: 'Reviewer', zh: '审稿人', de: 'Gutachter' },
  },
];

/** 组织工作：workshop 联合主席、web chair 等 */
export interface OrganizingRole {
  /** 年份，用于排序 */
  year: number;
  /** 职位，如 'Co-Organizer' */
  role: Record<Lang, string>;
  /** workshop / 会议名称 */
  event: string;
  /** 所属会议，如 '@ CoRL 2025' */
  venue: string;
  href?: string;
}

export const organizing: OrganizingRole[] = [
  {
    year: 2027,
    role: { en: 'Web Chair', zh: '网站主席', de: 'Web Chair' },
    event: 'UbiComp/ISWC 2027',
    venue: 'ACM International Joint Conference on Pervasive and Ubiquitous Computing',
    href: 'https://www.ubicomp.org/ubicomp-iswc-2027/',
  },
  {
    year: 2026,
    role: { en: 'Co-Organizer', zh: '联合组织者', de: 'Mitorganisator' },
    event: 'Assistive Agents for All (AAA) Workshop',
    venue: '@ UbiComp/ISWC 2026',
    href: 'https://insailab.org/ubicomp2026-aaa-workshop/',
  },
  {
    year: 2025,
    role: { en: 'Co-Organizer', zh: '联合组织者', de: 'Mitorganisator' },
    event: 'Intelligent Cobodied Assistance and Robotic Empowerment (iCARE) Workshop',
    venue: '@ CoRL 2025',
    href: 'https://insailab.org/icare/',
  },
];
