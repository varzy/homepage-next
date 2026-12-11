import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compressImage } from '@zy/image-compression';
import { R2ImageUploader } from '@zy/notion-images';
import { config } from 'dotenv';
import sharp from 'sharp';
import { readExif } from './exif.ts';
import { PhotosDatabase } from './notion.ts';

// 仓库根目录的 .env（pnpm --filter 的 cwd 是 packages/ph2no）
config({ path: fileURLToPath(new URL('../../../.env', import.meta.url)), quiet: true });

const DEFAULT_DIR = join(homedir(), 'Desktop', 'PhotosPortal');
const R2_PREFIX = 'moments';
const IMAGE = { maxDimension: 2560, quality: 82 };
const IMAGE_EXT = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.heic',
  '.heif',
  '.webp',
  '.avif',
  '.tif',
  '.tiff',
]);

/** 递归收集图片；dir 下第一层子目录名即相册名，根目录的照片无相册。 */
async function scan(dir: string): Promise<{ path: string; album?: string }[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter(
      (e) => e.isFile() && !e.name.startsWith('.') && IMAGE_EXT.has(extname(e.name).toLowerCase()),
    )
    .map((e) => {
      const path = join(e.parentPath, e.name);
      const [first, ...rest] = relative(dir, path).split(sep);
      return { path, album: rest.length > 0 ? first : undefined };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required environment variable: ${name}`);
  return v;
}

async function main(): Promise<void> {
  const dir = resolve(process.argv[2] ?? DEFAULT_DIR);
  const files = await scan(dir);
  console.log(`📂 ${dir}: ${files.length} photo(s)`);
  if (files.length === 0) return;

  const db = new PhotosDatabase(
    requireEnv('NOTION_API_SECRET'),
    requireEnv('NOTION_MOMENTS_DATABASE_ID'),
  );
  const r2 = new R2ImageUploader();
  await db.ensureSchema();

  const stats = { created: 0, skipped: 0, failed: 0 };
  for (const { path, album } of files) {
    const name = basename(path);
    try {
      const original = await readFile(path);
      // 以原图内容哈希命名：同一张照片永远得到同一个 URL，重复执行天然幂等
      const hash = createHash('sha256').update(original).digest('hex').slice(0, 16);
      const exif = await readExif(original);
      // 按拍摄年份分目录；EXIF 无拍摄时间的放 undated
      const year = exif.dateTaken?.slice(0, 4) ?? 'undated';
      const key = `${R2_PREFIX}/${year}/${hash}.webp`;
      const url = r2.urlFor(key);

      if (await db.exists(url)) {
        console.log(`⏭  ${name}: already in Notion`);
        stats.skipped++;
        continue;
      }

      const large = await compressImage(original, name, { output: 'webp', ...IMAGE });
      const { width, height } = await sharp(large.buffer).metadata();
      if (!width || !height) throw new Error('cannot read output dimensions');

      const up = await r2.uploadToKey(key, large.buffer, large.contentType);
      await db.create({
        ...exif,
        title: basename(name, extname(name)),
        url: up.url,
        width,
        height,
        album,
      });
      console.log(`✅ ${name} → ${up.url}`);
      stats.created++;
    } catch (error) {
      console.error(`❌ ${name}:`, error);
      stats.failed++;
    }
  }

  console.log(`\nDone. created ${stats.created}, skipped ${stats.skipped}, failed ${stats.failed}`);
  if (stats.failed > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error('💥', error);
  process.exitCode = 1;
});
