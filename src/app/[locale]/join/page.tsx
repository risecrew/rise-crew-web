import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { EMAIL } from '@/components/home/contact';
import { PlusIcon } from '@/components/icons';
import { PRIMARY } from '@/components/site/buttons';
import { CopyButton } from '@/components/site/copy-button';
import { FaqHash } from '@/components/site/faq-hash';
import { OfficerRound } from '@/components/join/officer-round';
import { PageCover } from '@/components/site/page-cover';
import { asLocale } from '@/i18n/as-locale';
import { getBenefits, getFaqs, getOfficerRecruitment, getRecruitment, pick } from '@/lib/content';
import { localizedAlternates } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

const SECTION = 'section-y border-t border-white/10 text-white';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'Meta.join' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/join'),
  };
}

// What to do next, whether or not we are recruiting (wireframe v1.1, §14). Rows without a value are
// left out until the organizers confirm them.
export default async function JoinPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('Join');
  const [recruitment, officerRound, benefits, faqs] = await Promise.all([
    getRecruitment(),
    getOfficerRecruitment(),
    getBenefits(),
    getFaqs(),
  ]);
  const officersOpen = officerRound.status === 'open';

  return (
    <main id="main" className="bg-stage">
      <PageCover eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')}>
        {recruitment.status === 'closed' && !officersOpen ? (
          <p
            data-closed-notice
            className="mt-8 w-fit rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-base break-keep text-white/80"
          >
            <strong className="font-semibold text-white">{t('closed.title')}</strong>{' '}
            {t('closed.body')}
          </p>
        ) : null}
      </PageCover>

      {/* The teams' intake: shown only while it is open. Closed, the page goes straight on
          (the organizers, 2026-12). The officers' round below works the same way. */}
      {recruitment.status === 'open' ? (
        <section aria-labelledby="status-title" className="text-white">
          <div className="shell">
            <h2 id="status-title" className="sr-only">
              {t('status.title')}
            </h2>
            <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 md:p-8">
              <span className="inline-flex w-fit rounded-full bg-lime px-3 py-1 text-[13px] font-semibold text-cobalt">
                {t('status.open')}
              </span>
              <dl>
                <dt className="text-sm text-white/64">{t('status.period')}</dt>
                <dd className="mt-2 text-base break-keep">{pick(recruitment.period, locale)}</dd>
              </dl>
              <a href={recruitment.applyUrl} target="_blank" rel="noreferrer" className={PRIMARY}>
                {t('status.apply')}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {officersOpen ? <OfficerRound round={officerRound} locale={locale} /> : null}

      <section aria-labelledby="who-title" className={SECTION}>
        <div className="shell">
          <h2 id="who-title" className="font-display text-headline">
            {t('who.title')}
          </h2>
          {/* Who may apply, and in what form: SKKU Humanities and Social Sciences Campus students, as
              a startup team only; a person on their own joins as an officer (the organizers,
              2026-12). */}
          <dl className="section-gap grid gap-4 border-t border-white/15 pt-6 text-base">
            <div>
              <dt className="text-[13px] font-semibold text-white/64">{t('who.whoLabel')}</dt>
              <dd className="mt-1 break-keep">{t('who.whoValue')}</dd>
            </div>
            <div>
              <dt className="text-[13px] font-semibold text-white/64">{t('who.kinds')}</dt>
              <dd className="mt-1 break-keep">{t('who.kind.team')}</dd>
            </div>
            <div>
              <dt className="text-[13px] font-semibold text-white/64">
                {t('who.individualLabel')}
              </dt>
              <dd className="mt-1 break-keep">
                {officersOpen ? (
                  <>
                    {t('who.individualValue')}{' '}
                    <a
                      href="#officers"
                      className="underline decoration-white/40 hover:decoration-white"
                    >
                      {t('officers.title')}
                    </a>
                  </>
                ) : (
                  t('who.individualClosed')
                )}
              </dd>
            </div>
          </dl>
          {/* TODO(운영진 확인): the selection steps and the activity details (period, meetings, required
              sessions, completion, fee) go here once confirmed (wireframe v1.1, §14 J4–J5). */}
        </div>
      </section>

      <section aria-labelledby="benefits-title" className={SECTION}>
        <div className="shell">
          <h2 id="benefits-title" className="font-display text-headline">
            {t('benefits.title')}
          </h2>
          <ul className="section-gap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <li
                key={benefit.id}
                data-benefit
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-display text-subhead break-keep">
                  {pick(benefit.title, locale)}
                </h3>
                <p className="mt-2 text-base break-keep text-white/80">
                  {pick(benefit.body, locale)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-title" className={SECTION}>
        <div className="shell max-w-[calc(800px+48px)]">
          <h2 id="faq-title" className="font-display text-headline">
            {t('faq.title')}
          </h2>
          <ul className="section-gap border-b border-white/15">
            {faqs.map((faq) => (
              <li key={faq.id} className="border-t border-white/15">
                {/* One open at a time: the browser closes the others in the same group. */}
                <details id={`faq-${faq.id}`} name="faq" className="group scroll-mt-[88px] py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold break-keep [&::-webkit-details-marker]:hidden">
                    {pick(faq.question, locale)}
                    <PlusIcon className="mt-1 text-lime transition-transform duration-200 ease-out group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-base break-keep text-white/80">
                    {pick(faq.answer, locale)}
                  </p>
                </details>
              </li>
            ))}
          </ul>
          <FaqHash />
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base break-keep text-white/80">
              {t.rich('ask', {
                email: () => <span className="font-semibold text-white select-all">{EMAIL}</span>,
              })}
            </p>
            <CopyButton text={EMAIL} label={t('copy')} done={t('copied')} />
          </div>
        </div>
      </section>
    </main>
  );
}
