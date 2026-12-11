import Link from 'next/link';
import ImageSet from '@/app/_components/ImageSet';
import type { MomentMeta } from '@/app/_lib/moments-loader';

export default function PhotoGrid({ photos }: { photos: MomentMeta[] }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10">
        {photos.map((photo) => (
          <Link key={photo.page_id} href={`/moments/${photo.slug}`}>
            <ImageSet
              src={photo.src}
              alt={photo.brief}
              sizes="(max-width: 688px) 50vw, 240px"
              loading="lazy"
              withLoading={false}
              className="aspect-square h-full w-full object-contain"
            />
          </Link>
        ))}
      </div>
    </>
  );
}
