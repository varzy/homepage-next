import SiteShell from '@/components/SiteShell';

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteShell
      links={[
        { label: '文章', href: '/blog' },
        { label: '栏目', href: '/columns' },
        { label: '归档', href: '/archive' },
        { label: 'RSS', href: '/rss.xml', target: '_blank' },
      ]}
    >
      {children}
    </SiteShell>
  );
}
