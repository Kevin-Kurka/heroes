import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { NFL_WEEK, getGameOfTheWeek, isNflWeekCurrent } from './nfl-week';

describe('NFL_WEEK', () => {
  it('features Lions at Bears as game of the week', () => {
    const g = getGameOfTheWeek();
    expect(`${g.away} at ${g.home}`).toBe('Lions at Bears');
    expect(g.when).toBe('Sun Jan 3 · 1:25 PM PT · FOX');
  });

  it('lists the full 16-game Week 17 slate with no team twice', () => {
    expect(NFL_WEEK.number).toBe(17);
    expect(NFL_WEEK.games).toHaveLength(16);
    expect(new Set(NFL_WEEK.games.flatMap((g) => [g.away, g.home])).size).toBe(32);
  });

  it('expires after Monday night so the site never shows an old week', () => {
    expect(isNflWeekCurrent(new Date('2027-01-04T21:00:00-08:00'))).toBe(true);
    expect(isNflWeekCurrent(new Date('2027-01-05T00:00:00-08:00'))).toBe(false);
  });

  it('ships the game-of-the-week poster files', () => {
    const g = getGameOfTheWeek();
    for (const src of [g.feedSrc!, g.storySrc!]) {
      expect(existsSync(resolve(__dirname, '../../public', src.slice(1))), src).toBe(true);
    }
  });
});
