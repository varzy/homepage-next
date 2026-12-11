import SiteShell from '@/components/SiteShell';

export default function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
