#!/usr/bin/env tsx

import 'dotenv/config';
import { runNotionFetch } from './notion-database-fetcher';
import type { PhotoMetadata } from './types';
import {
  getTextProperty,
  getSelectProperty,
  getSelectIdProperty,
  getUrlProperty,
  getFilesProperty,
  getNumberProperty,
  getPlaceProperty,
  getLastEditedTimeProperty,
  getDateProperty,
} from './utils';

/** 数字 / 空值写成 YAML 字面量，字符串用 JSON 转义（合法的 YAML 双引号串）。 */
const yaml = (v: string | number | null): string => (v === null ? '""' : JSON.stringify(v));

void runNotionFetch<PhotoMetadata>({
  databaseId: process.env.NOTION_MOMENTS_DATABASE_ID,
  collection: 'moments',
  label: 'moments',
  sorts: [{ property: 'date_taken', direction: 'descending' }],
  extractMetadata(page) {
    const p = page.properties;
    const place = getPlaceProperty(p.place);
    return {
      page_id: page.id,
      title: getTextProperty(p.title),
      brief: getTextProperty(p.brief),
      status: getSelectProperty(p.status),
      photo: getFilesProperty(p.photo) || getUrlProperty(p.url),
      width: getNumberProperty(p.width),
      height: getNumberProperty(p.height),
      album: getSelectProperty(p.album),
      album_id: getSelectIdProperty(p.album),
      device: getSelectProperty(p.device),
      lens: getSelectProperty(p.lens),
      date_taken: getDateProperty(p.date_taken),
      place_lat: place?.lat ?? null,
      place_lon: place?.lon ?? null,
      place_name: place?.name ?? '',
      aperture: getNumberProperty(p.aperture),
      shutter_speed: getTextProperty(p.shutter_speed),
      iso: getNumberProperty(p.iso),
      focal_length: getNumberProperty(p.focal_length),
      last_edited_time: getLastEditedTimeProperty(p.last_edited_time),
      last_fetched_time: getDateProperty(p.last_fetched_time) || null,
    };
  },
  getFileKey: (e) => e.page_id,
  // 照片页面没有正文图片，返回空串跳过正文图片处理
  getConvertIdentifier: () => '',
  generateContent(meta, content) {
    const { page_id, last_fetched_time, ...rest } = meta;
    const lines = Object.entries({ page_id, ...rest, last_fetched_time }).map(
      ([key, value]) => `${key}: ${yaml(value as string | number | null)}`,
    );
    return `---\n${lines.join('\n')}\n---\n\n${content}`;
  },
});
