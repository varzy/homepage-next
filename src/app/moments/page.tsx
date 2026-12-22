import { type Metadata } from 'next';
import PhotosByYear from '@/app/moments/_components/PhotosByYear';
import PageHero from '@/components/PageHero';
import { getAllMoments } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '随手拍', icons: getEmojiFavicon('📷') };

export default async function PhotosPage() {
  const allPhotos = await getAllMoments();

  return (
    <>
      <PageHero title="随手拍" after={`这里有 ${allPhotos.length} 个值得回忆的瞬间。`} />
      <PhotosByYear photos={allPhotos} />
    </>
  );
}
