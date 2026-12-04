'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import GiscusComment from '@/app/_components/GiscusComment';

export default function Comments() {
  const [isShowComments, setIsShowComments] = useState(false);
  const [commentCount, setCommentCount] = useState(0);

  function handleGiscusMessageEvent(event: MessageEvent) {
    if (event.origin !== 'https://giscus.app') return;
    if (!(typeof event.data === 'object' && event.data.giscus)) return;

    const giscusData = event.data.giscus;
    if (!giscusData.discussion) return;

    const totalCommentCount = giscusData.discussion?.totalCommentCount;
    if (totalCommentCount) setCommentCount(totalCommentCount);
  }

  useEffect(() => {
    window.addEventListener('message', handleGiscusMessageEvent);
    return () => {
      window.removeEventListener('message', handleGiscusMessageEvent);
    };
  });

  return (
    <section className="mt-14">
      <div aria-label="评论">
        {!isShowComments && (
          <a
            className="g-label-xs hover:text-ink"
            type="button"
            aria-expanded={isShowComments}
            aria-controls="giscus-comments"
            onClick={() => setIsShowComments(true)}
          >
            <span>Comment ({commentCount})</span>
          </a>
        )}
      </div>

      <div id="giscus-comments" className={clsx('mt-4', isShowComments ? 'block' : 'hidden')}>
        <GiscusComment />
      </div>
    </section>
  );
}
