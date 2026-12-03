import { ReactNode } from 'react';

export default function BlogSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-14 last:mb-0">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
