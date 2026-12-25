import type { Recruitment } from '@/content/schema';

// The startup teams' intake is closed. The "next intake" notice was taken off the site (the
// organizers, 2026-12). The officers' round has a status of its own (officer-recruitment.ts).
export const recruitment: Recruitment = { status: 'closed' };
