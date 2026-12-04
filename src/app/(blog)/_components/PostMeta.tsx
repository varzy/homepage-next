import Link from 'next/link';
import { PostMeta as PostMetaData } from '@/app/_lib/post-loader';
import { formatAbsoluteDate } from '@/utils/date';

export default function PostMeta({
  post,
  showCategory = true,
  showTags = true,
  dateTpl = 'YYYY.MM.DD',
}: {
  post: PostMetaData;
  showCategory?: boolean;
  showTags?: boolean;
  dateTpl?: string;
}) {
  const hasCategory = showCategory && post.categoryKey;
  const hasTags = showTags && post.tags.length > 0;

  return (
    <div className="text-secondary text-minor">
      <time className="font-mono" dateTime={post.date}>
        {formatAbsoluteDate(post.date, dateTpl)}
      </time>
      {hasCategory && (
        <span className="ms-4">
          <Link className="hover:text-ink hover:underline" href={`/categories/${post.categoryKey}`}>
            {post.categoryAlias}
          </Link>
        </span>
      )}
      {hasTags && (
        <span>
          {post.tags.map((tag) => (
            <Link key={tag} className="hover:text-ink ms-4 hover:underline" href={`/tags/${tag}`}>
              #{tag}
            </Link>
          ))}
        </span>
      )}
    </div>
  );
}
