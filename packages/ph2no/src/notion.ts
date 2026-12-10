import { Client } from '@notionhq/client';
import type { PhotoExif } from './exif.ts';

type Properties = Parameters<Client['pages']['create']>[0]['properties'];

/** 数据库需要的列（snake_case）。title / device / place / date_taken / album 已存在，缺失时也会补齐。 */
const SCHEMA = {
  url: { url: {} },
  photo: { files: {} },
  brief: { rich_text: {} },
  width: { number: {} },
  height: { number: {} },
  device: { select: {} },
  lens: { select: {} },
  place: { place: {} },
  date_taken: { date: {} },
  album: { select: {} },
  // 以下三列是站点同步脚本（scripts/fetch-photos.ts）依赖的通用列
  status: { select: {} },
  last_edited_time: { last_edited_time: {} },
  last_fetched_time: { date: {} },
  aperture: { number: {} },
  shutter_speed: { rich_text: {} },
  iso: { number: {} },
  focal_length: { number: {} },
} as const;

export interface PhotoRecord extends PhotoExif {
  title: string;
  url: string;
  width: number;
  height: number;
  album?: string;
}

export class PhotosDatabase {
  private notion: Client;

  constructor(
    token: string,
    private dataSourceId: string,
  ) {
    this.notion = new Client({ auth: token });
  }

  /** 补齐缺失的列，幂等。 */
  async ensureSchema(): Promise<void> {
    const ds = await this.notion.dataSources.retrieve({ data_source_id: this.dataSourceId });
    const missing = Object.fromEntries(
      Object.entries(SCHEMA).filter(([name]) => !(name in ds.properties)),
    );
    if (Object.keys(missing).length === 0) return;
    console.log(`🛠  Adding Notion columns: ${Object.keys(missing).join(', ')}`);
    await this.notion.dataSources.update({
      data_source_id: this.dataSourceId,
      properties: missing as never,
    });
  }

  /** url 是内容寻址的，所以按 url 判重即可（files 类型的 photo 列无法筛选，故保留 url 列）。 */
  async exists(url: string): Promise<boolean> {
    const res = await this.notion.dataSources.query({
      data_source_id: this.dataSourceId,
      filter: { property: 'url', url: { equals: url } },
      page_size: 1,
    });
    return res.results.length > 0;
  }

  async create(p: PhotoRecord): Promise<void> {
    const properties: Properties = {
      title: { title: [{ text: { content: p.title } }] },
      url: { url: p.url },
      photo: { files: [{ name: p.title, type: 'external', external: { url: p.url } }] },
      width: { number: p.width },
      height: { number: p.height },
      status: { select: { name: 'Published' } },
    };
    if (p.device) properties.device = { select: { name: p.device } };
    if (p.lens) properties.lens = { select: { name: p.lens } };
    if (p.album) properties.album = { select: { name: p.album } };
    if (p.dateTaken) properties.date_taken = { date: { start: p.dateTaken } };
    if (p.lat !== undefined && p.lon !== undefined) {
      properties.place = { place: { lat: p.lat, lon: p.lon } };
    }
    if (p.aperture) properties.aperture = { number: p.aperture };
    if (p.shutterSpeed)
      properties.shutter_speed = { rich_text: [{ text: { content: p.shutterSpeed } }] };
    if (p.iso) properties.iso = { number: p.iso };
    if (p.focalLength) properties.focal_length = { number: p.focalLength };

    await this.notion.pages.create({
      parent: { type: 'data_source_id', data_source_id: this.dataSourceId },
      properties,
    });
  }
}
