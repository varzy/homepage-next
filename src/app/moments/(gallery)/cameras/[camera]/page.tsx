export async function generateStaticParams() {
  return [{ camera: 'Fujifilm' }];
}

export default async function MomentCamera({ params }: { params: Promise<{ camera: string }> }) {
  const camera = (await params).camera;
  return <>{camera}</>;
}
