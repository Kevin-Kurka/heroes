/**
 * FILE: special-hours.ts
 * PURPOSE: Dated holiday hours that sit alongside the regular weekly schedule.
 *
 * OVERVIEW:
 * Christmas Day 2026 (Friday, December 25) is open 9:00 AM–9:00 PM Pacific.
 * Regular weekday hours in menu.ts stay unchanged. Search engines get a
 * bounded OpeningHoursSpecification (validFrom/validThrough). Guest-facing
 * notes and the home banner hide after that calendar day in America/Los_Angeles
 * so the announcement does not need a manual takedown.
 *
 * DEPENDENCIES:
 * - Intl (America/Los_Angeles) — no network, no extra libraries
 *
 * EXPORTS:
 * - CHRISTMAS_DAY, CHRISTMAS_OPEN, CHRISTMAS_CLOSE, CHRISTMAS_HOURS_NOTE
 * - pacificDateKey, isChristmasHoursNoticeVisible, activeSpecialHours
 * - christmasOpeningHoursSpecification, withChristmasHoursNote, christmasLlmsBlock
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Christmas Day 2026 special hours, notice window, schema entry, copy
 *
 * RELATED FILES:
 * - src/lib/hours.ts
 * - src/lib/structured-data.ts
 * - src/lib/faq.ts
 * - src/components/ChristmasHours.tsx
 * - src/app/llms.txt/route.ts
 *
 * LAST UPDATED: 2026-12-10
 * MAINTAINER: American Heroes & Brew
 */

export const PACIFIC_TZ = 'America/Los_Angeles';

/** Calendar day the special hours apply (and the last day the notice shows). */
export const CHRISTMAS_DAY = '2026-12-25';

export const CHRISTMAS_DAY_OF_WEEK = 'Friday';

export const CHRISTMAS_OPEN = '9:00 AM';

export const CHRISTMAS_CLOSE = '9:00 PM';

/**
 * Appended to the regular hours answer. Avoids "Friday 9am" phrasing so the
 * weekly Friday open (11am) stays unambiguous for guests and copy tests.
 */
export const CHRISTMAS_HOURS_NOTE =
  'Holiday hours: open Christmas Day, December 25, 2026, from 9:00 AM to 9:00 PM.';

/** YYYY-MM-DD in Carlsbad (Pacific), independent of the server timezone. */
export function pacificDateKey(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: PACIFIC_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/**
 * True through the end of Christmas Day 2026 Pacific. False starting
 * December 26, 2026 at midnight Pacific.
 */
export function isChristmasHoursNoticeVisible(now: Date = new Date()): boolean {
  return pacificDateKey(now) <= CHRISTMAS_DAY;
}

/**
 * Hours that replace the regular schedule for this instant's Pacific calendar
 * day. Null on every other day, including the day after Christmas.
 */
export function activeSpecialHours(
  now: Date = new Date(),
): { dayOfWeek: string; open: string; close: string } | null {
  if (pacificDateKey(now) !== CHRISTMAS_DAY) return null;
  return {
    dayOfWeek: CHRISTMAS_DAY_OF_WEEK,
    open: CHRISTMAS_OPEN,
    close: CHRISTMAS_CLOSE,
  };
}

/** schema.org OpeningHoursSpecification for Christmas Day only. */
export function christmasOpeningHoursSpecification() {
  return {
    '@type': 'OpeningHoursSpecification' as const,
    name: 'Christmas Day',
    dayOfWeek: CHRISTMAS_DAY_OF_WEEK,
    opens: '09:00',
    closes: '21:00',
    validFrom: CHRISTMAS_DAY,
    validThrough: CHRISTMAS_DAY,
  };
}

/** Keep the regular hours sentence and add the holiday note while it is current. */
export function withChristmasHoursNote(answer: string, now: Date = new Date()): string {
  if (!isChristmasHoursNoticeVisible(now)) return answer;
  if (answer.includes('Christmas Day, December 25, 2026')) return answer;
  return `${answer} ${CHRISTMAS_HOURS_NOTE}`;
}

/** Extra llms.txt hours lines. Empty once the notice window has closed. */
export function christmasLlmsBlock(now: Date = new Date()): string {
  if (!isChristmasHoursNoticeVisible(now)) return '';
  return `\nHoliday hours:\n- Christmas Day, December 25, 2026: ${CHRISTMAS_OPEN} – ${CHRISTMAS_CLOSE}\n`;
}
