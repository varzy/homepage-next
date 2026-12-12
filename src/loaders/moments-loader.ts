import path from 'path';
import type { MomentMetadata, StoredFrontmatter } from '@/types/frontmatter';
import { CacheManager, FileUtils, listMarkdownFiles } from './content-utils';

const MOMENTS_DIR = path.join(process.cwd(), 'content/moments');

type MomentFrontmatterData = StoredFrontmatter<MomentMetadata>;

/** 可按其浏览照片的维度（相机、城市）：name 为 Notion 原值，slug 用于 URL */
export interface MomentFacet {
  /** 如 "iPhone 18 Pro Max" */
  name: string;
  /** 如 "iphone-18-pro-max" */
  slug: string;
}

export type MomentFacetKey = 'camera' | 'city';

export interface MomentAlbumRef {
  /** 固定 id（URL 安全的字母数字串），用于 URL */
  id: string;
  /** Notion 中的原始值，如 "202604-青岛海岸线遛弯" */
  name: string;
  /** 去掉日期前缀后的展示名，如 "青岛海岸线遛弯" */
  title: string;
  year?: string;
  month?: string;
}

export interface MomentMeta {
  page_id: string;
  /** URL 用的短标识：page_id 最后一段（12 位十六进制，前缀相同的 id 不会冲突） */
  slug: string;
  title: string;
  brief: string;
  /** 图片 CDN 地址 */
  src: string;
  width?: number;
  height?: number;
  album?: MomentAlbumRef;
  camera?: MomentFacet;
  city?: MomentFacet;
  lens: string;
  /** ISO 8601，带拍摄地的时区偏移 */
  date_taken: string;
  place?: { lat: number; lon: number; name: string };
  aperture?: number;
  shutter_speed: string;
  iso?: number;
  focal_length?: number;
}

export interface MomentYearGroup {
  /** 拍摄当地的年份；无拍摄时间的为 undefined */
  year?: string;
  moments: MomentMeta[];
}

export interface Album extends MomentAlbumRef {
  /** 按拍摄时间倒序 */
  moments: MomentMeta[];
}

export interface AlbumGroup {
  /** 年份；无日期相册为 undefined */
  year?: string;
  albums: Album[];
}

/** 空值在 frontmatter 中写作 ""；不能用 `||`，因为 0 是合法的经纬度。 */
const toNumber = (v: number | '' | undefined): number | undefined =>
  typeof v === 'number' ? v : undefined;

/** Notion select 选项 id（重命名相册不变）取字母数字前 8 位，作为 URL 段。 */
const toAlbumId = (optionId: string): string => optionId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);

/** "iPhone 18 Pro Max" → "iphone-18-pro-max"：转小写，非字母数字的连续字符换成 "-"。 */
export const toSlug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

const toFacet = (name: string | undefined): MomentFacet | undefined => {
  const slug = toSlug(name || '');
  return slug ? { name: name!.trim(), slug } : undefined;
};

/** "202604-青岛海岸线遛弯" → 年月 + 标题；不带日期的原样作为标题。 */
export function parseAlbumName(name: string): Pick<MomentAlbumRef, 'title' | 'year' | 'month'> {
  const m = name.match(/^(\d{4})(0[1-9]|1[0-2])-(.+)$/);
  return m ? { year: m[1], month: m[2], title: m[3].trim() } : { title: name };
}

function buildMomentMeta(data: MomentFrontmatterData): MomentMeta {
  const page_id = data.page_id || '';
  const albumName = data.album || '';
  const albumId = toAlbumId(data.album_id || '');
  const lat = toNumber(data.place_lat);
  const lon = toNumber(data.place_lon);

  return {
    page_id,
    slug: page_id.replace(/-/g, '').slice(-12),
    title: data.title || '',
    brief: data.brief || '',
    src: data.photo || '',
    width: toNumber(data.width),
    height: toNumber(data.height),
    album:
      albumName && albumId
        ? { id: albumId, name: albumName, ...parseAlbumName(albumName) }
        : undefined,
    camera: toFacet(data.device),
    city: toFacet(data.city),
    lens: data.lens || '',
    date_taken: data.date_taken || '',
    place:
      lat !== undefined && lon !== undefined
        ? { lat, lon, name: data.place_name || '' }
        : undefined,
    aperture: toNumber(data.aperture),
    shutter_speed: data.shutter_speed || '',
    iso: toNumber(data.iso),
    focal_length: toNumber(data.focal_length),
  };
}

/** 拍摄时间戳。date_taken 的时区偏移各不相同，须按绝对时间比较；无拍摄时间视为最早。 */
const takenAt = (m: MomentMeta): number => (m.date_taken ? Date.parse(m.date_taken) : -Infinity);

/** 按年份倒序；year 为 undefined 的组排在最前或最后。 */
const byYearDesc =
  (undated: 'first' | 'last') =>
  (a: { year?: string }, b: { year?: string }): number => {
    if (a.year === b.year) return 0;
    if (!a.year) return undated === 'first' ? -1 : 1;
    if (!b.year) return undated === 'first' ? 1 : -1;
    return b.year.localeCompare(a.year);
  };

const momentsCache = new CacheManager<MomentMeta[]>();

/** 全部照片，按拍摄时间倒序（无拍摄时间的排最后）。 */
export async function getAllMoments(): Promise<MomentMeta[]> {
  const cached = momentsCache.get();
  if (cached) return cached;

  if (!FileUtils.dirExists(MOMENTS_DIR)) {
    console.warn(`Moments directory does not exist: ${MOMENTS_DIR}`);
    return [];
  }

  const files = await listMarkdownFiles(MOMENTS_DIR);

  const moments = files
    .map((filePath) => {
      const parsed = FileUtils.parseFrontmatter<MomentFrontmatterData>(filePath);
      if (!parsed) return null;
      return buildMomentMeta(parsed.data);
    })
    .filter((m): m is MomentMeta => m !== null && m.page_id !== '' && m.src !== '')
    .sort((a, b) => takenAt(b) - takenAt(a));

  momentsCache.set(moments);
  return moments;
}

/** 按相册聚合，再按年份分组：无日期相册在最前，其后年份倒序。无相册的照片忽略。 */
export function groupAlbums(moments: MomentMeta[]): AlbumGroup[] {
  const byAlbum = Map.groupBy(
    moments.filter((m) => m.album),
    (m) => m.album!.id,
  );

  const albums: Album[] = [...byAlbum].map(([, list]) => ({
    // 同一 id 的相册名一致（仅重命名后、尚未重新同步时可能不同，取最新一张的）
    ...list[0].album!,
    moments: list.toSorted((a, b) => takenAt(b) - takenAt(a)),
  }));

  // 同组内：有日期的按月份倒序；无日期的按最新照片倒序
  const latest = (a: Album) => takenAt(a.moments[0]);
  albums.sort((a, b) => (b.month ?? '').localeCompare(a.month ?? '') || latest(b) - latest(a));

  return [...Map.groupBy(albums, (a) => a.year)]
    .map(([year, list]) => ({ year, albums: list }))
    .sort(byYearDesc('first'));
}

/** 某维度（相机、城市）下出现过的全部取值，按 slug 去重、按名称排序。 */
export function listFacets(moments: MomentMeta[], key: MomentFacetKey): MomentFacet[] {
  const bySlug = new Map<string, MomentFacet>();
  for (const m of moments) {
    const facet = m[key];
    if (facet && !bySlug.has(facet.slug)) bySlug.set(facet.slug, facet);
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** 某维度取值下的照片，保持传入顺序。 */
export function filterByFacet(
  moments: MomentMeta[],
  key: MomentFacetKey,
  slug: string,
): MomentMeta[] {
  return moments.filter((m) => m[key]?.slug === slug);
}

/**
 * 按拍摄年份分组：年份倒序，无拍摄时间的在最后；组内保持传入顺序。
 * date_taken 带拍摄地的时区偏移，截取前四位即为当地年份。
 */
export function groupMomentsByYear(moments: MomentMeta[]): MomentYearGroup[] {
  return [...Map.groupBy(moments, (m) => m.date_taken.slice(0, 4) || undefined)]
    .map(([year, list]) => ({ year, moments: list }))
    .sort(byYearDesc('last'));
}
