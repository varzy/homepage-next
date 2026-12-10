import SiteHeader from '@/app/_components/SiteHeader';

export default async function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader
        links={[
          { label: '随手拍', href: '/photos' },
          { label: '相册', href: '/photos/albums' },
        ]}
      />
      <div className="g-container-content">
        <main>{children}</main>
      </div>
    </>
  );
}
