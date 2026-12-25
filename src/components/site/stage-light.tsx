import { cn } from '@/lib/utils';

// The one cobalt light behind the opening of a page with no photo. It starts under the header and
// fades out before its own top and foot, so neither the header's line nor the next section cuts it.
// The section around it needs `relative isolate`; `className` says how far down it reaches.
export function StageLight({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      data-stage-light
      className={cn(
        'pointer-events-none absolute inset-x-0 top-[72px] -z-10 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgb(0_62_145/0.5),transparent)]',
        className,
      )}
    />
  );
}
