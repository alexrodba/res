import { describe, expect, it } from 'vitest';
import { concertDate, isoDay, monthAndYear } from '../../src/lib/dates';

describe('concertDate', () => {
  it('splits a date into day, short Catalan month and year', () => {
    const parts = concertDate('2022-11-11');

    expect(parts).toEqual({ day: 11, month: 'Nov', year: 2022 });
  });

  it('keeps the first day of a month in that month', () => {
    const parts = concertDate('2024-03-01');

    expect(parts).toEqual({ day: 1, month: 'Mar', year: 2024 });
  });

  it('keeps the last day of a year in that year', () => {
    const parts = concertDate('2023-12-31');

    expect(parts).toEqual({ day: 31, month: 'Des', year: 2023 });
  });
});

describe('monthAndYear', () => {
  it('writes the month in Catalan, followed by the year', () => {
    const date = new Date('2026-07-23');

    const label = monthAndYear(date);

    expect(label).toBe('Juliol 2026');
  });

  it('keeps the first day of a year in January', () => {
    const date = new Date('2025-01-01');

    const label = monthAndYear(date);

    expect(label).toBe('Gener 2025');
  });
});

describe('isoDay', () => {
  it('writes a date as year, month and day', () => {
    const date = new Date('2026-07-23');

    const day = isoDay(date);

    expect(day).toBe('2026-07-23');
  });

  it('drops the time of day', () => {
    const date = new Date('2023-07-03T21:45:10Z');

    const day = isoDay(date);

    expect(day).toBe('2023-07-03');
  });
});
