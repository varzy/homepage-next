import clsx from 'clsx';
import Link from 'next/link';

const ITEMS = [
  { href: '/photos', label: 'Photos' },
  { href: '/photos/albums', label: 'Albums' },
] as const;

export default function PhotosNav({ active }: { active: (typeof ITEMS)[number]['href'] }) {
  return (
    <nav className="mb-8 flex uppercase">
      {ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={clsx(
            'g-label ms-5 first:ms-0 hover:text-ink',
            item.href === active && 'text-ink underline',
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
