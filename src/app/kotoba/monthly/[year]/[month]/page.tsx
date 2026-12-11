import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import KotobaCard from '@/app/kotoba/_components/KotobaCard';
import MonthlyPagination from '@/app/kotoba/_components/MonthlyPagination';
import PageHero from '@/components/PageHero';
import { getAllKotobaMonths, getKotobaPostsWithContentByMonth } from '@/loaders/kotoba-loader';
import { formatYearMonth } from '@/utils/date';
import { getEmojiFavicon } from '@/utils/favicon';

export const dynamicParams = false;

export async function generateStaticParams() {
  const months = await getAllKotobaMonths();
  return months.map((m) => ({ year: m.year, month: m.month }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}): Promise<Metadata> {
  const { year, month } = await params;
  return { title: formatYearMonth(year, month), icons: getEmojiFavicon('📅') };
}

export default async function KotobaMonthlyDetailPage({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;

  const [posts, months] = await Promise.all([
    getKotobaPostsWithContentByMonth(year, month),
    getAllKotobaMonths(),
  ]);
  if (posts.length === 0) notFound();

  return (
    <>
      <PageHero title={formatYearMonth(year, month)} />

      <>
        {posts.reverse().map((post) => (
          <KotobaCard key={post.page_id} post={post} />
        ))}
      </>

      <MonthlyPagination months={months} year={year} month={month} />
    </>
  );
}
