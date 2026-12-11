import { describe, expect, it } from 'vitest';
import { teamEnglish } from '@/content/data/team-english';
import { fingerprint, teamIn } from '@/lib/teams/english';

const team = { slug: 'team-d469df', name: '꽃신', tagline: '', intro: '' };

describe('a team in English', () => {
  it('shows English where it matches what the team says now', () => {
    expect(teamIn(team, 'en').name).toBe('Kkotsin');
    expect(teamIn(team, 'ko').name).toBe('꽃신');
  });
  it('goes back to the Korean once the team changes it', () => {
    expect(teamIn({ ...team, name: '꽃신 2' }, 'en').name).toBe('꽃신 2');
  });
  it('does not mind spaces and line breaks', () => {
    expect(fingerprint('가 \n나  다')).toBe(fingerprint('가 나 다 '));
  });
  it('has no Korean in it', () => {
    for (const pieces of Object.values(teamEnglish))
      for (const piece of Object.values(pieces)) expect(piece.en).not.toMatch(/[가-힣]/);
  });
});
