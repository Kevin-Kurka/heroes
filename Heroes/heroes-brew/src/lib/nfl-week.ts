/**
 * FILE: nfl-week.ts
 * PURPOSE: Current NFL week slate — single source for the home teaser, /watch,
 * /watch-party, /llms.txt and the watch copy.
 *
 * Each week: replace NFL_WEEK. Once \`endsAt\` passes, every surface hides the
 * slate instead of showing an old week. Kickoffs are Pacific.
 */
export interface NflGame {
  id: string;
  away: string;
  home: string;
  eyebrow: string;
  when: string;
  note: string;
  feedSrc?: string;
  storySrc?: string;
  /** Game of the week. */
  featured?: boolean;
  /** Local-team (Chargers) watch party. */
  local?: boolean;
}

export const NFL_DISCLAIMER =
  'Fan watch-party graphic · Not an official NFL or team partnership';

export const NFL_WEEK: { number: number; dates: string; endsAt: string; games: NflGame[] } = {
  number: 17,
  dates: 'Thu Dec 31–Mon Jan 4',
  endsAt: '2027-01-05T00:00:00-08:00',
  games: [
    { id: 'lions-at-bears', away: 'Lions', home: 'Bears', eyebrow: 'Game of the Week · NFC North title', when: 'Sun Jan 3 · 1:25 PM PT · FOX', note: 'Soldier Field · both 12-3',
      featured: true,
      feedSrc: '/gameday/week17/lions-at-bears-feed-45.jpg',
      storySrc: '/gameday/week17/lions-at-bears-story-916.jpg',
    },
    { id: 'chiefs-at-chargers', away: 'Chiefs', home: 'Chargers', eyebrow: 'Local · Chargers watch party', when: 'Sat Jan 2 · 5:00 PM PT · Peacock', note: 'SoFi Stadium', local: true },
    { id: 'ravens-at-bengals', away: 'Ravens', home: 'Bengals', eyebrow: 'Thursday Night Football', when: 'Thu Dec 31 · 5:15 PM PT · Prime', note: 'Paycor Stadium' },
    { id: 'commanders-at-jaguars', away: 'Commanders', home: 'Jaguars', eyebrow: 'Saturday Football', when: 'Sat Jan 2 · 1:30 PM PT · NBC', note: 'EverBank Stadium' },
    { id: 'rams-at-buccaneers', away: 'Rams', home: 'Buccaneers', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · FOX', note: 'Raymond James Stadium' },
    { id: 'bills-at-dolphins', away: 'Bills', home: 'Dolphins', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · CBS', note: 'Hard Rock Stadium' },
    { id: 'colts-at-browns', away: 'Colts', home: 'Browns', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · FOX', note: 'Huntington Bank Field' },
    { id: 'vikings-at-jets', away: 'Vikings', home: 'Jets', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · CBS', note: 'MetLife Stadium' },
    { id: 'saints-at-falcons', away: 'Saints', home: 'Falcons', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · FOX', note: 'Mercedes-Benz Stadium' },
    { id: 'giants-at-cowboys', away: 'Giants', home: 'Cowboys', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · FOX', note: 'AT&T Stadium' },
    { id: 'steelers-at-titans', away: 'Steelers', home: 'Titans', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · CBS', note: 'Nissan Stadium' },
    { id: 'seahawks-at-panthers', away: 'Seahawks', home: 'Panthers', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 10:00 AM PT · CBS', note: 'Bank of America Stadium' },
    { id: 'raiders-at-cardinals', away: 'Raiders', home: 'Cardinals', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 1:05 PM PT · CBS', note: 'State Farm Stadium' },
    { id: 'eagles-at-49ers', away: 'Eagles', home: '49ers', eyebrow: 'NFL Sunday', when: 'Sun Jan 3 · 1:25 PM PT · FOX', note: 'Levi\'s Stadium' },
    { id: 'broncos-at-patriots', away: 'Broncos', home: 'Patriots', eyebrow: 'Sunday Night Football', when: 'Sun Jan 3 · 5:20 PM PT · NBC', note: 'Gillette Stadium' },
    { id: 'texans-at-packers', away: 'Texans', home: 'Packers', eyebrow: 'Monday Night Football', when: 'Mon Jan 4 · 5:15 PM PT · ESPN', note: 'Lambeau Field' },
  ],
};

export function getGameOfTheWeek(): NflGame {
  return NFL_WEEK.games.find((g) => g.featured) ?? NFL_WEEK.games[0];
}

export function isNflWeekCurrent(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(NFL_WEEK.endsAt);
}

/** Evergreen-safe sentence for static copy, FAQ and llms.txt. */
export function getNflWeekSummary(): string {
  const g = getGameOfTheWeek();
  return `American Heroes & Brew is showing NFL Week ${NFL_WEEK.number} (${NFL_WEEK.dates}) on 16 TVs. Game of the week: ${g.away} at ${g.home}, ${g.when}. Walk-ins welcome at 300 Carlsbad Village Drive. Fan watch-party only — not an official NFL or team partnership.`;
}
