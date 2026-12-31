const MONTHS = [
  'Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny',
  'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre',
];

export type ConcertDate = {
  day: number;
  /** First three letters of the month, e.g. 'Set'. */
  month: string;
  year: number;
};

// Dates are authored as YYYY-MM-DD, which means midnight UTC. Everything here
// reads them in UTC so that the displayed day matches what was written,
// whatever the time zone of the machine that builds the site.

/** Splits a concert's ISO date into the parts its row shows. */
export function concertDate(isoDate: string): ConcertDate {
  const date = new Date(isoDate);
  return {
    day: date.getUTCDate(),
    month: MONTHS[date.getUTCMonth()].slice(0, 3),
    year: date.getUTCFullYear(),
  };
}

/** Month and year of a news card, e.g. 'Juliol 2026'. */
export function monthAndYear(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** Machine-readable date, e.g. '2026-07-23'. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
