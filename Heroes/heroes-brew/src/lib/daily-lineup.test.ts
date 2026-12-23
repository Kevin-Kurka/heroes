import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, expect, it } from 'vitest';
import { DAILY_SPECIALS, specialForDay } from './daily-lineup';

const ROOT = resolve(__dirname, '../..');

describe('daily lineup', () => {
  it('has no Tuesday special', () => {
    expect(specialForDay('Tuesday')).toBeUndefined();
    expect(DAILY_SPECIALS.map((s) => s.day)).toEqual(['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
  });

  it('matches specials by day name', () => {
    expect(specialForDay('Wednesday')?.name).toBe('Wings & Well Wednesday');
  });

  it.each([
    'src/app/llms.txt/route.ts',
    'src/app/menu/printable/PrintableMenuClient.tsx',
    'src/app/api/og/special/route.tsx',
    'src/lib/faq.ts',
    'src/lib/landing-pages.ts',
    'src/lib/special-posters.ts',
    'scripts/sheet-auto-publisher.gs',
  ])('%s no longer promotes Taco Tuesday', (file) => {
    expect(readFileSync(resolve(ROOT, file), 'utf8')).not.toMatch(/taco[ %0-9-]*tuesday|village tacos|key: 'taco'/i);
  });
});
