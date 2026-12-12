'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useLightbox } from '@/components/LightboxProvider';

/** 方向键 ← / → 跳转上一张、下一张。大图预览打开、带修饰键或焦点在输入框时不响应。 */
export default function ArrowKeyNav({
  prevHref,
  nextHref,
}: {
  prevHref?: string;
  nextHref?: string;
}) {
  const router = useRouter();
  const { isOpen } = useLightbox();

  useEffect(() => {
    if (isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

      const href = e.key === 'ArrowLeft' ? prevHref : e.key === 'ArrowRight' ? nextHref : undefined;
      if (!href) return;
      e.preventDefault();
      router.push(href);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, prevHref, nextHref, router]);

  // 预取相邻照片页，翻页更快
  useEffect(() => {
    if (prevHref) router.prefetch(prevHref);
    if (nextHref) router.prefetch(nextHref);
  }, [prevHref, nextHref, router]);

  return null;
}
