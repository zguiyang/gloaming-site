import { ArrowUpRightIcon, GitHubIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { bulletDot, pageTitle, textLink } from '@/components/ui';
import { CHANGELOG_TEXT } from '@/content/changelog';
import { pick, type Locale } from '@/lib/i18n';
import { GITHUB_COMMITS_URL, GITHUB_URL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function ChangelogView({ locale }: { locale: Locale }) {
  const text = pick(CHANGELOG_TEXT, locale);

  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbNode(locale, 'changelog')])} />

      {/* Masthead — release ledger heading; entries start right below */}
      <section className="container pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12">
        <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h1 id="changelog-title" className={cn(pageTitle, 'lg:col-span-7')}>
            {text.title}
          </h1>
          <div className="lg:col-span-5">
            <p className="type-lead text-muted-foreground">{text.lead}</p>
            <p className="mt-4">
              <a
                href={GITHUB_COMMITS_URL}
                target="_blank"
                rel="noreferrer"
                className={cn(textLink, 'inline-flex items-center gap-2 text-sm')}
              >
                <GitHubIcon className="size-4" />
                {text.repoLinkLabel}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/70" aria-labelledby="changelog-title">
        <div className="container py-8 lg:py-12">
          <ol className="flex max-w-5xl flex-col gap-7">
            {text.entries.map((entry) => (
              <li
                key={entry.tag}
                className="grid gap-x-8 gap-y-3 border-b border-border/60 pb-7 sm:grid-cols-[10rem_1fr] lg:grid-cols-[12rem_1fr]"
              >
                <div>
                  <a
                    href={
                      entry.commit
                        ? `${GITHUB_URL}/commit/${entry.commit}`
                        : `${GITHUB_URL}/tree/${encodeURIComponent(entry.tag)}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-accent-foreground underline-offset-4 transition-colors hover:underline"
                  >
                    {entry.tag}
                    <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-70" />
                  </a>
                  <time dateTime={entry.date} className="type-caption mt-1.5 block text-muted-foreground">
                    {formatDate(entry.date, locale)}
                  </time>
                </div>

                <div>
                  <h2 className="font-heading text-lg font-semibold text-foreground sm:text-xl">{entry.title}</h2>
                  <ul className="mt-3 flex flex-col gap-2">
                    {entry.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base leading-relaxed text-muted-foreground"
                      >
                        <span className={bulletDot} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
