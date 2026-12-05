'use client';

import clsx from 'clsx';
import { useState } from 'react';
import type { TasteItemWithContent } from '@/app/_lib/taste-loader';
import TasteCard from './TasteCard';

export type TasteCategory = { name: string; alias: string; aspect: number };

export type TasteCategoryGroup = TasteCategory & { items: TasteItemWithContent[] };

const OPTIONS = [
  { value: 1, label: 'Less' },
  { value: 2, label: 'More' },
  { value: 3, label: 'Full' },
] as const;

export default function TasteGallery({ groups }: { groups: TasteCategoryGroup[] }) {
  const [tasteCardRichness, setTasteCardRichness] = useState(1);

  return (
    <>
      <div className="mt-14 mb-12 flex justify-start uppercase">
        {OPTIONS.map((opt) => {
          const active = opt.value === tasteCardRichness;
          return (
            <a
              key={opt.label}
              type="button"
              onClick={() => setTasteCardRichness(opt.value)}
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

      <>
        {groups.map((group) => (
          <section key={group.name} className="g-row mb-16 last:mb-0 sm:items-start">
            <div className="g-row-lefty">
              <h2 className="g-label pt-0.5 uppercase">{group.alias}</h2>
            </div>
            <div className="g-row-righty mt-4 grid grid-cols-3 gap-x-4 gap-y-6 sm:mt-0">
              {group.items.map((item) => (
                <TasteCard
                  key={item.page_id}
                  item={item}
                  aspect={group.aspect}
                  richness={tasteCardRichness}
                />
              ))}
            </div>
          </section>
        ))}
      </>
    </>
  );
}
