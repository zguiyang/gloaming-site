import { cn } from '@/lib/utils';

/*
  Editorial controls — SSOT: DESIGN.md + workbench recipes
  (gloaming-reader features/landing, features/pricing). One primary action per
  region; primary uses the site-only --btn-primary fill so white labels clear
  AA in dark mode; secondary actions are quiet text buttons, never twins.
*/
export const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-medium transition-[background-color,color,box-shadow] duration-200 ease-out-soft';

export const buttonPrimary = cn(
  buttonBase,
  'bg-btn-primary text-primary-foreground shadow-card hover:bg-brand-deep hover:shadow-float',
);

/* Workbench library link: a quiet text button that surfaces a paper fill on hover. */
export const buttonSecondary = cn(
  buttonBase,
  'border border-transparent text-muted-foreground hover:border-outline-variant hover:bg-paper hover:text-foreground',
);

/* Inline UI link — ember text, underline appears on hover. */
export const textLink = 'font-medium text-accent-foreground underline-offset-4 transition-colors hover:underline';

/* Inline prose / legal link — always underlined for scanability in long text. */
export const proseLink =
  'font-medium text-accent-foreground underline decoration-accent-foreground/35 underline-offset-4 transition-colors hover:decoration-accent-foreground';

/* Workbench card recipes. */
export const cardPaper = 'rounded-[14px] border border-outline-variant/80 bg-paper p-6';
export const cardPricing = 'rounded-2xl border border-border bg-card p-8';
export const cardPricingFeatured = 'border-primary/40 shadow-card ring-1 ring-primary/30';

/* Status / label pills — soft ember on brand wash, AA in both themes. */
export const badgeSoft =
  'inline-flex items-center rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-accent-foreground';
export const eyebrowPill =
  'inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-accent-foreground';

/* Workbench neutral chip for step markers. */
export const labelChip =
  'inline-flex items-center gap-2 rounded bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground';

/* Quiet list bullet — a small ember dot on the first line. */
export const bulletDot = 'mt-2 size-1.5 shrink-0 rounded-full bg-primary';

/* Type roles shared by pages. Hero/page H1 uses `pageTitle` or `type-display` directly. */
export const pageTitle = 'type-display text-[2.125rem] text-balance text-foreground sm:text-[2.5rem] lg:text-[2.75rem]';
export const sectionTitle =
  'type-title text-[1.625rem] text-balance text-foreground sm:text-[1.875rem] md:text-[2.25rem]';
export const subTitle = 'type-title text-2xl text-balance text-foreground sm:text-[1.75rem]';

/* Section head — title and optional sans lead, no rule, no running label. */
export function SectionHead({
  title,
  lead,
  id,
  className,
}: {
  title: string;
  lead?: string;
  id?: string;
  className?: string;
}) {
  return (
    <header className={cn('max-w-2xl', className)}>
      <h2 id={id} className={sectionTitle}>
        {title}
      </h2>
      {lead ? <p className="type-lead mt-4 text-muted-foreground">{lead}</p> : null}
    </header>
  );
}
