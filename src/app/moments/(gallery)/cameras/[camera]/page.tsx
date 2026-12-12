import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { filterByFacet, getAllMoments, listFacets } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

type Params = { camera: string };

async function findCamera(slug: string) {
  const moments = filterByFacet(await getAllMoments(), 'camera', slug);
  return moments.length ? { name: moments[0].camera!.name, moments } : undefined;
}

export async function generateStaticParams(): Promise<Params[]> {
  return listFacets(await getAllMoments(), 'camera').map((f) => ({ camera: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const camera = await findCamera((await params).camera);
  return { title: camera?.name, icons: getEmojiFavicon('📷') };
}

export default async function MomentCameraPage({ params }: { params: Promise<Params> }) {
  const camera = await findCamera((await params).camera);
  if (!camera) notFound();

  return (
    <>
      <PageHero title={camera.name} />
      <PhotoGrid photos={camera.moments} />
    </>
  );
}
