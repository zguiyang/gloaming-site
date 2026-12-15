import Link from 'next/link';
import type { ReactNode } from 'react';

import { JsonLd } from '@/components/json-ld';
import { proseLink } from '@/components/ui';
import { LEGAL_TEXT, type LegalKey } from '@/content/legal';
import { SITE_TEXT } from '@/content/site';
import { pick, type Locale } from '@/lib/i18n';
import { LEGAL_NAV_KEYS, routePath } from '@/lib/routes';
import { SUPPORT_EMAIL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

/**
 * Renders the small inline markup used by content/legal.ts:
 *   **bold**, [[email]], [[aup]]
 */
function renderInline(text: string, locale: Locale, aupLabel: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[\[email\]\]|\[\[aup\]\]/g;
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[0] === '[[email]]') {
      nodes.push(
        <a key={key++} href={`mailto:${SUPPORT_EMAIL}`} className={proseLink}>
          {SUPPORT_EMAIL}
        </a>,
      );
    } else if (match[0] === '[[aup]]') {
      nodes.push(
        <Link key={key++} href={routePath(locale, 'aup')} className={proseLink}>
          {aupLabel}
        </Link>,
      );
    } else {
      nodes.push(
        <strong key={key++} className="font-semibold text-foreground">
          {match[1]}
        </strong>,
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function LegalView({ locale, docKey }: { locale: Locale; docKey: LegalKey }) {
  const text = pick(LEGAL_TEXT, locale);
  const site = pick(SITE_TEXT, locale);
  const doc = text.docs[docKey];
  const aupLabel = site.footer.legal.aup;

  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbNode(locale, docKey)])} />
      <div className="container pt-10 pb-16 sm:pt-12 lg:pt-14 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Contents rail — current document marked by a square 2px ember bar (DESIGN.md selected state) */}
          <aside className="lg:col-span-3">
            <nav aria-label={site.footer.legalTitle} className="lg:sticky lg:top-24">
              <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col lg:gap-0.5">
                {LEGAL_NAV_KEYS.map((key) => {
                  const active = key === docKey;
                  return (
                    <li key={key}>
                      <Link
                        href={routePath(locale, key)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'relative block py-2 pl-3.5 text-sm transition-colors',
                          active
                            ? 'font-semibold text-foreground before:absolute before:top-2 before:bottom-2 before:left-0 before:w-0.5 before:bg-primary'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {site.footer.legal[key]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <article className="lg:col-span-9 xl:col-span-8">
            <header>
              <p className="type-meta text-muted-foreground">
                {text.updatedPrefix}
                {doc.updated}
              </p>
              <h1 className="type-display mt-3 text-[1.875rem] text-balance text-foreground sm:text-[2.25rem]">
                {doc.title}
              </h1>
            </header>

            <div className="mt-8 border-t border-border/60">
              {doc.sections.map((section) => (
                <section key={section.heading} className="border-b border-border/60 py-7 last:border-b-0">
                  <h2 className="font-heading text-xl font-semibold text-foreground">{section.heading}</h2>
                  <div className="mt-3 flex max-w-2xl flex-col gap-3 text-base leading-[1.75] text-muted-foreground">
                    {section.blocks.map((block, blockIndex) =>
                      block.type === 'p' ? (
                        <p key={blockIndex}>{renderInline(block.text, locale, aupLabel)}</p>
                      ) : (
                        <ul
                          key={blockIndex}
                          className="flex list-disc flex-col gap-1.5 pl-5 marker:text-accent-foreground"
                        >
                          {block.items.map((item) => (
                            <li key={item}>{renderInline(item, locale, aupLabel)}</li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
