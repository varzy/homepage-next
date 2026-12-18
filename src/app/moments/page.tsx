import { type Metadata } from 'next';
import MomentsFilter from '@/app/moments/_components/MomentsFilter';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { getAllMoments, groupMomentsByYear, type MomentMeta } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '随手拍', icons: getEmojiFavicon('📷') };

/** 按年份分组的照片墙 */
function YearGroups({ photos }: { photos: MomentMeta[] }) {
  if (photos.length === 0) return <p className="g-label">No photos yet.</p>;

  return groupMomentsByYear(photos).map((group, index) => (
    <div key={index} className="mb-14">
      <h3 className="g-label mb-6 uppercase">{group.year || 'No Data'}</h3>
      <PhotoGrid photos={group.moments} />
    </div>
  ));
}

export default async function PhotosPage() {
  const allPhotos = await getAllMoments();
  const favoritePhotos = allPhotos.filter((p) => p.favorite);

  return (
    <>
      <PageHero title="随手拍" after={`这里有 ${allPhotos.length} 个值得回忆的瞬间。`} />
      <MomentsFilter
        favorite={<YearGroups photos={favoritePhotos} />}
        all={<YearGroups photos={allPhotos} />}
      />
    </>
  );
}
