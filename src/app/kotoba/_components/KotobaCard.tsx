import Link from 'next/link';
import { extractImagesFromMdx } from '@/app/kotoba/_lib/kotoba-utils';
import MdxRenderer from '@/components/MdxRenderer';
import { KotobaPostWithContent } from '@/loaders/kotoba-loader';
import { formatAbsoluteDate } from '@/utils/date';
import KotobaImageGrid from './KotobaImageGrid';
import KotobaProse from './KotobaProse';

interface KotobaCardProps {
  post: KotobaPostWithContent;
}

export default function KotobaCard({ post }: KotobaCardProps) {
  const { images, cleanContent } = extractImagesFromMdx(post.content);
  const hasContent = cleanContent.length > 0;
  const publishedTimeLabel = formatAbsoluteDate(post.publishedDate, 'YYYY.MM.DD HH:mm');

  return (
    <article className="bg-surface mb-5 p-4.5 last:mb-0" id={post.page_id.replaceAll('-', '')}>
      {post.withTitle && post.title && (
        <h2 className="mb-4 font-medium">
          {post.titleUrl ? (
            <Link
              href={post.titleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {post.title}
            </Link>
          ) : (
            post.title
          )}
        </h2>
      )}

      {hasContent && (
        <KotobaProse>
          <MdxRenderer source={cleanContent} withProse={false}></MdxRenderer>
        </KotobaProse>
      )}

      <KotobaImageGrid images={images} />

      <div className="text-secondary mt-4 flex flex-wrap items-baseline text-xs">
        {publishedTimeLabel && (
          <time className="g-label" dateTime={post.publishedDate}>
            {publishedTimeLabel}
          </time>
        )}
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/kotoba/tags/${encodeURIComponent(tag)}`}
            className="ms-4 hover:underline"
          >
            #{tag}
          </Link>
        ))}
      </div>
    </article>
  );
}
