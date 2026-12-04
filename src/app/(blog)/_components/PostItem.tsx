import Link from 'next/link';
import { PostMeta as PostMetaData } from '@/app/_lib/post-loader';
// import PostMeta from './PostMeta';
import { formatAbsoluteDate } from '@/utils/date';

export default function PostItem({
  dateTpl = 'YYYY.MM.DD',
  ...post
}: PostMetaData & { dateTpl?: string }) {
  return (
    <article className="g-row mb-10 last:mb-0">
      <time className="g-label-xs g-row-lefty" dateTime={post.date}>
        {formatAbsoluteDate(post.date, dateTpl)}
      </time>
      <div className="g-row-righty">
        <h2 className="text-ink">
          <Link className="hover:underline" href={'/posts/' + post.slug}>
            {post.title}
          </Link>
        </h2>
        {post.summary && <p className="text-secondary text-minor mt-2">{post.summary}</p>}
      </div>
    </article>
  );
}
