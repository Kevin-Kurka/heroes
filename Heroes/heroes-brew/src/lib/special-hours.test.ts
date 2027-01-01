/**
 * FILE: special-hours.test.ts
 * PURPOSE: Lock dated holiday hours without shifting the weekly schedule.
 *
 * OVERVIEW:
 * Regular Friday stays 11:00 AM–midnight. December 25, 2026 Pacific is a
 * separate 9:00 AM–9:00 PM opening, including schema.org validFrom/validThrough,
 * the open/closed check, and the guest notice that drops off on December 26.
 * New Year's Day (January 1, 2027) is 9:00 AM–11:00 PM with breakfast and all
 * three college football quarterfinals; its notice drops off on January 2.
 *
 * DEPENDENCIES:
 * - ./special-hours.ts
 * - ./hours.ts
 * - ./menu.ts
 * - ./structured-data.ts
 * - ./faq.ts
 *
 * EXPORTS:
 * - (none — Vitest suite)
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Notice window, schema entry, isOpenNow override, FAQ/llms copy
 *
 * RELATED FILES:
 * - src/lib/special-hours.ts
 * - src/lib/early-bird.test.ts
 *
 * LAST UPDATED: 2026-12-31
 * MAINTAINER: American Heroes & Brew
 */
import { describe, expect, it } from 'vitest';
import { getPublicFaq } from './faq';
import { hoursForToday, isOpenNow } from './hours';
import { getRestaurantInfo } from './menu';
import {
  CHRISTMAS_DAY,
  NEW_YEARS_DAY,
  activeSpecialHours,
  pacificDateKey,
  specialDayLlmsBlock,
  specialOpeningHoursSpecifications,
  upcomingSpecialDay,
} from './special-hours';
import { getRestaurantJsonLd } from './structured-data';

/** UTC instant for a Pacific wall-clock time (December is PST, UTC−8). */
function pacific(year: number, month: number, day: number, hour: number, minute = 0): Date {
  return new Date(Date.UTC(year, month - 1, day, hour + 8, minute));
}

const weekly = () => getRestaurantInfo().hours;

describe('Christmas Day 2026 special hours', () => {
  it('keeps the regular weekly schedule unchanged', () => {
    expect(weekly()).toEqual([
      { dayOfWeek: 'Monday', open: '11:00 AM', close: '10:00 PM' },
      { dayOfWeek: 'Tuesday', open: '11:00 AM', close: '10:00 PM' },
      { dayOfWeek: 'Wednesday', open: '11:00 AM', close: '10:00 PM' },
      { dayOfWeek: 'Thursday', open: '11:00 AM', close: '10:00 PM' },
      { dayOfWeek: 'Friday', open: '11:00 AM', close: '12:00 AM' },
      { dayOfWeek: 'Saturday', open: '9:00 AM', close: '12:00 AM' },
      { dayOfWeek: 'Sunday', open: '9:00 AM', close: '10:00 PM' },
    ]);
  });

  it('names Pacific calendar dates, including the midnight boundary', () => {
    expect(pacificDateKey(pacific(2026, 12, 25, 23, 59))).toBe('2026-12-25');
    expect(pacificDateKey(pacific(2026, 12, 26, 0, 0))).toBe('2026-12-26');
  });

  it('shows the guest notice through Christmas Day and hides it on December 26', () => {
    expect(upcomingSpecialDay(pacific(2026, 12, 10, 12))).toBe(CHRISTMAS_DAY);
    expect(upcomingSpecialDay(pacific(2026, 12, 25, 23, 59))).toBe(CHRISTMAS_DAY);
    expect(upcomingSpecialDay(pacific(2026, 12, 26, 0, 0))).not.toBe(CHRISTMAS_DAY);
    expect(upcomingSpecialDay(pacific(2027, 1, 2, 12))).toBeNull();
  });

  it('overrides open/closed only on Christmas Day', () => {
    const hours = weekly();
    expect(activeSpecialHours(pacific(2026, 12, 25, 12))).toEqual({
      dayOfWeek: 'Friday',
      open: '9:00 AM',
      close: '9:00 PM',
    });
    expect(activeSpecialHours(pacific(2026, 12, 18, 12))).toBeNull();

    // Christmas Day: 9am–9pm, not the regular Friday 11am–midnight window.
    expect(isOpenNow(hours, pacific(2026, 12, 25, 8, 59))).toBe(false);
    expect(isOpenNow(hours, pacific(2026, 12, 25, 9, 0))).toBe(true);
    expect(isOpenNow(hours, pacific(2026, 12, 25, 10, 0))).toBe(true);
    expect(isOpenNow(hours, pacific(2026, 12, 25, 20, 59))).toBe(true);
    expect(isOpenNow(hours, pacific(2026, 12, 25, 21, 0))).toBe(false);

    // A different Friday still uses the regular 11am open.
    expect(isOpenNow(hours, pacific(2026, 12, 18, 10, 0))).toBe(false);
    expect(isOpenNow(hours, pacific(2026, 12, 18, 11, 0))).toBe(true);
    expect(isOpenNow(hours, pacific(2026, 12, 18, 23, 0))).toBe(true);
  });

  it('adds a dated openingHoursSpecification without replacing regular Friday', () => {
    const specs = getRestaurantJsonLd().openingHoursSpecification as Array<{
      dayOfWeek: string;
      opens: string;
      closes: string;
      validFrom?: string;
      validThrough?: string;
      name?: string;
    }>;
    const regularFriday = specs.find((d) => d.dayOfWeek === 'Friday' && !d.validFrom);
    expect(regularFriday).toMatchObject({ opens: '11:00', closes: '00:00' });
    expect(specs.filter((d) => !d.validFrom)).toHaveLength(7);
    for (const spec of specialOpeningHoursSpecifications()) expect(specs).toContainEqual(spec);
    const christmas = specs.find((d) => d.validFrom === '2026-12-25');
    expect(christmas).toMatchObject({
      dayOfWeek: 'Friday',
      opens: '09:00',
      closes: '21:00',
      validFrom: '2026-12-25',
      validThrough: '2026-12-25',
      name: 'Christmas Day',
    });
  });

  it('appends the holiday sentence to the hours FAQ only while the notice is up', () => {
    const during = getPublicFaq(pacific(2026, 12, 20, 12)).find((e) => /hours/i.test(e.question));
    expect(during!.answer).toMatch(/Friday 11am–midnight/i);
    expect(during!.answer).toContain(CHRISTMAS_DAY.note);
    expect(during!.answer).not.toMatch(/Friday 9am/i);

    const after = getPublicFaq(pacific(2026, 12, 26, 9)).find((e) => /hours/i.test(e.question));
    expect(after!.answer).toMatch(/Friday 11am–midnight/i);
    expect(after!.answer).not.toContain('Christmas Day');

    expect(specialDayLlmsBlock(pacific(2026, 12, 25, 12))).toContain(
      'Christmas Day, December 25, 2026: 9:00 AM – 9:00 PM',
    );
    expect(specialDayLlmsBlock(pacific(2026, 12, 26, 12))).not.toContain('Christmas');
  });
});

describe("New Year's Day 2027 breakfast and college football", () => {
  it('shows the notice from December 26 through January 1 Pacific, then hides it', () => {
    expect(upcomingSpecialDay(pacific(2026, 12, 31, 10))).toBe(NEW_YEARS_DAY);
    expect(upcomingSpecialDay(pacific(2027, 1, 1, 23, 59))).toBe(NEW_YEARS_DAY);
    expect(upcomingSpecialDay(pacific(2027, 1, 2, 0, 0))).toBeNull();
  });

  it('opens 9am–11pm that Friday only', () => {
    const hours = weekly();
    expect(isOpenNow(hours, pacific(2027, 1, 1, 8, 59))).toBe(false);
    expect(isOpenNow(hours, pacific(2027, 1, 1, 9, 0))).toBe(true);
    expect(isOpenNow(hours, pacific(2027, 1, 1, 22, 59))).toBe(true);
    expect(isOpenNow(hours, pacific(2027, 1, 1, 23, 0))).toBe(false);
    // The following Friday is back to 11am–midnight.
    expect(isOpenNow(hours, pacific(2027, 1, 8, 10, 0))).toBe(false);
    expect(isOpenNow(hours, pacific(2027, 1, 8, 23, 0))).toBe(true);
  });

  it("lists the holiday hours in that day's own row, and the regular Friday otherwise", () => {
    const friday = (now: Date) => hoursForToday(weekly(), now).find((h) => h.dayOfWeek === 'Friday');
    expect(friday(pacific(2027, 1, 1, 6))).toEqual({ dayOfWeek: 'Friday', open: '9:00 AM', close: '11:00 PM' });
    expect(friday(pacific(2026, 12, 31, 12))).toEqual({ dayOfWeek: 'Friday', open: '11:00 AM', close: '12:00 AM' });
    expect(friday(pacific(2027, 1, 2, 0, 0))).toEqual({ dayOfWeek: 'Friday', open: '11:00 AM', close: '12:00 AM' });
  });

  it('dates the schema.org hours to January 1, 2027', () => {
    expect(specialOpeningHoursSpecifications()).toContainEqual({
      '@type': 'OpeningHoursSpecification',
      name: "New Year's Day",
      dayOfWeek: 'Friday',
      opens: '09:00',
      closes: '23:00',
      validFrom: '2027-01-01',
      validThrough: '2027-01-01',
    });
  });

  it('names breakfast and all three games wherever hours are answered, then drops them', () => {
    const faq = (now: Date) => getPublicFaq(now).find((e) => /hours/i.test(e.question))!.answer;
    const now = pacific(2026, 12, 31, 10);
    for (const text of [faq(now), specialDayLlmsBlock(now)]) {
      expect(text).toMatch(/breakfast/i);
      expect(text).toMatch(/Notre Dame vs\. Iowa.*9 AM/);
      expect(text).toMatch(/Georgia vs\. BYU.*1 PM/);
      expect(text).toMatch(/Texas vs\. Wake Forest.*5 PM/);
    }
    expect(faq(pacific(2027, 1, 2, 9))).not.toMatch(/New Year/);
    expect(specialDayLlmsBlock(pacific(2027, 1, 2, 9))).toBe('');
  });
});
