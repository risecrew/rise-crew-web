import { createHash } from 'node:crypto';
import { teamEnglish, type TeamEnglish } from '@/content/data/team-english';
import type { Locale } from '@/i18n/locales';

export function fingerprint(korean: string): string {
  return createHash('sha256').update(korean.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 12);
}

// A team as a visitor reads it: in English where there is English for exactly what the team says
// now, in the team's own words otherwise. For showing only; a form edits the team itself.
export function teamIn<T extends { slug: string; name: string; tagline?: string; intro?: string }>(
  team: T,
  locale: Locale,
): T {
  const english = locale === 'en' ? teamEnglish[team.slug.slice(-6)] : undefined;
  if (!english) return team;
  const shown = { ...team };
  for (const key of ['name', 'tagline', 'intro'] satisfies (keyof TeamEnglish)[]) {
    const piece = english[key];
    const now = team[key];
    if (piece && now && fingerprint(now) === piece.of) shown[key] = piece.en;
  }
  return shown;
}
