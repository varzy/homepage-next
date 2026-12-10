import SiteHeader from '@/app/_components/SiteHeader';

export default async function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader
        links={[
          { label: '随手拍', href: '/moments' },
          { label: '相册', href: '/moments/albums' },
        ]}
      />
      <div className="g-container-content">
        <main>{children}</main>
      </div>
    </>
  );
}
