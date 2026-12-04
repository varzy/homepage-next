import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/app/_components/PageHero';
import { getAllKotobaMonths } from '@/app/_lib/kotoba-loader';
import { formatYearMonth } from '@/utils/date';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '月刊', icons: getEmojiFavicon('📅') };

export default async function KotobaMonthlyPage() {
  const months = await getAllKotobaMonths();

  return (
    <>
      <PageHero title="月刊" />

      <ul className="m-0 list-none p-0 font-mono">
        {months.map((m, index) => (
          <li key={index} className='mb-4 uppercase '>
            <Link

              href={`/kotoba/monthly/${m.year}/${m.month}`}
            >
              {formatYearMonth(m.year, m.month, 'MMM YYYY')}
            </Link>
          </li>
        ))}
        <li>
          <Link href="https://t.me/aboutzy/3460">
            Earlier...
          </Link>
        </li>
      </ul>
    </>
  );
}
