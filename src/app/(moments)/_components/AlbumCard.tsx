import Link from 'next/link';
import ImageSet from '@/app/_components/ImageSet';
import type { Album } from '@/app/_lib/moments-loader';

export default function AlbumCard({ album }: { album: Album }) {
  const cover = album.photos[0];

  return (
    <Link href={`/moments/albums/${album.id}`} className="group block hover:no-underline">
      <div className="aspect-square">
        <ImageSet
          key={cover.page_id}
          src={cover.src}
          alt={album.title}
          sizes="(max-width: 688px) 50vw, 240px"
          loading="lazy"
          className="g-fifty-gray size-full object-cover"
        />
      </div>
      <h3 className="mt-2 text-sm group-hover:underline">{album.title}</h3>
      <div className="g-label mt-1">
        <p>{album.photos.length} moments</p>
      </div>
    </Link>
  );
}
