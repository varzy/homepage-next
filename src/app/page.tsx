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
    // { label: '随手拍', alias: 'Moments', href: '/moments' },
    { label: '书影音', alias: 'Taste', href: '/taste' },
    { label: '器用', alias: 'Gear', href: '/gear' },
    { label: '代码库', alias: 'Github', href: 'https://github.com/varzy', target: '_blank' },
    { label: '往来', alias: 'Friends', href: '/friends' },
  ];

  return (
    <main className="text-paragraph container px-4 pt-24 pb-12 leading-8 tracking-widest sm:pl-12 md:pl-16 lg:pl-32 xl:pl-48 2xl:pl-80">
      {/* Heading */}
      <h1 className="text-lg">贼歪</h1>
      <p className="g-label mt-4 leading-6 uppercase">
        Developer.
        <br />
        Blogger.
        <br />
        Minimalist.
      </p>

      {/* Links */}
      <nav className="mt-14 uppercase">
        <ul className="space-y-3">
          {links.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                target={link.target}
                className="inline-flex items-baseline hover:underline"
              >
                <span className="text-ink w-22">{link.label}</span>
                <span className="g-label text-secondary">{link.alias}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Copyright */}
      <p className="g-label mt-18">&copy; 贼歪 since 2015.</p>
    </main>
  );
}
