import Link from 'next/link';
import { PostMeta as PostMetaData } from '@/app/_lib/post-loader';
import { formatAbsoluteDate } from '@/utils/date';

export default function PostMeta({
  post,
  dateTpl = 'YYYY.MM.DD',
}: {
  post: PostMetaData;
  dateTpl?: string;
}) {
  return (
    <div className="text-secondary text-xs leading-6">
      {' '}
      <time className="me-4 font-mono" dateTime={post.date}>
        {formatAbsoluteDate(post.date, dateTpl)}
      </time>{' '}
      <span className="me-4">
        <Link className="hover:text-ink hover:underline" href={`/categories/${post.categoryKey}`}>
          {post.categoryAlias}
        </Link>
      </span>{' '}
      <span>
        {post.tags.map((tag) => (
          <Link
            key={tag}
            className="hover:text-ink me-4 last:me-4 hover:underline"
            href={`/tags/${tag}`}
          >
            #{tag}
          </Link>
        ))}
      </span>
    </div>
  );
}
