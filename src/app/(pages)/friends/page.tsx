import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import GiscusComment from '@/components/GiscusComment';
import MdxRenderer from '@/components/MdxRenderer';
import { getPageWithContent } from '@/loaders/pages-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: `往来`, icons: getEmojiFavicon('🎐') };

export default async function Friends() {
  const postWithContent = await getPageWithContent('friends');
  if (!postWithContent) notFound();

  return (
    <>
      <MdxRenderer source={postWithContent.content + `\n## 留言板`} />
      <GiscusComment />
    </>
  );
}
