import { IBM_Plex_Mono, Noto_Sans_SC } from 'next/font/google';

export const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  preload: false,
  variable: '--font-noto-sans-sc',
});

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  preload: false,
  variable: '--font-ibm-plex-mono',
});
