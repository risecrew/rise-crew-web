import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageCover } from '@/components/site/page-cover';
import { SectionTitle, TextLink } from '@/components/site/text-link';
import { SessionCards } from '@/components/vcc/session-cards';
import { asLocale } from '@/i18n/as-locale';
import { getVccSessions, pick } from '@/lib/content';
import { formatStampDate } from '@/lib/format';
import { localizedAlternates } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'Meta.vcc' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(locale, '/program/vcc'),
  };
}

// VCC, the startup course run with Kakao Mobility: every session, newest first, each with its card news.
export default async function VccPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('Vcc');
  // Newest first.
  const sessions = [...(await getVccSessions())].reverse();

  return (
    <main id="main" className="bg-stage text-white">
      <PageCover eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />
      <section aria-labelledby="sessions-title" className="border-t border-white/10 section-y">
        <div className="shell">
          <SectionTitle
            id="sessions-title"
            title={t('listTitle')}
            body={t('listBody')}
            link={<TextLink href="/program">{t('back')}</TextLink>}
          />
          <ol className="section-gap grid gap-x-12 gap-y-10 lg:grid-cols-2 lg:gap-y-14">
            {sessions.map((session) => {
              const { number, cards } = session;
              const topic = pick(session.topic, locale);
              return (
                <li
                  key={number}
                  id={`session-${number}`}
                  data-vcc-session={number}
                  className="scroll-mt-[104px] border-t border-white/15 pt-6"
                >
                  <SessionCards
                    photos={Array.from({ length: cards }, (_, i) => ({
                      src: `/images/vcc/${number}-${i + 1}.webp`,
                      alt:
                        i === 0
                          ? t('cover', { number, topic })
                          : t('card', { number, index: i + 1 }),
                      external: false,
                    }))}
                    caption={t('caption', { number, topic })}
                    labels={{
                      open: t('open', { number, count: cards }),
                      cards: t('cards', { count: cards }),
                      close: t('close'),
                      previous: t('previous'),
                      next: t('next'),
                      viewer: t('viewer', { number }),
                    }}
                    head={
                      <>
                        <p className="text-sm break-keep text-white/64">
                          <span className="font-semibold text-lime">{t('number', { number })}</span>
                          {' · '}
                          <time dateTime={session.date} className="tabular-nums">
                            {formatStampDate(session.date, locale)}
                          </time>
                          {' · '}
                          {t(`place.${session.place}`)}
                        </p>
                        <h3 className="mt-2 font-display text-subhead text-balance break-keep">
                          {topic}
                        </h3>
                        <ul className="mt-2 grid gap-1 text-base break-keep">
                          {session.speakers.map((speaker) => (
                            <li key={speaker.name.en}>
                              <span className="font-semibold">{pick(speaker.name, locale)}</span>{' '}
                              <span className="text-white/80">
                                {pick(speaker.org, locale)}
                                {locale === 'ko' ? ' ' : ', '}
                                {pick(speaker.role, locale)}
                              </span>
                              {speaker.mentor ? ' ' : null}
                              {speaker.mentor ? (
                                <span className="inline-block text-sm text-white/64">
                                  · {t('mentor')}
                                </span>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </>
                    }
                  >
                    <p className="text-base break-keep text-white/80">
                      {pick(session.summary, locale)}
                    </p>
                  </SessionCards>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </main>
  );
}
