import { ReactNode } from 'react';

export default function BlogSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="g-row mb-14 last:mb-0">
      <h2 className="g-row-lefty g-label-xs uppercase">{title}</h2>
      <div className="g-row-righty mt-4 sm:mt-0">{children}</div>
    </section>
  );
}
