'use client';

import { useState } from 'react';
import ButtonGroup from '@/components/ButtonGroup';
import type { TasteItemWithContent } from '@/loaders/taste-loader';
import TasteCard from './TasteCard';

export type TasteCategory = { name: string; alias: string; aspect: number };

export type TasteCategoryGroup = TasteCategory & { items: TasteItemWithContent[] };

const OPTIONS = [
  { value: 1, label: 'Less' },
  { value: 2, label: 'More' },
  { value: 3, label: 'Full' },
] as const;

export default function TasteGallery({ groups }: { groups: TasteCategoryGroup[] }) {
  const [tasteCardRichness, setTasteCardRichness] = useState<number>(1);

  return (
    <>
      <ButtonGroup
        className="mt-14"
        options={OPTIONS}
        value={tasteCardRichness}
        onChange={setTasteCardRichness}
      />

      <>
        {groups.map((group) => (
          <section key={group.name} className="g-row mt-16 sm:items-start">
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
