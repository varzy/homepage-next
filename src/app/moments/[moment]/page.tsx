import { type Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LightboxImage from '@/components/LightboxImage';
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
    photo.camera && {
      href: `/moments/cameras/${photo.camera.slug}`,
      label: 'Shot on',
      value: photo.camera.name,
    },
    photo.city && {
      href: `/moments/cities/${photo.city.slug}`,
      label: 'City',
      value: photo.city.name,
    },
    photo.album && {
      href: `/moments/albums/${photo.album.id}`,
      label: 'Album',
      value: photo.album.title,
    },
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
  const basics = basicInfos(photo);
  const exifs = exifInfos(photo);

  // 窄屏：基础信息 → 照片 → EXIF → brief → 翻页，纵向堆叠（aside 为 contents，子项靠 order 排序）
  // lg 起：左侧窄栏放全部信息，右侧照片占满视口高度
  return (
    <main>
      <LightboxImage
        src={photo.src}
        alt={photo.brief}
        width={photo.width}
        height={photo.height}
        withLoading={false}
        className="max-h-[72vh] object-contain"
      />

      {photo.brief && <p className="text-ink mt-4 text-sm">{photo.brief}</p>}

      <div className="mt-10 justify-between gap-16 sm:flex">
        <div className="shrink-0">
          {basics.length > 0 && (
            <ul className="space-y-4">
              {basics.map((basic, index) => (
                <li key={index}>
                  <p className="g-label mb-1 uppercase">{basic.label}</p>
                  <p>
                    <Link className="" href={basic.href}>
                      {basic.value}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex-1">
          {exifs.length > 0 && (
            <ul className="g-label space-y-1.5">
              {exifs.map((value, index) => (
                <li key={index}>{value}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
