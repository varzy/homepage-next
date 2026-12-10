import Link from 'next/link';
import ImageSet from '@/app/_components/ImageSet';
import type { Album } from '@/app/_lib/photos-loader';

export default function AlbumCard({ album }: { album: Album }) {
  const cover = album.photos[0];

  return (
    <Link href={`/photos/albums/${album.id}`} className="group block hover:no-underline">
      <div className="aspect-square">
        <ImageSet
          key={cover.page_id}
          src={cover.src}
          alt={album.title}
          sizes="(max-width: 688px) 50vw, 240px"
          loading="lazy"
          className="size-full object-cover"
        />
      </div>
      <h3 className="mt-3 text-sm group-hover:underline">{album.title}</h3>
      <div className="g-label mt-1">
        {/* <p>{album.month && `${album.year}.${album.month}`}</p> */}
        <p>{album.photos.length} photos</p>
      </div>
    </Link>
  );
}
