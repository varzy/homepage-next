'use client';

import { useState, type ReactNode } from 'react';
import ButtonGroup from '@/components/ButtonGroup';

const OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'favorite', label: 'Favorite' },
] as const;

type Filter = (typeof OPTIONS)[number]['value'];

/**
 * Favorite / All 切换。两份内容都在服务端渲染好后传入，这里只决定显示哪一份，
 * 让 PhotoGrid 保持为服务端组件；未显示的那份不挂载，其图片不会加载。
 */
export default function MomentsFilter({ favorite, all }: { favorite: ReactNode; all: ReactNode }) {
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <>
      <ButtonGroup className="mb-12" options={OPTIONS} value={filter} onChange={setFilter} />
      {filter === 'favorite' ? favorite : all}
    </>
  );
}
