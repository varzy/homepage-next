import Link from 'next/link';

export type HeaderLink = { label: string; href: string; target?: '_self' | '_blank' };

export default function SiteHeader({ links = [] }: { links?: HeaderLink[] }) {
  return (
    <header className="py-8">
      <div className="g-container">
        <div className="flex items-center justify-between">
          <Link className="" href="/">
            贼歪
          </Link>
          <nav aria-label="主导航">
            <ul className="align-center flex gap-5">
              {links.map((link, index) => (
                <li key={index}>
                  <Link
                    className="text-secondary hover:text-ink"
                    href={link.href}
                    target={link.target ?? '_self'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
