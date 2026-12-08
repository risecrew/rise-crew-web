import { getTranslations } from 'next-intl/server';
import { Bullet } from '@/components/site/bullet';
import { PRIMARY, SECONDARY } from '@/components/site/buttons';
import type { Localized, OfficerRecruitment } from '@/content/schema';
import type { Locale } from '@/i18n/locales';
import { pick } from '@/lib/content';

// The club's own officers, recruited apart from the startup teams (the organizers, 2026-12). It reads
// as open; when the round ends it is taken out or changed by hand.
export async function OfficerRound({
  round,
  locale,
}: {
  round: OfficerRecruitment;
  locale: Locale;
}) {
  const t = await getTranslations('Join.officers');
  const list = (items: Localized[]) => (
    <ul className="mt-4 grid gap-2 text-base break-keep text-white/80">
      {items.map((item) => (
        <li key={item.en} className="flex gap-2.5">
          <Bullet />
          {pick(item, locale)}
        </li>
      ))}
    </ul>
  );
  const pairs = (rows: { label: Localized; value: Localized }[]) => (
    <dl className="mt-4 grid gap-4 text-base">
      {rows.map((row) => (
        <div key={row.label.en} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
          <dt className="text-[13px] font-semibold text-white/64 sm:pt-0.5">
            {pick(row.label, locale)}
          </dt>
          <dd className="break-keep">{pick(row.value, locale)}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section
      id="officers"
      aria-labelledby="officers-title"
      className="relative isolate scroll-mt-[72px] overflow-hidden section-y text-white"
    >
      {/* The page cover's cobalt glow ends at the cover's foot; the same glow, upside down, picks it
          up here so the two read as one light with the flashlights coming out of it. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[260px] bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(0_62_145/0.45),transparent_70%)] md:h-[350px]"
      />
      <div aria-hidden className="flashlight flashlight-left" />
      <div aria-hidden className="flashlight flashlight-right" />
      <div className="shell">
        <span className="inline-flex rounded-full bg-lime px-3 py-1 text-[13px] font-semibold text-cobalt">
          {t('open')}
        </span>
        <h2 id="officers-title" className="mt-4 font-display text-headline break-keep">
          {t('title')}
        </h2>
        <p className="mt-4 max-w-[46rem] text-lg break-keep text-white/80">
          {pick(round.lead, locale)}
        </p>

        <div className="section-gap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid content-start gap-10">
            <div>
              <h3 className="font-display text-subhead">{t('factsTitle')}</h3>
              {pairs(round.facts)}
            </div>
            <div>
              <h3 className="font-display text-subhead">{t('scheduleTitle')}</h3>
              {pairs(round.schedule)}
            </div>
          </div>
          <div className="grid content-start gap-10">
            <div>
              <h3 className="font-display text-subhead">{t('activitiesTitle')}</h3>
              {list(round.activities)}
            </div>
            <div>
              <h3 className="font-display text-subhead">{t('goodFitTitle')}</h3>
              {list(round.goodFit)}
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <h3 className="font-display text-subhead">{t('applyTitle')}</h3>
          <p className="mt-2 text-base break-keep text-white/80">
            {t('applyBody', { email: round.email })}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={round.formUrl} target="_blank" rel="noreferrer" className={PRIMARY}>
              {t('form')}
            </a>
            <a href={`mailto:${round.email}`} className={SECONDARY}>
              {t('mail')}
            </a>
          </div>
        </div>

        <p className="mt-6 text-base break-keep text-white/64">
          {t.rich('ask', {
            email: () => <span className="text-white select-all">{round.email}</span>,
            instagram: () => (
              <a
                href={`https://www.instagram.com/${round.instagram}/`}
                target="_blank"
                rel="noreferrer"
                className="text-white underline decoration-white/40 hover:decoration-white"
              >
                @{round.instagram}
              </a>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
