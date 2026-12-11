'use client';

import Image from 'next/image';
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { CloseIcon } from '@/components/icons';

export type ViewerPhoto = { src: string; alt: string; external: boolean };
export type ViewerHandle = { open: (index: number, opener: HTMLButtonElement) => void };
export type ViewerLabels = { close: string; previous: string; next: string; viewer: string };

// A set of photos that opens large: it moves with the arrow buttons, the arrow keys or a swipe (on a phone or a trackpad), says
// where it is ("3 / 24") and closes with Escape or its close button. It is a modal dialog, so the
// page behind it waits and does not scroll. Call `open(index, opener)` on its ref; the focus goes back
// to the opener afterwards.
export function PhotoViewer({
  photos,
  caption,
  labels,
  ref,
}: {
  photos: ViewerPhoto[];
  caption: string;
  labels: ViewerLabels;
  ref: Ref<ViewerHandle>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const touch = useRef<number | null>(null);
  const count = photos.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    // A trackpad sends one swipe as a long run of small wheel events, with a tail that fades out after
    // the fingers lift. One swipe moves one photo: after a move, wait for the run to end, or for it
    // to speed up again, which is a new swipe.
    let moved = 0;
    let waiting = false;
    let lastSize = 0;
    let lastTime = 0;
    let movedAt = 0;
    const onWheel = (event: WheelEvent) => {
      // A pinch zooms the page as usual; nothing else may scroll it, or go back a page.
      if (event.ctrlKey) return;
      event.preventDefault();
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      const size = Math.abs(event.deltaX);
      const ended = event.timeStamp - lastTime > 120;
      const again = event.timeStamp - movedAt > 250 && size > lastSize + 12;
      if (ended || (waiting && again)) {
        moved = 0;
        waiting = false;
      }
      lastSize = size;
      lastTime = event.timeStamp;
      if (waiting) return;
      moved += event.deltaX;
      if (Math.abs(moved) < 40) return;
      go(moved > 0 ? 1 : -1);
      waiting = true;
      movedAt = event.timeStamp;
    };
    dialog.addEventListener('keydown', onKey);
    dialog.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      dialog.removeEventListener('keydown', onKey);
      dialog.removeEventListener('wheel', onWheel);
    };
    // `go` only reads the count, which does not change while the page is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  // The page behind keeps its place, and the width its scroll bar takes.
  useEffect(() => {
    if (!shown) return;
    const { style } = document.documentElement;
    const before = { overflow: style.overflow, gutter: style.scrollbarGutter };
    style.overflow = 'hidden';
    style.scrollbarGutter = 'stable';
    return () => {
      style.overflow = before.overflow;
      style.scrollbarGutter = before.gutter;
    };
  }, [shown]);

  useImperativeHandle(ref, () => ({
    open(i, button) {
      opener.current = button;
      setIndex(i);
      setShown(true);
      dialogRef.current?.showModal();
    },
  }));

  const photo = photos[index];

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.viewer}
      onClose={() => {
        setShown(false);
        opener.current?.focus({ preventScroll: true });
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden overscroll-none bg-stage/95 p-0 text-white backdrop:bg-stage/90"
    >
      <div
        className="flex h-full flex-col"
        onTouchStart={(event) => {
          touch.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          const end = event.changedTouches[0]?.clientX;
          touch.current = null;
          if (start === null || end === undefined || Math.abs(end - start) < 40) return;
          go(end < start ? 1 : -1);
        }}
      >
        <div className="flex h-14 shrink-0 items-center justify-between px-4">
          <p className="text-sm text-white/80 tabular-nums" aria-live="polite">
            {index + 1} / {count}
          </p>
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
            className="inline-flex size-11 items-center justify-center text-2xl"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          {photo ? (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              unoptimized={photo.external}
              sizes="100vw"
              className="object-contain"
            />
          ) : null}
        </div>
        <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-4">
          <button
            type="button"
            onClick={() => go(-1)}
            className="inline-flex h-11 items-center rounded-full border border-white/40 px-5 font-semibold"
          >
            {labels.previous}
          </button>
          <p className="min-w-0 flex-1 text-center text-sm break-keep text-white/64">{caption}</p>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex h-11 items-center rounded-full border border-white/40 px-5 font-semibold"
          >
            {labels.next}
          </button>
        </div>
      </div>
    </dialog>
  );
}
