import { z } from 'zod';

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9-]+$/, 'ids are lowercase kebab-case');
const isoDate = z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'use YYYY, YYYY-MM or YYYY-MM-DD');

export const localizedSchema = z.object({ ko: text, en: text });
const shortText = text.max(24, 'keep stamp labels to 24 characters');
const shortLocalizedSchema = z.object({ ko: shortText, en: shortText });
export type Localized = z.infer<typeof localizedSchema>;

export const stageSchema = z.enum(['campus', 'domestic', 'global']);
export type Stage = z.infer<typeof stageSchema>;

export const statSchema = z.object({
  id,
  value: text,
  label: localizedSchema,
  basis: localizedSchema,
});
export type Stat = z.infer<typeof statSchema>;

const evidenceSchema = z.object({
  kind: z.enum(['press', 'photo', 'link', 'document']),
  label: localizedSchema,
  url: z.url().optional(),
});

export const stampSchema = z
  .object({
    id,
    date: isoDate.optional(),
    // The last day, for something that ran over several days.
    endDate: isoDate.optional(),
    city: localizedSchema,
    country: z.string().regex(/^[A-Z]{2}$/, 'ISO 3166-1 alpha-2'),
    title: localizedSchema,
    label: shortLocalizedSchema,
    stage: stageSchema,
    status: z.enum(['done', 'planned']),
    evidence: z.array(evidenceSchema),
    // Awards and outcomes. They stay out of the title, so the caption names only the event.
    results: z.array(localizedSchema).optional(),
    photo: id.optional(),
    // One of the few moments the about page lists as milestones.
    milestone: z.boolean().optional(),
  })
  .superRefine((stamp, ctx) => {
    if (stamp.status === 'done' && stamp.evidence.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['evidence'], message: 'a done stamp needs evidence' });
    }
  });
export type Stamp = z.infer<typeof stampSchema>;
export type TimelineEvent = Pick<Stamp, 'id' | 'date' | 'city' | 'title' | 'status' | 'evidence'>;

export const growthStepSchema = z.object({
  id,
  order: z.number().int().min(1),
  name: localizedSchema,
  summary: localizedSchema,
});
export type GrowthStep = z.infer<typeof growthStepSchema>;

export const programSchema = z.object({
  id,
  stage: stageSchema,
  name: localizedSchema,
  // How it runs, in a few words: "14 sessions · co-developed with Kakao Mobility".
  meta: localizedSchema.optional(),
  summary: localizedSchema,
  details: z.array(localizedSchema),
});
export type Program = z.infer<typeof programSchema>;

// One session of the VCC course, with the card news made for it.
export const vccSessionSchema = z.object({
  number: z.number().int().min(1),
  date: z.iso.date(),
  place: z.enum(['skku', 'kakao']),
  topic: localizedSchema,
  speakers: z
    .array(
      z.object({
        name: localizedSchema,
        org: localizedSchema,
        role: localizedSchema,
        // Whether the speaker is also one of the club's mentors.
        mentor: z.boolean().optional(),
      }),
    )
    .min(1),
  summary: localizedSchema,
  cards: z.number().int().min(1),
});
export type VccSession = z.infer<typeof vccSessionSchema>;

export const mentorSchema = z.object({
  id,
  name: localizedSchema,
  org: localizedSchema,
  role: localizedSchema,
  expertise: z.array(localizedSchema).min(1),
  featured: z.boolean(),
  photo: z.string().startsWith('/images/').optional(),
});
export type Mentor = z.infer<typeof mentorSchema>;

export const partnerSchema = z.object({
  id,
  name: localizedSchema,
  kind: z.enum(['supporter', 'university', 'company']),
  country: localizedSchema.optional(),
  url: z.url().optional(),
  // The file can be in place before the organizers approve showing it; only an approved logo
  // is shown (shownLogo in lib/content).
  logo: z.string().startsWith('/images/partners/').optional(),
  logoApproved: z.boolean(),
});
export type Partner = z.infer<typeof partnerSchema>;

export const officerSchema = z
  .object({
    id,
    role: localizedSchema,
    name: localizedSchema.optional(),
    photo: z.string().startsWith('/images/').optional(),
    consent: z.boolean(),
  })
  .superRefine((officer, ctx) => {
    if (!officer.consent && (officer.name || officer.photo)) {
      ctx.addIssue({ code: 'custom', path: ['consent'], message: 'name or photo needs consent' });
    }
  });
export type Officer = z.infer<typeof officerSchema>;

export const pressSchema = z.object({
  id,
  outlet: localizedSchema,
  date: isoDate,
  title: text,
  url: z.url().optional(),
});
export type Press = z.infer<typeof pressSchema>;

export const faqSchema = z.object({ id, question: localizedSchema, answer: localizedSchema });
export type Faq = z.infer<typeof faqSchema>;

export const benefitSchema = z.object({ id, title: localizedSchema, body: localizedSchema });
export type Benefit = z.infer<typeof benefitSchema>;

export const recruitmentSchema = z.discriminatedUnion('status', [
  z.object({
    status: z.literal('open'),
    period: localizedSchema,
    applyUrl: z.url(),
  }),
  z.object({ status: z.literal('closed') }),
]);
export type Recruitment = z.infer<typeof recruitmentSchema>;

// A round of recruiting for the club's own officers, separate from the startup teams' intake. It
// shows only while its status is open: the block on the join page, the line on the home and the
// button that follows the visitor. Closed, its text stays here for the next round.
export const officerRecruitmentSchema = z.object({
  status: z.enum(['open', 'closed']),
  // The end of the application period, with its time zone.
  closesAt: z.iso.datetime({ offset: true }),
  lead: localizedSchema,
  facts: z.array(z.object({ label: localizedSchema, value: localizedSchema })).min(1),
  activities: z.array(localizedSchema).min(1),
  goodFit: z.array(localizedSchema).min(1),
  schedule: z.array(z.object({ label: localizedSchema, value: localizedSchema })).min(1),
  email: z.email(),
  formUrl: z.url(),
  instagram: z.string().regex(/^[a-z0-9._]+$/),
});
export type OfficerRecruitment = z.infer<typeof officerRecruitmentSchema>;

export const photoSchema = z.object({
  id,
  src: z.string().startsWith('/images/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: localizedSchema,
  source: localizedSchema,
  temporary: z.boolean(),
  // The activity the photo was taken at, when no activity names it as its own photo. The caption
  // comes from that activity.
  event: id.optional(),
});
export type Photo = z.infer<typeof photoSchema>;
