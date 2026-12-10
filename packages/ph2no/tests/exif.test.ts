import { describe, expect, it } from 'vitest';
import { formatDevice, formatExifDate, formatShutter } from '../src/exif.ts';

describe('exif formatting', () => {
  it('formatDevice 归一化品牌', () => {
    expect(formatDevice('Apple', 'iPhone 18 Pro Max')).toBe('iPhone 18 Pro Max');
    expect(formatDevice('FUJIFILM', 'X100VI')).toBe('Fujifilm X100VI');
    expect(formatDevice('Canon', 'Canon EOS R5')).toBe('Canon EOS R5');
    expect(formatDevice(undefined, undefined)).toBeUndefined();
  });

  it('formatShutter', () => {
    expect(formatShutter(0.004)).toBe('1/250');
    expect(formatShutter(2)).toBe('2s');
    expect(formatShutter(0)).toBeUndefined();
  });

  it('formatExifDate', () => {
    expect(formatExifDate('2026:12:10 15:30:00')).toBe('2026-12-10T15:30:00');
    expect(formatExifDate('2026:12:10 15:30:00', '+08:00')).toBe('2026-12-10T15:30:00+08:00');
    expect(formatExifDate('0000:00:00 00:00:00')).toBeUndefined();
    expect(formatExifDate('garbage')).toBeUndefined();
  });
});
