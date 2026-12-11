import NumberedPagination from '@/app/_components/NumberedPagination';
import { PostMeta } from '@/app/_lib/posts-loader';
import { SITE_CONFIG } from '@/site.config';
import PostItem from './PostItem';

export default function PostsContainer({
  posts,
  currentPage,
  dateTpl = 'YYYY.MM.DD',
  urlPrefix = '/',
}: {
  posts: PostMeta[];
  currentPage: number;
  urlPrefix?: string;
  dateTpl?: string;
}) {
  const prePage = SITE_CONFIG.blogPerPage;
  const currentPagePosts = posts.slice((currentPage - 1) * prePage, currentPage * prePage);

  return (
    <>
      <div className="posts">
        {currentPagePosts.map((post) => (
          <PostItem key={post.page_id} dateTpl={dateTpl} {...post}></PostItem>
        ))}
      </div>
      <NumberedPagination
        current={currentPage}
        pageSize={prePage}
        urlPrefix={urlPrefix}
        total={posts.length}
      />
    </>
  );
}
