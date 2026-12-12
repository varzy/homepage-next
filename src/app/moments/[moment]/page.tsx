import { type Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArrowKeyNav from '@/app/moments/_components/ArrowKeyNav';
import LightboxImage from '@/components/LightboxImage';
import Pagination from '@/components/Pagination';
import { getAllMoments, type MomentMeta } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

type Params = { moment: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getAllMoments()).map((p) => ({ moment: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { moment: slug } = await params;
  const photo = (await getAllMoments()).find((p) => p.slug === slug);
  return { title: photo?.title, icons: getEmojiFavicon('🧶') };
}

/** date_taken 自带拍摄地的时区偏移，直接截取即为拍摄时的本地时间。 */
const formatTaken = (iso: string) => iso.slice(0, 16).replace('T', ' ').replaceAll('-', '.');

/** 基础信息：相机、城市、相册，均可点击浏览同类照片；缺失的不显示。 */
function basicInfos(photo: MomentMeta) {
  return [
    photo.camera && { href: `/moments/cameras/${photo.camera.slug}`, label: photo.camera.name },
    photo.city && { href: `/moments/cities/${photo.city.slug}`, label: photo.city.name },
    photo.album && { href: `/moments/albums/${photo.album.id}`, label: photo.album.title },
  ].filter((v) => !!v);
}

/** EXIF 及其他拍摄参数；缺失的不显示。 */
function exifInfos(photo: MomentMeta) {
  const { place } = photo;
  return [
    photo.date_taken && formatTaken(photo.date_taken),
    // photo.lens,
    photo.focal_length && `${photo.focal_length}mm`,
    photo.aperture && `f/${photo.aperture}`,
    photo.shutter_speed &&
      (photo.shutter_speed.endsWith('s') ? photo.shutter_speed : `${photo.shutter_speed}s`),
    photo.iso && `ISO ${photo.iso}`,
    // photo.width && photo.height && `${photo.width} × ${photo.height}`,
    place && (
      <a
        href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=15/${place.lat}/${place.lon}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {place.name || `${place.lat.toFixed(4)}, ${place.lon.toFixed(4)}`}
      </a>
    ),
  ].filter((v) => !!v);
}

export default async function PhotoPage({ params }: { params: Promise<Params> }) {
  const { moment: slug } = await params;
  const moments = await getAllMoments();
  const index = moments.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const photo = moments[index];
  // 全部照片按拍摄时间倒序：上一张更新，下一张更旧
  const newer = moments[index - 1];
  const older = moments[index + 1];
  const newerHref = newer && `/moments/${newer.slug}`;
  const olderHref = older && `/moments/${older.slug}`;
  const basics = basicInfos(photo);
  const exifs = exifInfos(photo);

  // 窄屏：基础信息 → 照片 → EXIF → brief → 翻页，纵向堆叠（aside 为 contents，子项靠 order 排序）
  // lg 起：左侧窄栏放全部信息，右侧照片占满视口高度
  return (
    <main className="flex min-h-dvh flex-col gap-8 px-5 pt-16 pb-36 sm:p-8 lg:h-dvh lg:flex-row lg:gap-12 lg:p-12">
      <aside className="contents lg:flex lg:w-56 lg:shrink-0 lg:flex-col lg:gap-8 lg:overflow-y-auto">
        {basics.length > 0 && (
          <ul className="order-1 space-y-1">
            {basics.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        )}

        {exifs.length > 0 && (
          <ul className="g-label order-3 space-y-1.5">
            {exifs.map((value, i) => (
              <li key={i} className="wrap-break-word">
                {value}
              </li>
            ))}
          </ul>
        )}

        {photo.brief && (
          <p className="text-ink order-4 text-sm leading-relaxed whitespace-pre-line">
            {photo.brief}
          </p>
        )}

        <Pagination
          className="order-5"
          ariaLabel="照片翻页"
          prev={newerHref ? { href: newerHref, label: '< PREV', ariaLabel: '上一张' } : undefined}
          next={olderHref ? { href: olderHref, label: 'NEXT >', ariaLabel: '下一张' } : undefined}
        >
          {index + 1} / {moments.length}
        </Pagination>
        <ArrowKeyNav prevHref={newerHref} nextHref={olderHref} />
      </aside>

      <LightboxImage
        src={photo.src}
        alt={photo.brief || photo.title}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1024px) calc(100vw - 20rem), 100vw"
        wrapperClassName="order-2 flex min-h-0 min-w-0 items-start lg:flex-1 lg:justify-start"
        className="h-auto max-h-full w-auto max-w-full object-contain"
      />
    </main>
  );
}
