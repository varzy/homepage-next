/**
 * content/ 下 Markdown 文件的 frontmatter 格式。
 *
 * 写入方是 scripts/fetch-*.ts，读取方是 src/loaders/*，两边都以这里为准。
 * 页面使用的数据类型（PostMeta、MomentMeta 等）由各 loader 自行定义。
 */

export interface SyncMetadata {
  page_id: string;
  last_edited_time: string;
  last_fetched_time: string | null;
}

export interface PostMetadata extends SyncMetadata {
  title: string;
  category: string;
  type: string;
  status: string;
  tags: string[];
  date: string;
  slug: string;
  summary: string;
  icon?: string;
}

export interface PageMetadata extends SyncMetadata {
  title: string;
  slug: string;
  status: string;
}

export interface KotobaMetadata extends SyncMetadata {
  title: string;
  status: string;
  tags: string[];
  title_url: string;
  with_title: boolean;
  published_time: string;
}

export interface TasteMetadata extends SyncMetadata {
  title: string;
  alias?: string;
  status: string;
  category: string;
  cover: string;
  url?: string;
  label?: string;
}

export interface MomentMetadata extends SyncMetadata {
  title: string;
  brief: string;
  status: string;
  photo: string;
  width: number | null;
  height: number | null;
  album: string;
  /** album 选项在 Notion 中的固定 id；重命名相册不会变 */
  album_id: string;
  device: string;
  lens: string;
  /** 拍摄城市（Notion select，手动维护），如 "Beijing" */
  city: string;
  date_taken: string;
  place_lat: number | null;
  place_lon: number | null;
  place_name: string;
  aperture: number | null;
  shutter_speed: string;
  iso: number | null;
  focal_length: number | null;
}

/**
 * loader 从磁盘读回的 frontmatter：旧文件可能缺字段，脚本会把 null 写成 ""。
 */
export type StoredFrontmatter<T> = {
  [K in keyof T]?: null extends T[K] ? Exclude<T[K], null> | '' : T[K];
};
