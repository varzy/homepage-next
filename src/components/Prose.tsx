export default function Prose({
  children,
  lang = 'zh-CN',
}: {
  children: React.ReactNode;
  lang?: string;
}) {
  return (
    <article className="g-with-prose" lang={lang}>
      {children}
    </article>
  );
}
