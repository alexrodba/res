import type { Concert } from '../data/concerts';

function startOfDay(moment: Date): Date {
  const day = new Date(moment);
  day.setHours(0, 0, 0, 0);
  return day;
}

/** Concerts on or after the day of `now`, soonest first. */
export function upcomingConcerts(concerts: Concert[], now: Date): Concert[] {
  const today = startOfDay(now);
  return concerts
    .filter((concert) => new Date(concert.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Concerts before the day of `now`, most recent first. */
export function pastConcerts(concerts: Concert[], now: Date): Concert[] {
  const today = startOfDay(now);
  return concerts
    .filter((concert) => new Date(concert.date) < today)
    .sort((a, b) => b.date.localeCompare(a.date));
}
