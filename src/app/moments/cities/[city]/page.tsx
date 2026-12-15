import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { filterByFacet, getAllMoments, listFacets } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

type Params = { city: string };

async function findCity(slug: string) {
  const moments = filterByFacet(await getAllMoments(), 'city', slug);
  return moments.length ? { name: moments[0].city!.name, moments } : undefined;
}

export async function generateStaticParams(): Promise<Params[]> {
  const params = listFacets(await getAllMoments(), 'city').map((f) => ({ city: f.slug }));
  // output: export 要求至少生成一个路由；还没有任何照片填写城市时，生成一个 404 占位页
  return params.length ? params : [{ city: '_' }];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const city = await findCity((await params).city);
  return { title: city?.name, icons: getEmojiFavicon('🏙️') };
}

export default async function MomentCityPage({ params }: { params: Promise<Params> }) {
  const city = await findCity((await params).city);
  if (!city) notFound();

  return (
    <>
      <PageHero title={city.name} />
      <PhotoGrid photos={city.moments} />
    </>
  );
}
