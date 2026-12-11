'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/icons';

// A titled row of cards that runs off the right edge of the screen and moves sideways: with a swipe
// on a phone or a trackpad, with the arrows, or with the keyboard as focus moves from card to card.
export function SideScroll({
  title,
  labels,
  children,
}: {
  title: ReactNode;
  labels: { previous: string; next: string };
  // The cards, as <li>s.
  children: ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [end, setEnd] = useState({ start: true, finish: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () =>
      setEnd({
        start: el.scrollLeft <= 1,
        finish: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const move = (step: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: step * el.clientWidth * 0.75, behavior: still ? 'auto' : 'smooth' });
  };
  const button =
    'inline-flex size-11 items-center justify-center rounded-full border border-white/40 text-xl transition-colors duration-150 hover:border-white disabled:border-white/15 disabled:text-white/30';

  return (
    <>
      <div className="shell flex items-center justify-between gap-6">
        {title}
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={labels.previous}
            disabled={end.start}
            onClick={() => move(-1)}
            className={button}
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            disabled={end.finish}
            onClick={() => move(1)}
            className={button}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
      <ul
        ref={list}
        className="mt-5 flex snap-x snap-proximity scroll-px-[max(20px,calc((100%-1200px)/2))] [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-[max(20px,calc((100%-1200px)/2))] md:scroll-px-[max(24px,calc((100%-1200px)/2))] md:gap-6 md:px-[max(24px,calc((100%-1200px)/2))]"
      >
        {children}
      </ul>
    </>
  );
}
