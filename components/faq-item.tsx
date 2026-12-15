import type { ReactNode } from 'react';

import { PlusIcon } from './icons';

/** Native <details>/<summary> accordion item — works without JavaScript. Workbench accordion recipe. */
export function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  return (
    <details className="group border-b border-border/60 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-base font-medium text-foreground transition-colors group-hover:text-accent-foreground">
          {question}
        </span>
        <PlusIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:text-accent-foreground" />
      </summary>
      <div className="type-body pr-2 pb-5 text-muted-foreground sm:pr-9">{children}</div>
    </details>
  );
}
