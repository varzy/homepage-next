import Link from 'next/link';
import { type PostMeta as PostMetaData } from '@/app/_lib/post-loader';
import { formatAbsoluteDate } from '@/utils/date';

export default function PostItem({
  dateTpl = 'MM.DD',
  ...post
}: PostMetaData & { dateTpl?: string }) {
  return (
    <article className="mb-3 block text-sm last:mb-0">
      <div className="flex items-baseline gap-4">
        <time className="text-secondary font-mono text-xs" dateTime={post.date}>
          {formatAbsoluteDate(post.date, dateTpl)}
        </time>
        <h3 className="text-ink flex-1 leading-6">
          <Link href={'/posts/' + post.slug} className="hover:underline">
            {post.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}
