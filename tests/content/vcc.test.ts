import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getMentors, getVccSessions } from '@/lib/content';

describe('VCC sessions', () => {
  it('run from the second to the fourteenth, in order of date', async () => {
    const sessions = await getVccSessions();
    expect(sessions.map((s) => s.number)).toEqual(Array.from({ length: 13 }, (_, i) => i + 2));
    const dates = sessions.map((s) => s.date);
    expect(dates).toEqual([...dates].sort());
  });
  it('have every card they name, and no card is left over', async () => {
    const files = (await getVccSessions()).flatMap((s) =>
      Array.from({ length: s.cards }, (_, i) => `${s.number}-${i + 1}.webp`),
    );
    expect(files.filter((f) => !existsSync(`public/images/vcc/${f}`))).toEqual([]);
    expect(readdirSync('public/images/vcc').length).toBe(files.length);
  });
  it('call a speaker a mentor only when the mentor list has them', async () => {
    const names = (await getMentors()).map((m) => m.name.ko);
    for (const s of await getVccSessions())
      for (const p of s.speakers) expect(p.mentor ?? false).toBe(names.includes(p.name.ko));
  });
});
