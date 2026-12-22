import { type Metadata } from 'next';
import PhotosByYear from '@/app/moments/_components/PhotosByYear';
import PageHero from '@/components/PageHero';
import { getFavoriteMoments } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '最爱', icons: getEmojiFavicon('❤️') };

export default async function FavoritesPage() {
  const favoritePhotos = await getFavoriteMoments();

  return (
    <>
      <PageHero title="最爱" after={`我更偏爱的 ${favoritePhotos.length} 个瞬间。`} />
      <PhotosByYear photos={favoritePhotos} />
    </>
  );
}
