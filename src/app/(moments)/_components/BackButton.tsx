'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BackButton({
  fallback,
  className,
}: {
  fallback: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <Link
      href={fallback}
      className={className}
      onClick={(e) => {
        if (window.history.length <= 1) return;
        e.preventDefault();
        router.back();
      }}
    >
      ← Back
    </Link>
  );
}
