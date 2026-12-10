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
    <article>
      <LightboxImage
        src={photo.src}
        alt={photo.brief || photo.title}
        sizes="(max-width: 688px) 100vw, 688px"
        className="w-full"
        style={
          photo.width && photo.height ? { aspectRatio: photo.width / photo.height } : undefined
        }
      />

      <dl className="mt-6 grid grid-cols-[5rem_1fr] gap-y-1.5 text-sm">
        {exifRows(photo).map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="g-label pt-0.5 uppercase">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {photo.brief && <p className="mt-4 text-sm">{photo.brief}</p>}

      {/* <Pagination
        prev={prev ? { label: '< PREV', href: `/photos/${prev.slug}` } : undefined}
        next={next ? { label: 'NEXT >', href: `/photos/${next.slug}` } :undefined}
      ></Pagination> */}
    </article>
  );
}
