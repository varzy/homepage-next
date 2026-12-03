'use client';

import clsx from 'clsx';
import { useState } from 'react';
import type { TasteItemWithContent } from '@/app/_lib/taste-loader';
import TasteCard from './TasteCard';

export type TasteCategory = { name: string; aspect: number };

export type TasteCategoryGroup = TasteCategory & { items: TasteItemWithContent[] };

const OPTIONS = [
  { value: false, label: 'Less' },
  { value: true, label: 'More' },
] as const;

export default function TasteGallery({ groups }: { groups: TasteCategoryGroup[] }) {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <>
      <div className="flex justify-end">
        <div className="text-sm">
          {OPTIONS.map((opt) => {
            const active = opt.value === showExtra;
            return (
              <a
                key={opt.label}
                type="button"
                onClick={() => setShowExtra(opt.value)}
                aria-pressed={active}
                className={clsx(
                  'ms-4 first:ms-0 font-bold rounded-md hover:text-ink',
                  active ? 'text-ink underline' : 'text-secondary',
                )}
              >
                {opt.label}
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-14">
        {groups.map((group) => (
          <section key={group.name} className="mb-14 last:mb-0">
            <h2 className="text-xl font-semibold">{group.name}</h2>
            <div className="mt-6 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-5 sm:gap-y-6">
              {group.items.map((item) => (
                <TasteCard
                  key={item.page_id}
                  item={item}
                  aspect={group.aspect}
                  showExtra={showExtra}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
