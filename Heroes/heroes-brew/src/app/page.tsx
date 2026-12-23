import { getUpcomingEvents } from '@/lib/events';
import { isChristmasHoursNoticeVisible } from '@/lib/special-hours';
import { getFaqJsonLd } from '@/lib/structured-data';
import HomePageClient from './HomePageClient';
import AboutFaqSection from '@/components/AboutFaqSection';

export const dynamic = 'force-dynamic';

/**
 * Today's weekday in Carlsbad's timezone. Computed server-side so the featured
 * special follows the restaurant's day, not the visitor's browser. `/` is
 * force-dynamic, so this re-evaluates every request.
 */
function getPacificWeekday(): string {
  return new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', weekday: 'long' });
}

export default async function HomePage() {
  const events = await getUpcomingEvents(6);
  return (
    <>
      <script
        type="application/ld+json"
        // FAQ rich-result data; mirrors the visible FAQ (no user input).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqJsonLd()) }}
      />
      <HomePageClient
        events={events}
        today={getPacificWeekday()}
        showChristmasHours={isChristmasHoursNoticeVisible()}
      />
      <AboutFaqSection />
    </>
  );
}
