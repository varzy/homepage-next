import { describe, expect, it } from 'vitest';
import { generateFrontmatter } from '../scripts/utils';

describe('generateFrontmatter', () => {
  it('按声明顺序序列化，字符串转义、数字/布尔原样', () => {
    const md = generateFrontmatter(
      { title: 'a "quoted" title', count: 0, flag: false, tags: ['x', 'y'] },
      '',
    );
    expect(md).toBe(`---
title: "a \\"quoted\\" title"
count: 0
flag: false
tags: ["x", "y"]
---

`);
  });

  it('null 写成 ""，undefined 字段省略', () => {
    const md = generateFrontmatter({ width: null, icon: undefined, title: 'x' }, 'body');
    expect(md).toBe(`---
width: ""
title: "x"
---

body`);
  });
});
