/**
 * FILE: HolidayHours.tsx
 * PURPOSE: On-brand holiday hours banner and hours-card note.
 *
 * OVERVIEW:
 * Shared presentation for the special days in special-hours.ts. Callers pass
 * the current special day (Pacific date, computed on the server) or skip
 * rendering, so the markup stays in one place and regular weekly hours are not
 * rewritten.
 *
 * DEPENDENCIES:
 * - next/link
 *
 * EXPORTS:
 * - HolidayHoursBanner — home-page announcement
 * - HolidayHoursNote — note beside a regular hours list
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Banner and location/hours note, with optional headline and games
 *
 * RELATED FILES:
 * - src/lib/special-hours.ts
 * - src/app/HomePageClient.tsx
 * - src/app/location/LocationPageClient.tsx
 *
 * LAST UPDATED: 2026-12-31
 * MAINTAINER: American Heroes & Brew
 */
import Link from 'next/link';
import type { SpecialDay } from '@/lib/special-hours';

const STRIPE =
  'linear-gradient(90deg, #bf0a30 33%, #ffffff 33%, #ffffff 66%, #002868 66%)';

/** Home-page announcement. Hidden by the caller once the day has passed, Pacific. */
export function HolidayHoursBanner({ day }: { day: SpecialDay }) {
  return (
    <aside className="relative bg-card border-b border-accent/40" aria-label={`${day.name} hours`}>
      <div className="h-1 w-full" style={{ background: STRIPE }} aria-hidden />
      <div className="max-w-4xl mx-auto px-4 py-3 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Holiday hours</p>
        <p className="mt-1 text-base md:text-lg font-bold text-foreground leading-snug">
          Open {day.name} <span className="text-accent">{day.shortHours}</span>
        </p>
        {day.headline && (
          <p className="mt-0.5 text-sm font-semibold text-foreground">{day.headline}</p>
        )}
        {day.games && (
          <ul className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-0.5 text-sm text-foreground/85">
            {day.games.map((g) => (
              <li key={g.matchup} className="whitespace-nowrap">
                {g.matchup} <span className="text-accent">{g.time}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-0.5 text-sm text-muted">{day.dateLabel} · Carlsbad Village</p>
        <Link
          href="/location"
          className="mt-2 inline-flex text-xs font-semibold uppercase tracking-widest text-accent hover:underline"
        >
          See hours
        </Link>
      </div>
    </aside>
  );
}

/** Special-hours row shown next to the regular weekly schedule. */
export function HolidayHoursNote({ day }: { day: SpecialDay }) {
  return (
    <div className="mt-3 rounded-md border border-accent/30 bg-accent/10 px-3 py-2.5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Holiday hours</p>
      <div className="mt-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium text-foreground">{day.name}</span>
        <span className="font-mono text-xs text-accent whitespace-nowrap">
          {day.open} – {day.close}
        </span>
      </div>
      <p className="mt-0.5 text-xs text-muted">{day.dateLabel}</p>
      {day.headline && <p className="mt-1 text-xs text-foreground">{day.headline}</p>}
      {day.games?.map((g) => (
        <div key={g.matchup} className="mt-0.5 flex justify-between gap-3 text-xs text-muted">
          <span>{g.matchup}</span>
          <span className="font-mono whitespace-nowrap">{g.time}</span>
        </div>
      ))}
    </div>
  );
}
