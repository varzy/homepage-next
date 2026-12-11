import { describe, expect, it } from 'vitest';
import {
  groupAlbums,
  groupMomentsByYear,
  parseAlbumName,
  type MomentMeta,
} from '../src/loaders/moments-loader';

const photo = (id: string, album: string, date: string): MomentMeta => ({
  page_id: id,
  slug: id,
  title: id,
  brief: '',
  src: `https://cdn.varzy.me/photos/${id}.webp`,
  album,
  album_id: album ? `id-${album}` : '',
  device: '',
  lens: '',
  date_taken: date,
  shutter_speed: '',
});

describe('parseAlbumName', () => {
  it('解析带日期的相册名', () => {
    expect(parseAlbumName('202604-青岛海岸线遛弯')).toEqual({
      year: '2026',
      month: '04',
      title: '青岛海岸线遛弯',
    });
  });
  it('不带日期（含数字开头但非年月）原样返回', () => {
    expect(parseAlbumName('老家轶事')).toEqual({ title: '老家轶事' });
    expect(parseAlbumName('迪拜差旅2.0')).toEqual({ title: '迪拜差旅2.0' });
    expect(parseAlbumName('202613-x')).toEqual({ title: '202613-x' });
  });
});

describe('groupAlbums', () => {
  const photos = [
    photo('a', '202604-青岛', '2026-04-03T10:00:00+08:00'),
    photo('b', '202604-青岛', '2026-04-01T10:00:00+08:00'),
    photo('c', '202511-上海', '2025-11-02T10:00:00+08:00'),
    photo('d', '202606-杭州', '2026-06-02T10:00:00+08:00'),
    photo('e', '老家轶事', '2024-02-02T10:00:00+08:00'),
    photo('f', '', '2026-04-02T10:00:00+08:00'),
  ];
  const groups = groupAlbums(photos);

  it('无日期在最前，其后年份倒序，忽略无相册照片', () => {
    expect(groups.map((g) => g.year)).toEqual([undefined, '2026', '2025']);
    expect(groups.flatMap((g) => g.albums).flatMap((a) => a.moments).length).toBe(5);
  });
  it('同年内按月份倒序，相册内照片按拍摄时间正序', () => {
    expect(groups[1].albums.map((a) => a.title)).toEqual(['杭州', '青岛']);
    expect(groups[1].albums[1].moments.map((p) => p.page_id)).toEqual(['b', 'a']);
  });
});

describe('groupMomentsByYear', () => {
  it('年份倒序，无拍摄时间的在最后，组内保持顺序', () => {
    const groups = groupMomentsByYear([
      photo('a', '', '2026-12-01T10:00:00+08:00'),
      photo('b', '', '2026-01-01T10:00:00+08:00'),
      photo('c', '', ''),
      photo('d', '', '2025-06-01T10:00:00+08:00'),
    ]);
    expect(groups.map((g) => g.year)).toEqual(['2026', '2025', undefined]);
    expect(groups[0].moments.map((p) => p.page_id)).toEqual(['a', 'b']);
  });
});
