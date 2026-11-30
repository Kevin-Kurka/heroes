/**
 * FILE: week13-posters.ts
 * PURPOSE: NFL Week 13 AHAB watch-party poster registry (feed 4:5 + story 9:16).
 *
 * OVERVIEW:
 * Single source of truth for the composed Week 13 JPGs in public/gameday/week13/.
 * Powers the /watch gallery, /watch-party index, and the home "This Week" teaser.
 *
 * DEPENDENCIES:
 * - public/gameday/week13/*.jpg
 *
 * EXPORTS:
 * - Week13Poster, WEEK13_POSTERS, WEEK13_DISCLAIMER, getLocalWeek13Poster, getWeek13Poster
 *
 * IMPLEMENTATION STATUS:
 * - ✅ Seven Week 13 matchups (Thu Dec 3–Mon Dec 7, 2026) with PT kickoffs
 * - Chargers at Buccaneers (Sun 10:00 AM PT, CBS) is the local Bolt Up watch party
 *
 * RELATED FILES:
 * - src/components/Week1PosterGallery.tsx
 * - src/lib/week13-posters.test.ts
 *
 * LAST UPDATED: 2026-11-30
 * MAINTAINER: American Heroes & Brew
 */

export interface Week13Poster {
  id: string;
  away: string;
  home: string;
  eyebrow: string;
  when: string;
  note: string;
  feedSrc: string;
  storySrc: string;
  /** Local-team (Chargers) watch party — visual priority on the site. */
  local?: boolean;
}

export const WEEK13_DISCLAIMER =
  'Fan watch-party graphic · Not an official NFL or team partnership';

const WEEK13_DIR = '/gameday/week13';

export const WEEK13_POSTERS: Week13Poster[] = [
  {
    id: 'chiefs-at-rams',
    away: 'Chiefs',
    home: 'Rams',
    eyebrow: 'Thursday Night Football',
    when: 'Thu Dec 3 · 5:15 PM PT · Prime',
    note: 'SoFi Stadium · Night game · 8-3 / 7-4',
    feedSrc: `${WEEK13_DIR}/chiefs-at-rams-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/chiefs-at-rams-story-916.jpg`,
  },
  {
    id: 'chargers-at-buccaneers',
    away: 'Chargers',
    home: 'Buccaneers',
    eyebrow: 'Local · Bolt Up · Chargers watch party',
    when: 'Sun Dec 6 · 10:00 AM PT · CBS',
    note: 'Raymond James Stadium · Chargers road game',
    feedSrc: `${WEEK13_DIR}/chargers-at-buccaneers-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/chargers-at-buccaneers-story-916.jpg`,
    local: true,
  },
  {
    id: 'jaguars-at-bears',
    away: 'Jaguars',
    home: 'Bears',
    eyebrow: 'Watch \'Em All Sunday',
    when: 'Sun Dec 6 · 10:00 AM PT · FOX',
    note: 'Soldier Field · Early window · 8-3 / 9-2',
    feedSrc: `${WEEK13_DIR}/jaguars-at-bears-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/jaguars-at-bears-story-916.jpg`,
  },
  {
    id: '49ers-at-giants',
    away: '49ers',
    home: 'Giants',
    eyebrow: 'Watch \'Em All Sunday',
    when: 'Sun Dec 6 · 10:00 AM PT · FOX',
    note: 'MetLife Stadium · Early window · 10-1 / 7-3-1',
    feedSrc: `${WEEK13_DIR}/49ers-at-giants-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/49ers-at-giants-story-916.jpg`,
  },
  {
    id: 'bills-at-patriots',
    away: 'Bills',
    home: 'Patriots',
    eyebrow: 'Watch \'Em All Sunday',
    when: 'Sun Dec 6 · 1:25 PM PT · CBS',
    note: 'Gillette Stadium · Afternoon window · 10-1 / 6-5',
    feedSrc: `${WEEK13_DIR}/bills-at-patriots-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/bills-at-patriots-story-916.jpg`,
  },
  {
    id: 'texans-at-steelers',
    away: 'Texans',
    home: 'Steelers',
    eyebrow: 'Sunday Night Football',
    when: 'Sun Dec 6 · 5:20 PM PT · NBC',
    note: 'Acrisure Stadium · Night game · 5-6 / 7-4',
    feedSrc: `${WEEK13_DIR}/texans-at-steelers-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/texans-at-steelers-story-916.jpg`,
  },
  {
    id: 'cowboys-at-seahawks',
    away: 'Cowboys',
    home: 'Seahawks',
    eyebrow: 'Monday Night Football',
    when: 'Mon Dec 7 · 5:15 PM PT · ESPN/ABC',
    note: 'Lumen Field · Night game · 5-7 / 6-5',
    feedSrc: `${WEEK13_DIR}/cowboys-at-seahawks-feed-45.jpg`,
    storySrc: `${WEEK13_DIR}/cowboys-at-seahawks-story-916.jpg`,
  },
];

export function getLocalWeek13Poster(): Week13Poster | undefined {
  return WEEK13_POSTERS.find((p) => p.local);
}

export function getWeek13Poster(id: string): Week13Poster | undefined {
  return WEEK13_POSTERS.find((p) => p.id === id);
}
