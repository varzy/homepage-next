import { notFound } from 'next/navigation';
import BlogPageContainer from '@/app/(blog)/_components/BlogPageContainer';
import PostFooter from '@/app/(blog)/_components/PostFooter';
import PostMeta from '@/app/(blog)/_components/PostMeta';
import MdxRenderer from '@/components/MdxRenderer';
import { getAllPosts, getPostBySlug, getPostWithContent } from '@/loaders/posts-loader';
import { getEmojiFavicon } from '@/utils/favicon';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);
  if (!post) return {};

  return { title: post.title, description: post.summary, icons: getEmojiFavicon(post.icon) };
}

export async function generateStaticParams() {
  const allPosts = await getAllPosts();
  return allPosts.map((post) => ({ slug: post.slug }));
}

export default async function Post({ params }: PageProps) {
  const { slug } = await params;

  const postWithContent = await getPostWithContent(slug);
  if (!postWithContent) notFound();

  return (
    <BlogPageContainer
      pageHero={{
        title: postWithContent.title,
        after: <PostMeta post={postWithContent}></PostMeta>,
      }}
    >
      <MdxRenderer source={postWithContent.content} />
      <PostFooter />
    </BlogPageContainer>
  );
}
