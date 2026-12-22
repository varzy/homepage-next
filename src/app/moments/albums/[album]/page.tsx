import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import PhotoGrid from '@/app/moments/_components/PhotoGrid';
import PageHero from '@/components/PageHero';
import { getAllMoments, groupAlbums } from '@/loaders/moments-loader';
import { getEmojiFavicon } from '@/utils/favicon';

type Params = { album: string };

async function findAlbum(id: string) {
  const albums = groupAlbums(await getAllMoments()).flatMap((g) => g.albums);
  return albums.find((a) => a.id === id);
}

export async function generateStaticParams(): Promise<Params[]> {
  const albums = groupAlbums(await getAllMoments()).flatMap((g) => g.albums);
  return albums.map((a) => ({ album: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const album = await findAlbum((await params).album);
  return { title: album?.title, icons: getEmojiFavicon('🖼️') };
}

export default async function MomentAlbumPage({ params }: { params: Promise<Params> }) {
  const album = await findAlbum((await params).album);
  if (!album) notFound();

  return (
    <>
      <PageHero title={album.title} />
      <PhotoGrid photos={album.moments} />
    </>
  );
}
