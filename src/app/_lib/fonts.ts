import { Jost, Noto_Serif_SC } from 'next/font/google';

export const jostSans = Jost({
  subsets: ['latin'],
  fallback: [
    'PingFang SC',
    'Hiragino Sans GB',
    'Noto Sans CJK SC',
    'Microsoft YaHei',
    'sans-serif',
  ],
});

export const notoSerifSans = Noto_Serif_SC({
  subsets: ['latin'],
  fallback: ['ui-serif', 'system-ui', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
});
