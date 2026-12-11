import { type Metadata } from 'next';
import PageHero from '@/app/_components/PageHero';
import { getAllPhotos, groupPhotosByYear } from '@/app/_lib/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';
import PhotoGrid from '../../_components/PhotoGrid';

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
