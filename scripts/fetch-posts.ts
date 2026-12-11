#!/usr/bin/env tsx

import 'dotenv/config';
import type { PostMetadata } from '../src/types/frontmatter';
import { runNotionFetch } from './notion-database-fetcher';
import {
  getTextProperty,
  getSelectProperty,
  getMultiSelectProperty,
  getDateProperty,
} from './utils';

void runNotionFetch<PostMetadata>({
  databaseId: process.env.NOTION_POSTS_DATABASE_ID,
  collection: 'posts',
  label: 'posts',
  filters: [{ property: 'type', select: { equals: 'Post' } }],
  sorts: [{ property: 'date', direction: 'descending' }],
  extractMetadata(page) {
    const properties = page.properties;
    const icon = page.icon?.type === 'emoji' ? (page.icon.emoji as string) : undefined;
    return {
      page_id: page.id,
      title: getTextProperty(properties.title),
      category: getSelectProperty(properties.category),
      type: getSelectProperty(properties.type),
      status: getSelectProperty(properties.status),
      tags: getMultiSelectProperty(properties.tags),
      date: getDateProperty(properties.date),
      slug: getTextProperty(properties.slug),
      summary: getTextProperty(properties.summary),
      last_edited_time: page.last_edited_time,
      last_fetched_time: getDateProperty(properties.last_fetched_time),
      icon,
    };
  },
  getFileKey: (e) => e.slug,
  getConvertIdentifier: (e) => e.slug,
});
