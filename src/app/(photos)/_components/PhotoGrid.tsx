import clsx from 'clsx';
import Link from 'next/link';
import ImageSet from '@/app/_components/ImageSet';
import type { Photo } from '@/app/_lib/photos-loader';

export default function PhotoGrid({
  photos,
  photoFitStyle = 'fit',
}: {
  photos: Photo[];
  photoFitStyle?: 'fit' | 'fill';
}) {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {photos.map((photo) => (
          <Link key={photo.page_id} href={`/photos/${photo.slug}`}>
            <ImageSet
              src={photo.src}
              alt={photo.brief || photo.title}
              sizes="(max-width: 688px) 50vw, 240px"
              loading="lazy"
              className={clsx(
                'aspect-square h-full w-full',
                photoFitStyle === 'fit' ? 'object-contain' : 'object-cover',
              )}
            />
          </Link>
        ))}
      </div>
    </>
  );
}
