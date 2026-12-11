import { type Metadata } from 'next';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { getAllPhotos, groupPhotosByYear } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '随手拍', icons: getEmojiFavicon('📷') };

export default async function PhotosPage() {
  const allPhotos = await getAllPhotos();
  const groups = groupPhotosByYear(allPhotos);

  return (
    <>
      <PageHero title="随手拍" after={`这里有 ${allPhotos.length} 个值得回忆的瞬间。`} />

      {groups.map((group) => (
        <section key={group.year || 'unknown'} className="mb-16 last:mb-0">
          <h2 className="g-label mb-4 uppercase">{group.year}</h2>
          <PhotoGrid photos={group.photos} />
        </section>
      ))}
    </>
  );
}
