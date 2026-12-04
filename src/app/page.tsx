import Link from 'next/link';

export default function Home() {
  const links = [
    { label: '我', alias: 'README', href: '/readme' },
    { label: '文章', alias: 'Blog', href: '/blog' },
    { label: '贼歪说', alias: 'Kotoba', href: '/kotoba' },
    {
      label: '随手拍',
      alias: 'Instagram',
      href: 'https://instagram.com/varzyme',
      target: '_blank',
    },
    { label: '书影音', alias: 'Taste', href: '/taste' },
    { label: '器用', alias: 'Gear', href: '/gear' },
    { label: '代码库', alias: 'Github', href: 'https://github.com/varzy', target: '_blank' },
    { label: '往来', alias: 'Friends', href: '/friends' },
  ];

  return (
    <main className="g-container flex h-dvh flex-col py-20">
      <div className="flex w-full flex-1 items-center">
        <div className="flex w-full flex-col gap-16 sm:flex-row">
          {/* Heading */}
          <section className="flex-1 shrink-0">
            <h1 className="text-lg">贼歪</h1>
            <p className="g-label-xs mt-4 leading-6">
              Developer.
              <br />
              Blogger.
              <br />
              Minimalist.
            </p>
          </section>

          {/* Links */}
          <section className="flex-1 shrink-0">
            <nav aria-label="首页菜单">
              <ul className="space-y-5">
                {links.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      target={link.target}
                      className="inline-flex items-center hover:underline"
                    >
                      <span className="text-ink w-22">{link.label}</span>
                      <span className="text-secondary g-label-xs">{link.alias}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>
        </div>
      </div>

      {/* Copyright */}
      <p className="g-label-xs mt-16">&copy; 贼歪 since 2015.</p>
    </main>
  );
}
