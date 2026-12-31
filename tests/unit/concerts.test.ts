import { describe, expect, it } from 'vitest';
import type { Concert } from '../../src/data/concerts';
import { pastConcerts, upcomingConcerts } from '../../src/lib/concerts';

describe('upcomingConcerts', () => {
  it('keeps the concerts after today and leaves out the ones before', () => {
    const concerts: Concert[] = [
      { date: '2024-03-01', venue: 'Sala Vella' },
      { date: '2024-09-20', venue: 'Sala Nova' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    const upcoming = upcomingConcerts(concerts, now);

    expect(upcoming).toEqual([{ date: '2024-09-20', venue: 'Sala Nova' }]);
  });

  it('keeps a concert on the day itself, until the day ends', () => {
    const concerts: Concert[] = [{ date: '2024-06-15', venue: 'Sala Avui' }];
    const now = new Date('2024-06-15T23:59:00Z');

    const upcoming = upcomingConcerts(concerts, now);

    expect(upcoming).toEqual([{ date: '2024-06-15', venue: 'Sala Avui' }]);
  });

  it('leaves out a concert the day after it happens', () => {
    const concerts: Concert[] = [{ date: '2024-06-15', venue: 'Sala Ahir' }];
    const now = new Date('2024-06-16T00:00:00Z');

    const upcoming = upcomingConcerts(concerts, now);

    expect(upcoming).toEqual([]);
  });

  it('sorts the soonest concert first', () => {
    const concerts: Concert[] = [
      { date: '2024-12-05', venue: 'Third' },
      { date: '2024-07-01', venue: 'First' },
      { date: '2024-10-12', venue: 'Second' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    const upcoming = upcomingConcerts(concerts, now);

    expect(upcoming.map((concert) => concert.venue)).toEqual(['First', 'Second', 'Third']);
  });

  it('does not change the list it receives', () => {
    const concerts: Concert[] = [
      { date: '2024-12-05', venue: 'Later' },
      { date: '2024-07-01', venue: 'Sooner' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    upcomingConcerts(concerts, now);

    expect(concerts).toEqual([
      { date: '2024-12-05', venue: 'Later' },
      { date: '2024-07-01', venue: 'Sooner' },
    ]);
  });

  it('returns an empty list when there are no concerts', () => {
    const now = new Date('2024-06-15T12:00:00Z');

    const upcoming = upcomingConcerts([], now);

    expect(upcoming).toEqual([]);
  });
});

describe('pastConcerts', () => {
  it('keeps the concerts before today and leaves out the ones after', () => {
    const concerts: Concert[] = [
      { date: '2024-03-01', venue: 'Sala Vella' },
      { date: '2024-09-20', venue: 'Sala Nova' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    const past = pastConcerts(concerts, now);

    expect(past).toEqual([{ date: '2024-03-01', venue: 'Sala Vella' }]);
  });

  it('leaves out a concert on the day itself', () => {
    const concerts: Concert[] = [{ date: '2024-06-15', venue: 'Sala Avui' }];
    const now = new Date('2024-06-15T23:59:00Z');

    const past = pastConcerts(concerts, now);

    expect(past).toEqual([]);
  });

  it('keeps a concert from the day after it happens', () => {
    const concerts: Concert[] = [{ date: '2024-06-15', venue: 'Sala Ahir' }];
    const now = new Date('2024-06-16T00:00:00Z');

    const past = pastConcerts(concerts, now);

    expect(past).toEqual([{ date: '2024-06-15', venue: 'Sala Ahir' }]);
  });

  it('sorts the most recent concert first', () => {
    const concerts: Concert[] = [
      { date: '2022-02-12', venue: 'Second' },
      { date: '2021-06-19', venue: 'Third' },
      { date: '2023-11-11', venue: 'First' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    const past = pastConcerts(concerts, now);

    expect(past.map((concert) => concert.venue)).toEqual(['First', 'Second', 'Third']);
  });

  it('does not change the list it receives', () => {
    const concerts: Concert[] = [
      { date: '2021-06-19', venue: 'Older' },
      { date: '2023-11-11', venue: 'Newer' },
    ];
    const now = new Date('2024-06-15T12:00:00Z');

    pastConcerts(concerts, now);

    expect(concerts).toEqual([
      { date: '2021-06-19', venue: 'Older' },
      { date: '2023-11-11', venue: 'Newer' },
    ]);
  });

  it('returns an empty list when there are no concerts', () => {
    const now = new Date('2024-06-15T12:00:00Z');

    const past = pastConcerts([], now);

    expect(past).toEqual([]);
  });
});
