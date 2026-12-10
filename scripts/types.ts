export interface FetchResult {
  updated: number;
  errors: number;
  deleted: number;
}

export type SyncMode = 'incremental' | 'full-sync' | 'force';

export interface FetchStateEntry {
  lastSuccessfulRun: string;
  lastFullSync: string;
}

export interface FetchState {
  [label: string]: FetchStateEntry;
}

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

export interface PhotoMetadata extends SyncMetadata {
  title: string;
  brief: string;
  status: string;
  /** 图片 CDN 地址（photo 文件列，缺失时回退 url 列） */
  photo: string;
  width: number | null;
  height: number | null;
  album: string;
  /** album 选项在 Notion 中的固定 id；重命名相册不会变 */
  album_id: string;
  device: string;
  lens: string;
  date_taken: string;
  place_lat: number | null;
  place_lon: number | null;
  place_name: string;
  aperture: number | null;
  shutter_speed: string;
  iso: number | null;
  focal_length: number | null;
}
