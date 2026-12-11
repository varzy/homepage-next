import SiteShell from '@/components/SiteShell';

export default function KotobaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteShell
      links={[
        { label: '贼歪说', href: '/kotoba' },
        { label: '月刊', href: '/kotoba/monthly' },
        { label: 'Telegram', href: 'https://t.me/aboutzy', target: '_blank' },
      ]}
    >
      {children}
    </SiteShell>
  );
}
