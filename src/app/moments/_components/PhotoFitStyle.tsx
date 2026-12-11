'use client';

import clsx from 'clsx';
import { useState } from 'react';

export default function photoFitStyle() {
  const OPTIONS = [
    { value: 'fit', label: 'Fit' },
    { value: 'fill', label: 'Fill' },
  ] as const;

  const [photoFitStyle, setPhotoFitStyle] = useState('fit');

  return (
    <div className="mt-14 flex justify-start uppercase">
      {OPTIONS.map((opt) => {
        const active = opt.value === photoFitStyle;
        return (
          <a
            key={opt.label}
            type="button"
            onClick={() => setPhotoFitStyle(opt.value)}
            aria-pressed={active}
            className={clsx(
              'g-label ms-5 first:ms-0 hover:text-ink',
              active ? 'text-ink underline' : '',
            )}
          >
            {opt.label}
          </a>
        );
      })}
    </div>
  );
}
