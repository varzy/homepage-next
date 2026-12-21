import fs from 'fs';
import path from 'path';
import { FetchResult } from './types';

// ─── Notion property helpers ──────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getTextProperty = (prop: any): string => {
  if (!prop) return '';
  if (prop.type === 'title') return prop.title.map((t: any) => t.plain_text).join('');
  if (prop.type === 'rich_text') return prop.rich_text.map((t: any) => t.plain_text).join('');
  return '';
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getSelectProperty = (prop: any): string => prop?.select?.name || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getSelectIdProperty = (prop: any): string => prop?.select?.id || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getMultiSelectProperty = (prop: any): string[] =>
  prop?.multi_select?.map((item: any) => item.name) || [];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getUrlProperty = (prop: any): string => prop?.url || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getNumberProperty = (prop: any): number | null => prop?.number ?? null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getPlaceProperty = (prop: any): { lat: number; lon: number; name: string } | null =>
  prop?.place
    ? {
        lat: prop.place.lat,
        lon: prop.place.lon,
        name: prop.place.name || prop.place.address || '',
      }
    : null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getCheckboxProperty = (prop: any): boolean => prop?.checkbox ?? false;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDateProperty = (prop: any): string => prop?.date?.start || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getLastEditedTimeProperty = (prop: any): string => prop?.last_edited_time || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getFilesProperty = (prop: any): string => {
  const files = prop?.files;
  if (!Array.isArray(files) || files.length === 0) return '';
  const first = files[0];
  if (first.type === 'file') return first.file.url;
  if (first.type === 'external') return first.external.url;
  return '';
};

// ─── Markdown generation ─────────────────────────────────────────────────────

type FrontmatterValue = string | number | boolean | null | undefined | string[];

/**
 * 字符串按 JSON 转义（同时也是合法的 YAML 双引号串），数字/布尔原样，
 * null 写成 ""；undefined 表示字段缺省，由调用方省略。
 */
const toYamlValue = (value: FrontmatterValue): string => {
  if (value === null || value === undefined) return '""';
  if (Array.isArray(value)) return `[${value.map((item) => JSON.stringify(item)).join(', ')}]`;
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
};

/**
 * 通用 frontmatter 序列化：字段顺序即对象声明顺序，值为 undefined 的字段不写入。
 * 作为 `generateContent` 的默认实现，纯字段型集合无需再手写模板。
 */
export function generateFrontmatter(meta: object, content: string): string {
  const lines = Object.entries(meta)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${toYamlValue(value)}`);
  return `---\n${lines.join('\n')}\n---\n\n${content}`;
}

// ─── File system helpers ──────────────────────────────────────────────────────

export function cleanupOrphanedFiles(
  dir: string,
  publishedIds: Set<string>,
  result: FetchResult,
): void {
  try {
    const files = fs.readdirSync(dir);
    let checked = 0;
    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      checked++;
      const id = file.replace(/\.md$/, '');
      if (!publishedIds.has(id)) {
        try {
          fs.unlinkSync(path.join(dir, file));
          result.deleted++;
          console.log(`🗑️ Deleted orphaned file: ${file}`);
        } catch (err) {
          result.errors++;
          console.error(`❌ Failed to delete orphaned file ${file}:`, err);
        }
      }
    }
    console.log(`🧹 Orphan cleanup checked ${checked} files in ${dir}`);
  } catch (err) {
    result.errors++;
    console.error('❌ Failed during orphaned files cleanup:', err);
  }
}

// ─── Rich text helpers ────────────────────────────────────────────────────────

/** 去掉 rich text 的加粗，转成可回写 Notion 的请求格式；没有加粗时返回 null。 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function unboldRichText(items: any[]): any[] | null {
  if (!items.some((t) => t.annotations?.bold)) return null;
  return items.map((t) => ({
    type: t.type,
    [t.type]: t[t.type],
    annotations: { ...t.annotations, bold: false },
  }));
}
