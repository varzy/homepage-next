import { type Metadata } from 'next';
import PageHero from '@/app/_components/PageHero';
import { getAllPhotos, groupPhotosByYear } from '@/app/_lib/photos-loader';
import { getEmojiFavicon } from '@/utils/favicon';
import PhotoGrid from '../_components/PhotoGrid';

export const metadata: Metadata = { title: '照片', icons: getEmojiFavicon('🧶') };

export default async function PhotosPage() {
  const groups = groupPhotosByYear(await getAllPhotos());

  return (
    <>
      <PageHero title="随手拍" />
      {groups.map((group) => (
        <section key={group.year ?? 'undated'} className="mb-16 last:mb-0">
          <h2 className="g-label mb-4 uppercase">{group.year ?? 'Misc'}</h2>
          <PhotoGrid photos={group.photos} />
        </section>
      ))}
    </>
  );
}
