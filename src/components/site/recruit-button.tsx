'use client';

import { useEffect, useState } from 'react';
import { ArrowRightIcon, CloseIcon } from '@/components/icons';
import { Link, usePathname } from '@/i18n/navigation';

const DAY = 24 * 60 * 60 * 1000;
const CLOSED_KEY = 'recruit-button-closed';

// Where it follows along: the pages for visitors, not sign-in, forms or management.
function isPublicPage(pathname: string): boolean {
  if (/\/(edit|new)$/.test(pathname)) return false;
  return (
    pathname === '/' || /^\/(about|program|network|join|startups|activities)(\/|$)/.test(pathname)
  );
}

// The way to the open round, in the corner of the window as the page moves. It goes away by itself
// when the round closes, while the round's own block is on screen, and once it is closed, until the
// next visit.
export function RecruitButton({
  closesAt,
  labels,
}: {
  // When the round closes, with its time zone.
  closesAt: string;
  labels: { region: string; title: string; left: string; today: string; close: string };
}) {
  const pathname = usePathname();
  const [days, setDays] = useState<number | null>(null);
  const [atRound, setAtRound] = useState(false);

  useEffect(() => {
    // The pages are built ahead, so the day is the visitor's to tell.
    const tell = () => {
      const end = Date.parse(closesAt);
      const closed = sessionStorage.getItem(CLOSED_KEY) === '1' || Date.now() > end;
      // The round closes at the end of a day, so a whole day left is "1 day", and less is today.
      setDays(closed ? null : Math.floor((end - Date.now()) / DAY));
    };
    tell();
  }, [closesAt, pathname]);

  useEffect(() => {
    const round = document.getElementById('officers');
    const observer = new IntersectionObserver(([entry]) => setAtRound(entry.isIntersecting));
    if (round) observer.observe(round);
    return () => {
      observer.disconnect();
      setAtRound(false);
    };
  }, [pathname]);

  if (days === null || atRound || !isPublicPage(pathname)) return null;

  return (
    <aside
      aria-label={labels.region}
      data-recruit-button
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 flex items-center rounded-full border border-cobalt/20 bg-lime text-cobalt transition-[opacity,translate] duration-200 ease-out md:right-6 md:bottom-6 starting:translate-y-2 starting:opacity-0"
    >
      <Link
        href="/join#officers"
        className="flex h-12 items-center gap-2 rounded-full pl-5 text-[15px] font-semibold whitespace-nowrap underline-offset-4 hover:underline md:h-14 md:text-base"
      >
        {labels.title}
        <span className="rounded-full bg-cobalt px-2 py-0.5 text-[13px] text-white tabular-nums">
          {days > 0 ? labels.left.replace('{days}', String(days)) : labels.today}
        </span>
        <ArrowRightIcon />
      </Link>
      <button
        type="button"
        aria-label={labels.close}
        onClick={() => {
          sessionStorage.setItem(CLOSED_KEY, '1');
          setDays(null);
        }}
        className="inline-flex size-12 items-center justify-center rounded-full text-lg md:size-14"
      >
        <CloseIcon />
      </button>
    </aside>
  );
}
