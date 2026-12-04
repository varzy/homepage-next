import Link from 'next/link';
import MdxRenderer from '@/app/_components/MdxRenderer';
import { KotobaPostWithContent } from '@/app/_lib/kotoba-loader';
import { formatAbsoluteDate } from '@/utils/date';
import { extractImagesFromMdx } from '../_lib/kotoba-utils';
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
    <article className="mb-4 border-b border-gray-100 py-5" id={post.page_id.replaceAll('-', '')}>
      {/* 13px */}
      <div className="text-minor mb-3 flex flex-wrap items-baseline">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/kotoba/tags/${encodeURIComponent(tag)}`}
            className="me-2 hover:underline"
          >
            #{tag}
          </Link>
        ))}
        {publishedTimeLabel && (
          <time className="text-secondary" dateTime={post.publishedDate}>
            {publishedTimeLabel}
          </time>
        )}
      </div>

      {post.withTitle && post.title && (
        <h2 className="text-ink my-4">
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
    </article>
  );
}
