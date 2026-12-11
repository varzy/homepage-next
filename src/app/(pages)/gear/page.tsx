import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import MdxRenderer from '@/components/MdxRenderer';
import { getPageWithContent } from '@/loaders/pages-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: `器用`, icons: getEmojiFavicon('⚙️') };

export default async function Readme() {
  const postWithContent = await getPageWithContent('gear');
  if (!postWithContent) notFound();

  return <MdxRenderer source={postWithContent.content} />;
}
