import { Analytics } from '@vercel/analytics/next';
import '../styles/main.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import clsx from 'clsx';
import type { Metadata } from 'next';
import LightboxProvider from '@/app/_components/LightboxProvider';
import { SITE_CONFIG } from '@/site.config';
import { getEmojiFavicon } from '@/utils/favicon';
import { notoSansSC, plexMono } from './_lib/fonts';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { default: SITE_CONFIG.title, template: `%s - ${SITE_CONFIG.title}` },
  keywords: SITE_CONFIG.keywords,
  description: SITE_CONFIG.description,
  icons: getEmojiFavicon('👻'),
  alternates: { types: { 'application/rss+xml': `${SITE_CONFIG.siteUrl}/rss.xml` } },
  other: { rss: `${SITE_CONFIG.siteUrl}/rss.xml` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={SITE_CONFIG.lang}
      className={clsx(
        notoSansSC.variable,
        plexMono.variable,
        'text-ink [&_img]:user-select-none scroll-smooth font-sans antialiased focus:scroll-auto ',
      )}
      data-scroll-behavior="smooth"
    >
      <body className="bg-background tracking-wide">
        <LightboxProvider>{children}</LightboxProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
