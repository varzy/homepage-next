import Link from 'next/link';
import { ReactNode } from 'react';

export interface PaginationItem {
  href: string;
  label: string;
  /** label 不够达意时（如仅为箭头）供读屏使用 */
  ariaLabel?: string;
}

export interface PaginationProps {
  ariaLabel?: string;
  prev?: PaginationItem;
  next?: PaginationItem;
  children?: ReactNode;
  className?: string;
}

const Goto = ({ href, label, ariaLabel }: PaginationItem) => (
  <Link className="hover:underline" href={href} aria-label={ariaLabel}>
    {label}
  </Link>
);

export default function Pagination({
  ariaLabel,
  prev,
  next,
  children,
  className = 'mt-16',
}: PaginationProps) {
  return (
    <nav className={className} aria-label={ariaLabel}>
      <ul className="g-label m-0 grid list-none grid-cols-[1fr_auto_1fr] items-center p-0">
        <li className="text-left">{prev && <Goto {...prev} />}</li>
        <li className="text-secondary text-center">{children}</li>
        <li className="text-right">{next && <Goto {...next} />}</li>
      </ul>
    </nav>
  );
}
