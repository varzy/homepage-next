import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import LightboxImage from '@/app/_components/LightboxImage';
import { getAllPhotos } from '@/app/_lib/photos-loader';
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

export default async function PhotoPage({ params }: { params: Promise<Params> }) {
  const { photo: slug } = await params;
  const photo = (await getAllPhotos()).find((p) => p.slug === slug);
  if (!photo) notFound();

  const photoMetaInfos = [
    { label: 'Camera', value: photo.device },
    // { label: 'Place', value: photo.place },
    { label: 'Taken', value: formatTaken(photo.date_taken) },
  ];

  const exifValues = [
    photo.date_taken && formatTaken(photo.date_taken),
    photo.lens,
    photo.focal_length && `${photo.focal_length}mm`,
    photo.aperture && `f/${photo.aperture}`,
    photo.shutter_speed,
    photo.iso && `ISO ${photo.iso}`,
    photo.place && (
      <a
        href={`https://www.openstreetmaphoto.org/?mlat=${photo.place.lat}&mlon=${photo.place.lon}#map=15/${photo.place.lat}/${photo.place.lon}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {photo.place.name || `${photo.place.lat.toFixed(4)}, ${photo.place.lon.toFixed(4)}`}
      </a>
    ),
  ].filter(Boolean);

  // 窄屏：返回 → 照片 → EXIF 纵向堆叠；lg 起：左侧窄栏（返回置顶、EXIF 沉底）+ 右侧照片占满视口高度
  return (
    <main className="flex min-h-dvh flex-col gap-8 p-5 sm:p-8 lg:h-dvh lg:flex-row lg:gap-8 lg:p-12">
      <div className="lg:pl-40">
        {/* {photo.device && (
          <Link
            href={`/moments/cameras/${photo.device.replaceAll(" ", "-")}`}
            className="mb-6 block"
          >
            {photo.device}
          </Link>
        )} */}
      </div>

      <aside className="contents lg:flex lg:w-52 lg:shrink-0 lg:flex-col lg:justify-start">
        <div>
          {photoMetaInfos.map((meta) => (
            <div key={meta.label} className="mb-6">
              {/* <p>{meta.label}</p> */}
              <p>{meta.value || ''}</p>
            </div>
          ))}
        </div>
        {/* <BackButton fallback="/moments" className="g-label self-start uppercase" /> */}

        <div className="order-last text-sm lg:order-0">
          <ul className="text-secondary space-y-1.5">
            {exifValues.map((value, i) => (
              <li key={i} className="wrap-break-word">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <LightboxImage
        src={photo.src}
        alt={photo.brief || photo.title}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1024px) calc(100vw - 20rem), 100vw"
        withLoading={false}
        wrapperClassName="flex min-h-0 min-w-0 items-start lg:flex-1 lg:justify-start"
        className="h-auto max-h-full w-auto max-w-full object-contain"
      />
    </main>
  );
}
