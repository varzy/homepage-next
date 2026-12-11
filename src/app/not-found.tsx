import { Metadata } from 'next';
import Link from 'next/link';
import Prose from '@/components/Prose';
import SiteShell from '@/components/SiteShell';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '404', icons: getEmojiFavicon('😵') };

/** 全站 404：未匹配的 URL（out/404.html）以及没有就近 not-found 的路由组内的 notFound() */
export default function NotFound() {
  return (
    <SiteShell>
      <Prose>
        <h1>404 Not Found.</h1>
        <Link href="/">Back to /</Link>
      </Prose>
    </SiteShell>
  );
}
