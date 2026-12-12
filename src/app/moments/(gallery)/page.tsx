import { type Metadata } from 'next';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { getAllMoments } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '随手拍', icons: getEmojiFavicon('📷') };

export default async function PhotosPage() {
  const allPhotos = await getAllMoments();

  return (
    <>
      <PageHero title="随手拍" after={`这里有 ${allPhotos.length} 个值得回忆的瞬间。`} />
      <PhotoGrid photos={allPhotos} />
    </>
  );
}
