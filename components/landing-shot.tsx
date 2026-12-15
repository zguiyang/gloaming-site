import { SHOT_ASSET_VERSION } from '@/lib/site-config';
import { cn } from '@/lib/utils';

export const SHOT_WIDTH = 3634;
export const SHOT_HEIGHT = 3164;

/*
 * Product screenshots are 3634×3164 with generous app margin; framing them as
 * cropped plates (fixed ratio, object-cover, top-biased) keeps the real UI in
 * view. Recipe mirrors the workbench landing shot: 18px radius, hairline
 * outline-variant border, card surface, card shadow.
 */
const RATIOS = {
  hero: 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/6]',
  wide: 'aspect-[16/10]',
  photo: 'aspect-[4/3] sm:aspect-[3/2]',
  portrait: 'aspect-[4/5]',
} as const;

const POSITIONS = {
  top: 'object-top',
  center: 'object-center',
  'upper-center': 'object-[50%_28%]',
} as const;

export type ShotRatio = keyof typeof RATIOS;
export type ShotPosition = keyof typeof POSITIONS;

function versionedSrcSet(srcSet: string): string {
  return srcSet
    .split(',')
    .map((candidate) => {
      const [url, descriptor] = candidate.trim().split(/\s+/);
      return descriptor ? `${url}?v=${SHOT_ASSET_VERSION} ${descriptor}` : `${url}?v=${SHOT_ASSET_VERSION}`;
    })
    .join(', ');
}

export function LandingShot({
  src,
  alt,
  ratio = 'wide',
  position = 'top',
  priority = false,
  srcSet,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  ratio?: ShotRatio;
  position?: ShotPosition;
  priority?: boolean;
  /** Candidates without the `?v=` cache-busting query, e.g. `"/a-960.webp 960w, /a.webp 3634w"`. */
  srcSet?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'relative overflow-hidden rounded-[18px] border border-outline-variant/80 bg-card shadow-card',
        RATIOS[ratio],
        className,
      )}
    >
      {/* Static export uses `images.unoptimized`, so a plain <img> is intentional here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${src}?v=${SHOT_ASSET_VERSION}`}
        srcSet={srcSet ? versionedSrcSet(srcSet) : undefined}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn('absolute inset-0 h-full w-full object-cover', POSITIONS[position])}
      />
    </figure>
  );
}
