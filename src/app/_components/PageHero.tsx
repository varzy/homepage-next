import { ReactNode } from 'react';

export interface PageHeroProps {
  title?: string;
  after?: string | ReactNode;
  children?: ReactNode;
}

export default function PageHero({ title, after, children }: PageHeroProps) {
  return (
    <header className="pb-12">
      {children ? (
        <>{children}</>
      ) : (
        <>
          {/* Same with prose h1 */}
          {title && <h1 className="font- text-3xl">{title}</h1>}
          {after && <div className="text-secondary mt-4 text-sm">{after}</div>}
        </>
      )}
    </header>
  );
}
