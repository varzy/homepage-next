import { type Metadata } from 'next';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { getAllMoments, groupMomentsByYear } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '随手拍', icons: getEmojiFavicon('📷') };

export default async function PhotosPage() {
  const allPhotos = await getAllMoments();
  const groupedByYear = groupMomentsByYear(allPhotos);

  return (
    <>
      <PageHero title="随手拍" after={`这里有 ${allPhotos.length} 个值得回忆的瞬间。`} />
      {groupedByYear.map((group, index) => (
        <div key={index} className="mb-14">
          <h3 className="g-label mb-6 uppercase">{group.year || 'No Data'}</h3>
          <PhotoGrid photos={group.moments} />
        </div>
      ))}
    </>
  );
}
