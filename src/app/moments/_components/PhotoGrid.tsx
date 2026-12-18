import clsx from 'clsx';
import Link from 'next/link';
import ImageSet from '@/components/ImageSet';
import type { MomentMeta } from '@/loaders/moments-loader';

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function PhotoGrid({ photos }: { photos: MomentMeta[] }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10">
        {photos.map((photo) => {
          const ratio = photo.width && photo.height ? photo.width / photo.height : undefined;
          return (
            <Link
              key={photo.page_id}
              href={`/moments/${photo.slug}`}
              className="flex aspect-square items-center justify-center"
            >
              {/* 按照片比例收紧的盒子：使角标贴在照片本身的角上，而非方格的留白处；无尺寸时退化为整个方格 */}
              <div
                className={clsx(
                  'relative',
                  !ratio || ratio >= 1 ? 'w-full' : 'h-full',
                  !ratio && 'h-full',
                )}
                style={ratio ? { aspectRatio: ratio } : undefined}
              >
                <ImageSet
                  src={photo.src}
                  alt={photo.brief}
                  sizes="(max-width: 688px) 50vw, 240px"
                  loading="lazy"
                  withLoading={false}
                  className="h-full w-full object-contain"
                />
                {photo.favorite && (
                  <HeartIcon className="absolute bottom-2 left-2 size-4 text-white drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)]" />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
