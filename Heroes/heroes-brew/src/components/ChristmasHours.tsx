/**
 * FILE: ChristmasHours.tsx
 * PURPOSE: On-brand Christmas Day hours banner and hours-card note.
 *
 * OVERVIEW:
 * Shared presentation for the December 25, 2026 9am–9pm opening. Callers
 * decide visibility (Pacific date, computed on the server) so the markup
 * stays in one place and regular weekly hours are not rewritten.
 *
 * DEPENDENCIES:
 * - next/link
 *
 * EXPORTS:
 * - ChristmasHoursBanner — home-page announcement
 * - ChristmasHoursNote — note beside a regular hours list
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Banner and location/hours note
 *
 * RELATED FILES:
 * - src/lib/special-hours.ts
 * - src/app/HomePageClient.tsx
 * - src/app/location/LocationPageClient.tsx
 *
 * LAST UPDATED: 2026-12-10
 * MAINTAINER: American Heroes & Brew
 */
import Link from 'next/link';

const STRIPE =
  'linear-gradient(90deg, #bf0a30 33%, #ffffff 33%, #ffffff 66%, #002868 66%)';

/** Home-page announcement. Hidden by the caller after December 25, 2026 Pacific. */
export function ChristmasHoursBanner() {
  return (
    <aside className="relative bg-card border-b border-accent/40" aria-label="Christmas Day hours">
      <div className="h-1 w-full" style={{ background: STRIPE }} aria-hidden />
      <div className="max-w-4xl mx-auto px-4 py-3 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Holiday hours</p>
        <p className="mt-1 text-base md:text-lg font-bold text-foreground leading-snug">
          Open Christmas Day <span className="text-accent">9am–9pm</span>
        </p>
        <p className="mt-0.5 text-sm text-muted">Friday, December 25, 2026 · Carlsbad Village</p>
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
export function ChristmasHoursNote() {
  return (
    <div className="mt-3 rounded-md border border-accent/30 bg-accent/10 px-3 py-2.5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Holiday hours</p>
      <div className="mt-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium text-foreground">Christmas Day</span>
        <span className="font-mono text-xs text-accent whitespace-nowrap">9:00 AM – 9:00 PM</span>
      </div>
      <p className="mt-0.5 text-xs text-muted">Friday, December 25, 2026</p>
    </div>
  );
}
