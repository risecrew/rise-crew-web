'use client';

import Image from 'next/image';
import { useRef, type ReactNode } from 'react';
import {
  PhotoViewer,
  type ViewerHandle,
  type ViewerLabels,
  type ViewerPhoto,
} from '@/components/board/photo-viewer';

// One VCC session: its card news cover beside what it was about. The cover and the button under the
// text open the same cards, so the cover is left out of the tab order.
export function SessionCards({
  photos,
  caption,
  labels,
  head,
  children,
}: {
  photos: ViewerPhoto[];
  caption: string;
  labels: ViewerLabels & { open: string; cards: string };
  // What stands beside the cover on a phone; the rest goes under both there.
  head: ReactNode;
  children: ReactNode;
}) {
  const viewer = useRef<ViewerHandle>(null);
  const cover = photos[0];
  return (
    <>
      <div className="grid grid-cols-[112px_1fr] items-start gap-x-5 gap-y-3 sm:grid-cols-[176px_1fr] sm:grid-rows-[auto_1fr] sm:gap-x-6 lg:grid-cols-[200px_1fr]">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={(event) => viewer.current?.open(0, event.currentTarget)}
          className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-white/5 sm:row-span-2"
        >
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 176px, 112px"
            className="object-cover transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </button>
        <div className="min-w-0">{head}</div>
        <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
          {children}
          <button
            type="button"
            aria-label={labels.open}
            onClick={(event) => viewer.current?.open(0, event.currentTarget)}
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-150 hover:decoration-lime"
          >
            {labels.cards}
          </button>
        </div>
      </div>
      <PhotoViewer ref={viewer} photos={photos} caption={caption} labels={labels} />
    </>
  );
}
