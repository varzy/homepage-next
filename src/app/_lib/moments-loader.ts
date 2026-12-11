import { createHash } from 'crypto';
import path from 'path';
import { CacheManager, FileUtils, listMarkdownFiles } from './content-utils';

const PHOTOS_DIR = path.join(process.cwd(), 'content/moments');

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
  album: string;
  /** 相册的固定 id（URL 安全的字母数字串），无相册时为空 */
  album_id: string;
  device: string;
  lens: string;
  /** ISO 8601，可能带时区偏移 */
  date_taken: string;
  place?: { lat: number; lon: number; name: string };
  aperture?: number;
  shutter_speed: string;
  iso?: number;
  focal_length?: number;
}

export interface PhotoYearGroup {
  /** 拍摄年份（取 date_taken 的本地年份）；无拍摄时间的为 undefined，排在最后 */
  year?: string;
  photos: MomentMeta[];
}

export interface Album {
  /** 固定 id，用于 URL */
  id: string;
  /** Notion 中的原始值，如 "202604-青岛海岸线遛弯" */
  name: string;
  /** 去掉日期前缀后的展示名 */
  title: string;
  year?: string;
  month?: string;
  /** 按拍摄时间正序（相册从头讲起），封面取前三张 */
  photos: MomentMeta[];
}

export interface AlbumGroup {
  /** 年份；无日期相册为 undefined，且排在最前 */
  year?: string;
  albums: Album[];
}

/** frontmatter 中的空值统一写作 ""，数字列为空时需还原为 undefined。 */
const num = (v: unknown): number | undefined => (typeof v === 'number' ? v : undefined);
const str = (v: unknown): string => (typeof v === 'string' ? v : '');

/**
 * 相册 id：取 Notion select 选项 id（重命名不变）的字母数字前 8 位，用作 URL 段。
 * 旧内容缺少 album_id 时，退回到相册名的哈希，保证构建不中断。
 */
function toAlbumId(optionId: string, name: string): string {
  if (!name) return '';
  const clean = optionId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
  return clean || createHash('sha1').update(name).digest('hex').slice(0, 8);
}

const photosCache = new CacheManager<MomentMeta[]>();

/** 全部已发布的照片，按拍摄时间倒序（无拍摄时间的排最后）。 */
export async function getAllPhotos(): Promise<MomentMeta[]> {
  const cached = photosCache.get();
  if (cached) return cached;

  if (!FileUtils.dirExists(PHOTOS_DIR)) {
    console.warn(`Photos directory does not exist: ${PHOTOS_DIR}`);
    return [];
  }

  const files = await listMarkdownFiles(PHOTOS_DIR);
  const photos: MomentMeta[] = [];
  for (const filePath of files) {
    const parsed = FileUtils.parseFrontmatter<Record<string, unknown>>(filePath);
    if (!parsed) continue;
    const d = parsed.data;
    if (!str(d.page_id) || !str(d.photo)) continue;

    const lat = num(d.place_lat);
    const lon = num(d.place_lon);
    photos.push({
      page_id: str(d.page_id),
      slug: str(d.page_id).replace(/-/g, '').slice(-12),
      title: str(d.title),
      brief: str(d.brief),
      src: str(d.photo),
      width: num(d.width),
      height: num(d.height),
      album: str(d.album),
      album_id: toAlbumId(str(d.album_id), str(d.album)),
      device: str(d.device),
      lens: str(d.lens),
      date_taken: str(d.date_taken),
      place:
        lat !== undefined && lon !== undefined ? { lat, lon, name: str(d.place_name) } : undefined,
      aperture: num(d.aperture),
      shutter_speed: str(d.shutter_speed),
      iso: num(d.iso),
      focal_length: num(d.focal_length),
    });
  }

  // ISO 字符串带不同时区偏移时需按绝对时间比较
  const time = (p: MomentMeta) => (p.date_taken ? Date.parse(p.date_taken) : -Infinity);
  photos.sort((a, b) => time(b) - time(a));

  photosCache.set(photos);
  return photos;
}

/** "202604-青岛海岸线遛弯" → 年月 + 标题；不带日期的原样作为标题。 */
export function parseAlbumName(name: string): Pick<Album, 'title' | 'year' | 'month'> {
  const m = name.match(/^(\d{4})(0[1-9]|1[0-2])-(.+)$/);
  return m ? { year: m[1], month: m[2], title: m[3].trim() } : { title: name };
}

const time = (p: MomentMeta) => (p.date_taken ? Date.parse(p.date_taken) : -Infinity);

/** 把照片按相册聚合，再按年份分组：无日期相册在最前，其后年份倒序。无相册的照片忽略。 */
export function groupAlbums(photos: MomentMeta[]): AlbumGroup[] {
  const byId = new Map<string, MomentMeta[]>();
  for (const p of photos) {
    if (!p.album_id) continue;
    byId.set(p.album_id, [...(byId.get(p.album_id) ?? []), p]);
  }

  const albums: Album[] = [...byId].map(([id, list]) => {
    // 同一 id 的照片相册名一致（仅重命名后、尚未重新同步时可能不同，取第一张的）
    const name = list[0].album;
    return {
      id,
      name,
      ...parseAlbumName(name),
      photos: [...list].sort((a, b) => time(a) - time(b)),
    };
  });

  // 同组内：有日期的按月份倒序；无日期的按最新照片倒序
  const latest = (a: Album) => time(a.photos[a.photos.length - 1]);
  albums.sort((a, b) => (b.month ?? '').localeCompare(a.month ?? '') || latest(b) - latest(a));

  const groups = new Map<string | undefined, Album[]>();
  for (const a of albums) groups.set(a.year, [...(groups.get(a.year) ?? []), a]);

  return [...groups]
    .map(([year, list]) => ({ year, albums: list }))
    .sort((a, b) =>
      a.year && b.year ? b.year.localeCompare(a.year) : a.year ? 1 : b.year ? -1 : 0,
    );
}

/** 按拍摄年份分组，年份倒序；组内保持传入顺序（getAllPhotos 为时间倒序）。 */
export function groupPhotosByYear(photos: MomentMeta[]): PhotoYearGroup[] {
  const byYear = new Map<string | undefined, MomentMeta[]>();
  for (const p of photos) {
    const year = p.date_taken ? p.date_taken.slice(0, 4) : undefined;
    byYear.set(year, [...(byYear.get(year) ?? []), p]);
  }
  return [...byYear]
    .map(([year, list]) => ({ year, photos: list }))
    .sort((a, b) =>
      a.year && b.year ? b.year.localeCompare(a.year) : a.year ? -1 : b.year ? 1 : 0,
    );
}
