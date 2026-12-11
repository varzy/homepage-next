import SiteHeader, { type HeaderLink } from '@/components/SiteHeader';

/** 子站通用外壳：顶部导航 + 内容容器。各板块 layout 只需传入自己的导航链接。 */
export default function SiteShell({
  links,
  children,
}: Readonly<{ links?: HeaderLink[]; children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader links={links} />
      <main className="g-container pt-16 pb-36">{children}</main>
    </>
  );
}
