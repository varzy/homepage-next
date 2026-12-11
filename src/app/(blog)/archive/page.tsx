import { type Metadata } from 'next';
import BlogPageContainer from '@/app/(blog)/_components/BlogPageContainer';
import BlogSection from '@/app/(blog)/_components/BlogSection';
import PostItemArchive from '@/app/(blog)/_components/PostItemArchive';
import { getAllPosts, getAllPostsCount, getPostsTotalWords } from '@/loaders/posts-loader';
import type { PostMeta } from '@/loaders/posts-loader';
import { getEmojiFavicon } from '@/utils/favicon';

export const metadata: Metadata = { title: '归档', icons: getEmojiFavicon('🗂️') };

function groupPostsByYear(posts: PostMeta[]): Record<string, PostMeta[]> {
  const groups: Record<string, PostMeta[]> = {};
  for (const post of posts) {
    const year = post.date.slice(0, 4);
    if (!groups[year]) {
      groups[year] = [];
    }
    groups[year].push(post);
  }
  return groups;
}

export default async function ArchivePage() {
  const allPosts = await getAllPosts();
  const totalPosts = await getAllPostsCount();
  const totalWords = await getPostsTotalWords();

  const groupedPosts = groupPostsByYear(allPosts);
  const sortedYears = Object.keys(groupedPosts).sort((a, b) => Number(b) - Number(a));

  return (
    <BlogPageContainer
      pageHero={{
        title: '归档',
        after: `共 ${totalPosts} 篇文章，约 ${totalWords.toLocaleString('en-US')} 字。`,
      }}
    >
      {sortedYears.map((year) => (
        <BlogSection key={year} title={year}>
          {groupedPosts[year].map((post) => (
            <PostItemArchive key={post.page_id} {...post} />
          ))}
        </BlogSection>
      ))}
    </BlogPageContainer>
  );
}
