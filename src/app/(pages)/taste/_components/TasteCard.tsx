import ImageSet from '@/app/_components/ImageSet';
import type { TasteItemWithContent } from '@/app/_lib/taste-loader';

export default function TasteCard({
  item,
  aspect = 3 / 4,
  richness,
}: {
  item: TasteItemWithContent;
  richness: number;
  aspect?: number;
}) {
  const aspectStyle = { aspectRatio: aspect };
  const inner = (
    <article className="text-sm">
      {/* cover */}
      {richness > 1 && item.cover && (
        <div className="mb-2 w-2/3 overflow-hidden" style={aspectStyle}>
          <ImageSet
            src={item.cover}
            sizes="(max-width: 688px) 50vw, 240px"
            alt={item.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* title */}
      <h3 className="group-hover:underline">
        <span>{item.title}</span>
        {item.alias && <span className="text-secondary text-xs font-light"> ({item.alias})</span>}
      </h3>

      {/* label */}
      {item.label && <div className="text-secondary mt-1.5 text-xs">{item.label}</div>}

      {/* content */}
      {richness > 2 && item.content && <p className="mt-1.5 text-xs">{item.content}</p>}
    </article>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block hover:no-underline"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
