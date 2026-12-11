import { ReactNode } from 'react';
import PageHero, { PageHeroProps } from '@/components/PageHero';

export default function BlogPageContainer({
  children,
  pageHero,
}: {
  children: ReactNode;
  pageHero?: PageHeroProps;
}) {
  return (
    <>
      {pageHero && <PageHero {...pageHero}></PageHero>}
      <div>{children}</div>
    </>
  );
}
