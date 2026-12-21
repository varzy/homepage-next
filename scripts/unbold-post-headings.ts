#!/usr/bin/env tsx

/**
 * 先扫描本地 content/posts 里含加粗标题（如 `## **数码冲浪**`）的文章，
 * 再把这些文章在 Notion 中对应的标题块取消加粗。
 * 默认只预览，加 --apply 才会真正写回 Notion。写回后跑 `pnpm fetch:posts` 即可同步到本地。
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { Client, collectPaginatedAPI, isFullBlock } from '@notionhq/client';
import matter from 'gray-matter';
import { unboldRichText } from './utils';

const token = process.env.NOTION_API_SECRET;
if (!token) throw new Error('Missing NOTION_API_SECRET');

const postsDir = path.join(process.cwd(), 'content', 'posts');
const BOLD_HEADING = /^#{1,6} .*\*\*/m;

const apply = process.argv.includes('--apply');
const notion = new Client({ auth: token });
let found = 0;
let fixed = 0;
let failed = 0;

async function walk(blockId: string, pageTitle: string): Promise<void> {
  const blocks = await collectPaginatedAPI(notion.blocks.children.list, { block_id: blockId });
  for (const block of blocks) {
    if (!isFullBlock(block)) continue;
    if (block.type.startsWith('heading_')) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const richText = (block as any)[block.type].rich_text;
      const unbolded = unboldRichText(richText);
      if (unbolded) {
        found++;
        const text = richText.map((t: { plain_text: string }) => t.plain_text).join('');
        console.log(`${apply ? '✏️ ' : '👀'} [${pageTitle}] ${block.type}: ${text}`);
        if (apply) {
          try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            await notion.blocks.update({
              block_id: block.id,
              [block.type]: { rich_text: unbolded },
            } as any);
            fixed++;
          } catch (error) {
            failed++;
            console.error(`❌ Failed to update block ${block.id}:`, error);
          }
        }
      }
    }
    // 子页面不属于当前文章，跳过
    if (block.has_children && block.type !== 'child_page' && block.type !== 'child_database') {
      await walk(block.id, pageTitle);
    }
  }
}

async function main(): Promise<void> {
  const posts = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => matter(fs.readFileSync(path.join(postsDir, f), 'utf8')))
    .filter((post) => BOLD_HEADING.test(post.content));
  console.log(
    `📚 ${posts.length} local posts have bold headings${apply ? '' : ' (dry run, pass --apply to write)'}`,
  );
  for (const { data } of posts) {
    await walk(data.page_id, data.title);
  }
  console.log(
    apply
      ? `✅ Fixed ${fixed}/${found} headings, ${failed} failed`
      : `👀 Found ${found} bold headings`,
  );
  if (failed) process.exitCode = 1;
}

void main();
