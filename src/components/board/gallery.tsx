'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {
  PhotoViewer,
  type ViewerHandle,
  type ViewerLabels,
  type ViewerPhoto,
} from './photo-viewer';

// An activity's photos (wireframe v1.1, §12 E5): a grid, and each opens large in the viewer.
export function Gallery({
  photos,
  caption,
  labels,
}: {
  photos: ViewerPhoto[];
  caption: string;
  labels: ViewerLabels & { open: string };
}) {
  const viewer = useRef<ViewerHandle>(null);
  const count = photos.length;
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-label={`${labels.open} ${i + 1} / ${count}`}
              onClick={(event) => viewer.current?.open(i, event.currentTarget)}
              className="relative block aspect-[3/2] w-full overflow-hidden rounded-xl bg-white/5"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                unoptimized={p.external}
                sizes="(min-width: 808px) 190px, 50vw"
                className="object-cover transition-transform duration-200 ease-out hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer ref={viewer} photos={photos} caption={caption} labels={labels} />
    </>
  );
}
