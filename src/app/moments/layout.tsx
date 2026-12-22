import SiteShell from '@/components/SiteShell';

export default function MomentsGalleryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteShell
      links={[
        { label: '随手拍', href: '/moments' },
        { label: '最爱', href: '/moments/favorites' },
        { label: '相册', href: '/moments/albums' },
      ]}
    >
      {children}
    </SiteShell>
  );
}
