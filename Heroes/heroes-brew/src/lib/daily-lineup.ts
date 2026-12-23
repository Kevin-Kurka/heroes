/**
 * FILE: daily-lineup.ts
 * PURPOSE: Homepage Daily Lineup data. No Tuesday special (removed 2026-12-22).
 */
import { BREAKFAST_HH_DAILY_DEAL, FRIDAY_FUNDAY_DEAL, TWO_FOR_22_DAILY_DEAL } from './early-bird';

export const DAILY_SPECIALS = [
  {
    day: 'Monday',
    name: 'Mahalo Monday',
    deals: [
      { item: 'Kalua Pork Sliders', price: '$4 ea' },
      { item: 'Modelo · Ultra · Coors · Miller Lite', price: '$3 ea' },
    ],
  },
  {
    day: 'Wednesday',
    name: 'Wings & Well Wednesday',
    deals: [
      { item: 'Wings', price: '$6 off' },
      { item: 'Well Cocktails', price: '$6 ea' },
    ],
  },
  {
    day: 'Thursday',
    name: 'Thirsty Thursday',
    deals: [
      { item: 'All Burgers', price: '$5 off' },
      { item: 'House Drafts', detail: 'Blonde · IPA · Amber · Lager', price: '$5 ea' },
    ],
  },
  {
    day: 'Friday',
    name: 'Friday Funday',
    deals: [FRIDAY_FUNDAY_DEAL],
  },
  {
    day: 'Saturday',
    name: 'Weekend Brunch',
    time: 'Opens 9 AM',
    deals: [TWO_FOR_22_DAILY_DEAL, BREAKFAST_HH_DAILY_DEAL],
  },
  {
    day: 'Sunday',
    name: 'Weekend Brunch',
    time: 'Opens 9 AM',
    deals: [TWO_FOR_22_DAILY_DEAL, BREAKFAST_HH_DAILY_DEAL],
  },
] as const;

/** Special for a Pacific weekday name ('Monday'), or undefined when there is none. */
export function specialForDay(day: string) {
  return DAILY_SPECIALS.find((s) => s.day === day);
}
