import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/app/_components/PageHero';
import { getAllPhotos, groupAlbums } from '@/app/_lib/photos-loader';
import { getEmojiFavicon } from '@/utils/favicon';
import PhotoGrid from '../../../_components/PhotoGrid';

type Params = { album: string };

async function findAlbum(id: string) {
  const albums = groupAlbums(await getAllPhotos()).flatMap((g) => g.albums);
  return albums.find((a) => a.id === id);
}

export async function generateStaticParams(): Promise<Params[]> {
  const albums = groupAlbums(await getAllPhotos()).flatMap((g) => g.albums);
  return albums.map((a) => ({ album: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const album = await findAlbum((await params).album);
  return { title: album?.title, icons: getEmojiFavicon('🧶') };
}

export default async function AlbumPage({ params }: { params: Promise<Params> }) {
  const album = await findAlbum((await params).album);
  if (!album) notFound();

  return (
    <>
      <PageHero
        title={album.title}
        after={
          (album.month ? `${album.year}.${album.month} · ` : '') + `${album.photos.length} posts`
        }
      />
      <PhotoGrid photos={album.photos} />
    </>
  );
}
