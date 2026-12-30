export type ProjectCategory = 'AI & LLMs' | 'Data Engineering' | 'Open Source' | 'Archive';

export interface CategoryStyle {
  badge: string;
  dot: string;
}

export const categoryStyles: Record<ProjectCategory, CategoryStyle> = {
  'AI & LLMs': {
    badge: 'bg-[#9A4A35]/10 text-[#8B402D] dark:bg-[#DF8A72]/15 dark:text-[#E59E89]',
    dot: 'bg-[#9A4A35] dark:bg-[#E59E89]',
  },
  'Data Engineering': {
    badge: 'bg-[#265445]/10 text-[#265445] dark:bg-[#6ca68e]/15 dark:text-[#6ca68e]',
    dot: 'bg-[#265445] dark:bg-[#6ca68e]',
  },
  'Open Source': {
    badge: 'bg-[#2D5278]/10 text-[#2B4E72] dark:bg-[#7CA4CE]/15 dark:text-[#8FB4DA]',
    dot: 'bg-[#2D5278] dark:bg-[#8FB4DA]',
  },
  Archive: {
    badge: 'bg-[#6B675E]/10 text-[#5C5850] dark:bg-[#A39F95]/15 dark:text-[#B2AEA4]',
    dot: 'bg-[#6B675E] dark:bg-[#B2AEA4]',
  },
};
