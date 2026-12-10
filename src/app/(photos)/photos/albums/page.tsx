import { type Metadata } from 'next';
import PageHero from '@/app/_components/PageHero';
import { getAllPhotos, groupAlbums } from '@/app/_lib/photos-loader';
import { getEmojiFavicon } from '@/utils/favicon';
import AlbumCard from '../../_components/AlbumCard';

export const metadata: Metadata = { title: '相册', icons: getEmojiFavicon('🧶') };

export default async function AlbumsPage() {
  const groups = groupAlbums(await getAllPhotos());

  return (
    <>
      <PageHero title="相册" />

      {groups.map((group) => (
        <section key={group.year ?? 'undated'} className="g-row mb-16 last:mb-0 sm:items-start">
          <div className="g-row-lefty">
            <h2 className="g-label uppercase">{group.year ?? 'Misc'}</h2>
          </div>
          <div className="g-row-righty mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-0 sm:grid-cols-3">
            {group.albums.map((album) => (
              <AlbumCard key={album.name} album={album} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
