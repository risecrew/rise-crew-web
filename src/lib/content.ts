import { z } from 'zod';
import { benefits } from '@/content/data/benefits';
import { faqs } from '@/content/data/faq';
import { mentors } from '@/content/data/mentors';
import { officerRecruitment } from '@/content/data/officer-recruitment';
import { officers } from '@/content/data/officers';
import { photos } from '@/content/data/photos';
import { partners } from '@/content/data/partners';
import { press } from '@/content/data/press';
import { programs } from '@/content/data/programs';
import { recruitment } from '@/content/data/recruitment';
import { stamps } from '@/content/data/stamps';
import { stats } from '@/content/data/stats';
import { steps } from '@/content/data/steps';
import { vccSessions } from '@/content/data/vcc';
import {
  benefitSchema,
  faqSchema,
  growthStepSchema,
  mentorSchema,
  officerRecruitmentSchema,
  officerSchema,
  partnerSchema,
  photoSchema,
  pressSchema,
  programSchema,
  recruitmentSchema,
  stampSchema,
  statSchema,
  vccSessionSchema,
  type Localized,
  type Partner,
  type Stamp,
  type TimelineEvent,
} from '@/content/schema';
import type { Locale } from '@/i18n/locales';

// Parsing at module load makes `next build` fail on invalid data (spec section 6).
const data = {
  stats: z.array(statSchema).parse(stats),
  stamps: z.array(stampSchema).parse(stamps),
  steps: z.array(growthStepSchema).parse(steps),
  programs: z.array(programSchema).parse(programs),
  mentors: z.array(mentorSchema).parse(mentors),
  partners: z.array(partnerSchema).parse(partners),
  officers: z.array(officerSchema).parse(officers),
  press: z.array(pressSchema).parse(press),
  faqs: z.array(faqSchema).parse(faqs),
  benefits: z.array(benefitSchema).parse(benefits),
  recruitment: recruitmentSchema.parse(recruitment),
  officerRecruitment: officerRecruitmentSchema.parse(officerRecruitment),
  photos: z.array(photoSchema).parse(photos),
  vccSessions: z.array(vccSessionSchema).parse(vccSessions),
};

export function pick(text: Localized, locale: Locale): string {
  return text[locale];
}

export type StampState = 'done' | 'upcoming' | 'unconfirmed';

function periodEnd(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  if (day) return new Date(Date.UTC(year, month - 1, day, 23, 59, 59));
  if (month) return new Date(Date.UTC(year, month, 0, 23, 59, 59));
  return new Date(Date.UTC(year, 11, 31, 23, 59, 59));
}

export function stampState(stamp: Stamp | TimelineEvent, today: Date): StampState {
  if (stamp.status === 'done') return 'done';
  if (!stamp.date) return 'upcoming';
  return periodEnd(stamp.date) < today ? 'unconfirmed' : 'upcoming';
}

function compareStamps(a: Stamp, b: Stamp): number {
  if (a.date && b.date) return a.date.localeCompare(b.date);
  if (a.date) return -1;
  if (b.date) return 1;
  return 0;
}

export async function getStats() {
  return data.stats;
}
export async function getStamps() {
  return [...data.stamps].sort(compareStamps);
}
export async function getGrowthSteps() {
  return [...data.steps].sort((a, b) => a.order - b.order);
}
export async function getPrograms() {
  return data.programs;
}
export async function getMentors() {
  return [...data.mentors].sort((a, b) => Number(b.featured) - Number(a.featured));
}
// A partner's logo, only once the organizers have approved showing it; otherwise its name is shown.
export function shownLogo(partner: Partner): string | null {
  return partner.logo && partner.logoApproved ? partner.logo : null;
}
export async function getPartners() {
  return data.partners;
}
export async function getOfficers() {
  return data.officers;
}
export async function getPress() {
  return [...data.press].sort((a, b) => b.date.localeCompare(a.date));
}
export async function getFaqs() {
  return data.faqs;
}
export async function getBenefits() {
  return data.benefits;
}
export async function getRecruitment() {
  return data.recruitment;
}
export async function getOfficerRecruitment() {
  return data.officerRecruitment;
}
export async function getVccSessions() {
  return data.vccSessions;
}
export async function getPhotos() {
  return data.photos;
}
export async function getPhoto(id: string) {
  return data.photos.find((p) => p.id === id);
}
