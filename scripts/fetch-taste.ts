#!/usr/bin/env tsx

import 'dotenv/config';
import type { TasteMetadata } from '../src/types/frontmatter';
import { runNotionFetch } from './notion-database-fetcher';
import {
  getTextProperty,
  getSelectProperty,
  getUrlProperty,
  getFilesProperty,
  getLastEditedTimeProperty,
  getDateProperty,
} from './utils';

void runNotionFetch<TasteMetadata>({
  databaseId: process.env.NOTION_TASTE_DATABASE_ID,
  collection: 'taste',
  label: 'taste',
  sorts: [{ property: 'category', direction: 'ascending' }],
  extractMetadata(page) {
    const p = page.properties;
    return {
      page_id: page.id,
      title: getTextProperty(p.title),
      alias: getTextProperty(p.alias),
      status: getSelectProperty(p.status),
      category: getSelectProperty(p.category),
      cover: getFilesProperty(p.cover),
      url: getUrlProperty(p.url) || undefined,
      label: getTextProperty(p.label) || undefined,
      last_edited_time: getLastEditedTimeProperty(p.last_edited_time),
      last_fetched_time: getDateProperty(p.last_fetched_time) || null,
    };
  },
  getFileKey: (e) => e.page_id,
  getConvertIdentifier: (e) => e.page_id.replace(/-/g, '').slice(0, 8),
});
