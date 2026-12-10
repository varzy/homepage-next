export async function generateStaticParams() {
  return [{ place: 'Shanghai' }];
}

export default async function MomentPlacePage({ params }: { params: Promise<{ place: string }> }) {
  const place = (await params).place;
  return <>{place}</>;
}
