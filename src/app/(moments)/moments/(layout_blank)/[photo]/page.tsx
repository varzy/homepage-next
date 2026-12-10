import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import LightboxImage from '@/app/_components/LightboxImage';
import { getAllPhotos, type Photo } from '@/app/_lib/photos-loader';
import { getEmojiFavicon } from '@/utils/favicon';

type Params = { photo: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getAllPhotos()).map((p) => ({ photo: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { photo: slug } = await params;
  const photo = (await getAllPhotos()).find((p) => p.slug === slug);
  return { title: photo?.title, icons: getEmojiFavicon('🧶') };
}

/** date_taken 自带拍摄地的时区偏移，直接截取即为拍摄时的本地时间。 */
const formatTaken = (iso: string) => iso.slice(0, 16).replace('T', ' ').replaceAll('-', '.');

function exifRows(p: Photo): [string, React.ReactNode][] {
  const exposure = [
    p.aperture && `f/${p.aperture}`,
    p.shutter_speed,
    p.iso && `ISO ${p.iso}`,
    p.focal_length && `${p.focal_length}mm`,
  ]
    .filter(Boolean)
    .join(' · ');

  const rows: [string, React.ReactNode][] = [
    ['Date', p.date_taken && formatTaken(p.date_taken)],
    ['Device', p.device],
    ['Lens', p.lens],
    ['Exposure', exposure],
    ['Album', p.album],
    [
      'Place',
      p.place && (
        <a
          href={`https://www.openstreetmap.org/?mlat=${p.place.lat}&mlon=${p.place.lon}#map=15/${p.place.lat}/${p.place.lon}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {p.place.name || `${p.place.lat.toFixed(4)}, ${p.place.lon.toFixed(4)}`}
        </a>
      ),
    ],
  ];
  return rows.filter(([, v]) => v);
}

export default async function PhotoPage({ params }: { params: Promise<Params> }) {
  const { photo: slug } = await params;
  const photos = await getAllPhotos();
  const index = photos.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const photo = photos[index];

  return (
    // 移动端：普通流式布局，照片在上、信息在下。
    // sm+：占满一屏的两列网格（照片 | 信息），行高锁定为视口高度，页面不产生滚动条。
    <article className="flex h-screen w-screen flex-col gap-8 p-5 sm:flex-row">
      <div className="w-24">back</div>
      {/* img */}
      <div className="flex h-full flex-1 shrink-0 items-start">
        <LightboxImage
          src={photo.src}
          alt={photo.brief || photo.title}
          sizes="(max-width: 639px) 100vw, 80vw"
          // 已知宽高比时：宽度取「区域宽度」与「区域高度 × 宽高比」的较小者，等效 object-contain，
          // 且 img 盒子与照片本身完全重合，自然贴靠左上角（占位底色、点击区域都不会溢出照片）。
          // 未知宽高比时退回 object-contain + 左上对齐。
          className="size-full object-contain"
        />
      </div>

      {/* info */}
      <div className="w-2/5">
        <dl className=" ">
          {exifRows(photo).map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="g-label pt-0.5 uppercase">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {photo.brief && <p className="mt-4 text-sm">{photo.brief}</p>}
      </div>

      {/* sm+：照片区域作为 size 容器，内部可用 cqw/cqh 拿到该区域的宽高 */}
      {/* <div className="sm:[container-type:size]">
        <LightboxImage
          src={photo.src}
          alt={photo.brief || photo.title}
          sizes="(max-width: 639px) 100vw, 80vw"
          // 已知宽高比时：宽度取「区域宽度」与「区域高度 × 宽高比」的较小者，等效 object-contain，
          // 且 img 盒子与照片本身完全重合，自然贴靠左上角（占位底色、点击区域都不会溢出照片）。
          // 未知宽高比时退回 object-contain + 左上对齐。
          className={
            ratio
              ? 'w-full sm:w-[min(100cqw,calc(100cqh*var(--ratio)))]'
              : 'w-full sm:size-full bject-contain'
          }
          style={
            ratio ? ({ aspectRatio: ratio, '--ratio': ratio } as React.CSSProperties) : undefined
          }
        />
      </div> */}

      {/* sm+：固定宽度的信息列，沉到底部，即贴靠页面右下角；内容极长时仅在列内滚动 */}
      {/* <div className="sm:max-h-full sm:w-64 sm:self-start sm:overflow-y-auto lg:w-72">

      </div> */}

      {/* <Pagination
        prev={prev ? { label: '< PREV', href: `/photos/${prev.slug}` } : undefined}
        next={next ? { label: 'NEXT >', href: `/photos/${next.slug}` } :undefined}
      ></Pagination> */}
    </article>
  );
}
