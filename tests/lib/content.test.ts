import { describe, expect, it } from 'vitest';
import type { Stamp } from '@/content/schema';
import {
  getMentors,
  getOfficerRecruitment,
  getPress,
  getStamps,
  pick,
  stampState,
} from '@/lib/content';

const L = (ko: string, en: string) => ({ ko, en });
const planned = (date?: string): Stamp => ({
  id: 'x',
  date,
  city: L('서울', 'Seoul'),
  country: 'KR',
  title: L('행사', 'Event'),
  label: L('행사', 'Event'),
  stage: 'domestic',
  status: 'planned',
  evidence: [],
});

describe('pick', () => {
  it('returns the string for the locale', () => {
    expect(pick(L('안녕', 'Hello'), 'en')).toBe('Hello');
    expect(pick(L('안녕', 'Hello'), 'ko')).toBe('안녕');
  });
});

describe('stampState', () => {
  const today = new Date('2026-10-03T09:00:00Z');

  it('keeps done stamps done', () => {
    expect(
      stampState(
        {
          ...planned('2026-01-30'),
          status: 'done',
          evidence: [{ kind: 'press', label: L('a', 'a') }],
        },
        today,
      ),
    ).toBe('done');
  });
  it('marks a future planned stamp as upcoming', () => {
    expect(stampState(planned('2026-12'), today)).toBe('upcoming');
  });
  it('treats the current month as upcoming', () => {
    expect(stampState(planned('2026-10'), today)).toBe('upcoming');
  });
  it('marks a past planned stamp as unconfirmed', () => {
    expect(stampState(planned('2026-07'), today)).toBe('unconfirmed');
    expect(stampState(planned('2026-08-28'), today)).toBe('unconfirmed');
  });
  it('treats an undated planned stamp as upcoming', () => {
    expect(stampState(planned(undefined), today)).toBe('upcoming');
  });
});

describe('ordering', () => {
  it('sorts stamps by date with undated stamps last', async () => {
    const stamps = await getStamps();
    const dated = stamps.filter((s) => s.date).map((s) => s.date!);
    expect(dated).toEqual([...dated].sort());
    const firstUndated = stamps.findIndex((s) => !s.date);
    if (firstUndated !== -1) expect(stamps.slice(firstUndated).every((s) => !s.date)).toBe(true);
  });
  it('lists featured mentors first', async () => {
    const mentors = await getMentors();
    const firstNonFeatured = mentors.findIndex((m) => !m.featured);
    expect(mentors.slice(firstNonFeatured).every((m) => !m.featured)).toBe(true);
  });
  it('lists press newest first', async () => {
    const press = await getPress();
    const dates = press.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe('getOfficerRecruitment', () => {
  it('reads the round the organizers announced', async () => {
    const officer = await getOfficerRecruitment();
    expect(officer.email).toBe('risecrew4@gmail.com');
    expect(officer.instagram).toBe('skku_risecrew');
  });
});
