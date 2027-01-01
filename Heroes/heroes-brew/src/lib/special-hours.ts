/**
 * FILE: special-hours.ts
 * PURPOSE: Dated holiday hours that sit alongside the regular weekly schedule.
 *
 * OVERVIEW:
 * Each entry in SPECIAL_DAYS is one calendar day (Pacific) with its own hours.
 * Regular weekday hours in menu.ts stay unchanged. Search engines get a
 * bounded OpeningHoursSpecification (validFrom/validThrough). Guest-facing
 * notes and the home banner show the next special day and hide once that
 * calendar day ends in America/Los_Angeles, so an announcement does not need a
 * manual takedown. To announce another holiday, add an entry in date order.
 *
 * DEPENDENCIES:
 * - Intl (America/Los_Angeles) — no network, no extra libraries
 *
 * EXPORTS:
 * - SpecialDay, SPECIAL_DAYS, CHRISTMAS_DAY, NEW_YEARS_DAY
 * - pacificDateKey, upcomingSpecialDay, activeSpecialHours
 * - specialOpeningHoursSpecifications, withSpecialDayNote, specialDayLlmsBlock
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Christmas Day 2026 hours
 * - ✅ New Year's Day 2027 hours, breakfast and college football games
 *
 * RELATED FILES:
 * - src/lib/hours.ts
 * - src/lib/structured-data.ts
 * - src/lib/faq.ts
 * - src/components/HolidayHours.tsx
 * - src/app/llms.txt/route.ts
 *
 * LAST UPDATED: 2026-12-31
 * MAINTAINER: American Heroes & Brew
 */

export const PACIFIC_TZ = 'America/Los_Angeles';

export interface SpecialDay {
  /** YYYY-MM-DD, Pacific. Also the last day the notice shows. */
  date: string;
  name: string;
  dayOfWeek: string;
  /** "Friday, January 1, 2027" */
  dateLabel: string;
  open: string;
  close: string;
  /** 24-hour times for schema.org. */
  opens: string;
  closes: string;
  /** Short range for the banner, e.g. "9am–9pm". */
  shortHours: string;
  /**
   * Appended to the regular hours answer. Avoids "Friday 9am" phrasing so the
   * weekly Friday open (11am) stays unambiguous for guests and copy tests.
   */
  note: string;
  /** What's on that day, shown under the hours. */
  headline?: string;
  games?: { matchup: string; time: string }[];
}

export const CHRISTMAS_DAY: SpecialDay = {
  date: '2026-12-25',
  name: 'Christmas Day',
  dayOfWeek: 'Friday',
  dateLabel: 'Friday, December 25, 2026',
  open: '9:00 AM',
  close: '9:00 PM',
  opens: '09:00',
  closes: '21:00',
  shortHours: '9am–9pm',
  note: 'Holiday hours: open Christmas Day, December 25, 2026, from 9:00 AM to 9:00 PM.',
};

export const NEW_YEARS_DAY: SpecialDay = {
  date: '2027-01-01',
  name: "New Year's Day",
  dayOfWeek: 'Friday',
  dateLabel: 'Friday, January 1, 2027',
  open: '9:00 AM',
  close: '11:00 PM',
  opens: '09:00',
  closes: '23:00',
  shortHours: '9am–11pm',
  note: "Holiday hours: open New Year's Day, January 1, 2027, from 9:00 AM to 11:00 PM, with breakfast from 9:00 AM and all three college football quarterfinals on 16 TVs: Notre Dame vs. Iowa at 9 AM, Georgia vs. BYU at 1 PM, and Texas vs. Wake Forest at 5 PM.",
  headline: 'Breakfast from 9am + all 3 college football quarterfinals',
  games: [
    { matchup: 'Notre Dame vs. Iowa', time: '9 AM' },
    { matchup: 'Georgia vs. BYU', time: '1 PM' },
    { matchup: 'Texas vs. Wake Forest', time: '5 PM' },
  ],
};

/** In date order. */
export const SPECIAL_DAYS: SpecialDay[] = [CHRISTMAS_DAY, NEW_YEARS_DAY];

/** YYYY-MM-DD in Carlsbad (Pacific), independent of the server timezone. */
export function pacificDateKey(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: PACIFIC_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** The special day to announce now: today's or the next one. Null when none is left. */
export function upcomingSpecialDay(now: Date = new Date()): SpecialDay | null {
  const today = pacificDateKey(now);
  return SPECIAL_DAYS.find((d) => today <= d.date) ?? null;
}

/**
 * Hours that replace the regular schedule for this instant's Pacific calendar
 * day. Null on every regular day.
 */
export function activeSpecialHours(
  now: Date = new Date(),
): { dayOfWeek: string; open: string; close: string } | null {
  const today = pacificDateKey(now);
  const day = SPECIAL_DAYS.find((d) => d.date === today);
  return day ? { dayOfWeek: day.dayOfWeek, open: day.open, close: day.close } : null;
}

/** schema.org OpeningHoursSpecification entries, each bounded to its own date. */
export function specialOpeningHoursSpecifications() {
  return SPECIAL_DAYS.map((d) => ({
    '@type': 'OpeningHoursSpecification' as const,
    name: d.name,
    dayOfWeek: d.dayOfWeek,
    opens: d.opens,
    closes: d.closes,
    validFrom: d.date,
    validThrough: d.date,
  }));
}

/** Keep the regular hours sentence and add the holiday note while it is current. */
export function withSpecialDayNote(answer: string, now: Date = new Date()): string {
  const day = upcomingSpecialDay(now);
  return day ? `${answer} ${day.note}` : answer;
}

/** Extra llms.txt hours lines. Empty once no special day is left. */
export function specialDayLlmsBlock(now: Date = new Date()): string {
  const day = upcomingSpecialDay(now);
  if (!day) return '';
  const date = day.dateLabel.replace(`${day.dayOfWeek}, `, '');
  const extra = day.headline ? `\n- ${day.headline}` : '';
  const games = (day.games ?? []).map((g) => `\n- ${g.matchup}: ${g.time} PT`).join('');
  return `\nHoliday hours:\n- ${day.name}, ${date}: ${day.open} – ${day.close}${extra}${games}\n`;
}
