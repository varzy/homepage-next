import exifr from 'exifr';

export interface PhotoExif {
  device?: string;
  lens?: string;
  /** 拍摄时间，ISO 8601；设备记录了时区偏移时带偏移，否则为无时区的本地时间 */
  dateTaken?: string;
  lat?: number;
  lon?: number;
  aperture?: number;
  shutterSpeed?: string;
  iso?: number;
  /** 35mm 等效焦距，缺失时回退到实际焦距 */
  focalLength?: number;
}

/** FNumber 常带浮点噪声（1.7999…），保留一位小数。 */
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Notion 的 select 选项名不允许含逗号。 */
const selectSafe = (s: string) => s.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();

/** "Apple" + "iPhone 18 Pro Max" → "iPhone 18 Pro Max"；"FUJIFILM" + "X100VI" → "Fujifilm X100VI"。 */
export function formatDevice(make?: string, model?: string): string | undefined {
  const mk = make?.trim();
  const md = model?.trim();
  if (!md) return mk ? selectSafe(mk) : undefined;
  if (!mk || mk === 'Apple' || md.toLowerCase().startsWith(mk.toLowerCase())) {
    return selectSafe(md);
  }
  const brand = mk === mk.toUpperCase() ? mk[0] + mk.slice(1).toLowerCase() : mk;
  return selectSafe(`${brand} ${md}`);
}

/** 0.004 → "1/250"，2 → "2s"。 */
export function formatShutter(t?: number): string | undefined {
  if (!t || t <= 0) return undefined;
  return t < 1 ? `1/${Math.round(1 / t)}` : `${t}s`;
}

/** EXIF 日期 "2026:12:10 15:30:00" + 可选偏移 "+08:00" → "2026-12-10T15:30:00+08:00"。 */
export function formatExifDate(raw?: string, offset?: string): string | undefined {
  const m = raw?.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
  if (!m || m[1] === '0000') return undefined;
  const tz = offset && /^[+-]\d{2}:\d{2}$/.test(offset) ? offset : '';
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${tz}`;
}

export async function readExif(buffer: Buffer): Promise<PhotoExif> {
  // reviveValues:false 保留日期原始字符串，避免被按本机时区解释
  const tags = await exifr
    .parse(buffer, { reviveValues: false, translateValues: false })
    .catch(() => undefined);
  const gps = await exifr.gps(buffer).catch(() => undefined);
  if (!tags && !gps) return {};

  const focal = tags?.FocalLengthIn35mmFormat ?? tags?.FocalLength;
  return {
    device: formatDevice(tags?.Make, tags?.Model),
    lens: tags?.LensModel ? selectSafe(String(tags.LensModel)) : undefined,
    dateTaken: formatExifDate(
      tags?.DateTimeOriginal ?? tags?.CreateDate,
      tags?.OffsetTimeOriginal ?? tags?.OffsetTime,
    ),
    lat: gps?.latitude,
    lon: gps?.longitude,
    aperture: tags?.FNumber ? round1(tags.FNumber) : undefined,
    shutterSpeed: formatShutter(tags?.ExposureTime),
    iso: tags?.ISO,
    focalLength: focal ? round1(focal) : undefined,
  };
}
