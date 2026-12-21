import { describe, expect, it } from 'vitest';
import { unboldRichText } from '../scripts/utils';

const text = (content: string, bold: boolean, link: { url: string } | null = null) => ({
  type: 'text',
  text: { content, link },
  annotations: { bold, italic: false, code: false, color: 'default' },
  plain_text: content,
  href: link?.url ?? null,
});

describe('unboldRichText', () => {
  it('没有加粗时返回 null', () => {
    expect(unboldRichText([text('文娱', false)])).toBeNull();
  });

  it('去掉加粗，保留链接和其他样式，丢掉只读字段', () => {
    const link = { url: 'https://example.com' };
    expect(unboldRichText([text('2. ', false), text('Say No', true, link)])).toEqual([
      {
        type: 'text',
        text: { content: '2. ', link: null },
        annotations: { bold: false, italic: false, code: false, color: 'default' },
      },
      {
        type: 'text',
        text: { content: 'Say No', link },
        annotations: { bold: false, italic: false, code: false, color: 'default' },
      },
    ]);
  });
});
