import { IBM_Plex_Mono, Noto_Sans_SC } from 'next/font/google';

export const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-noto-sans-sc',
  fallback: ['PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
});

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-plex-mono',
  fallback: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
});
