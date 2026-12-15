import Link from 'next/link';

import { FaqItem } from '@/components/faq-item';
import { ArrowUpRightIcon, GitHubIcon, MailIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { buttonSecondary, pageTitle, textLink } from '@/components/ui';
import { FAQ_TEXT, type FaqLink } from '@/content/faq';
import { pick, type Locale } from '@/lib/i18n';
import { GITHUB_ISSUES_URL, SUPPORT_EMAIL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

function FaqLinkList({ links }: { links: FaqLink[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map((link) => {
        const isAnchor = link.external || link.href.startsWith('mailto:');
        if (isAnchor) {
          return (
            <a
              key={link.href}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={cn(textLink, 'inline-flex items-center gap-1')}
            >
              {link.label}
              {link.external ? <ArrowUpRightIcon className="size-3.5" /> : null}
            </a>
          );
        }
        return (
          <Link key={link.href} href={link.href} className={cn(textLink, 'inline-flex items-center gap-1')}>
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}

export function FaqView({ locale }: { locale: Locale }) {
  const text = pick(FAQ_TEXT, locale);

  const jsonLd = jsonLdGraph([
    {
      '@type': 'FAQPage',
      inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
      mainEntity: text.groups.flatMap((group) =>
        group.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: [item.answer, ...(item.bullets ?? []), ...(item.code ? [item.code.content] : [])].join(' '),
          },
        })),
      ),
    },
    breadcrumbNode(locale, 'faq'),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Masthead — title only; categories live in the sticky rail */}
      <section className="container pt-10 pb-10 sm:pt-12 lg:pt-14 lg:pb-12">
        <h1 id="faq-title" className={cn(pageTitle, 'max-w-3xl')}>
          {text.title}
        </h1>
      </section>

      <section className="border-t border-outline-variant/70" aria-labelledby="faq-title">
        <div className="container py-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            <aside className="lg:col-span-3">
              <nav aria-label={text.indexLabel} className="lg:sticky lg:top-24">
                <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col lg:gap-0.5">
                  {text.groups.map((group) => (
                    <li key={group.id}>
                      <a
                        href={`#${group.id}`}
                        className="block py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {group.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="flex flex-col gap-14 lg:col-span-9 lg:gap-16">
              {text.groups.map((group) => (
                <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
                  <h2
                    id={`${group.id}-title`}
                    className="font-heading text-2xl font-bold tracking-tight text-balance text-foreground sm:text-[1.75rem]"
                  >
                    {group.title}
                  </h2>

                  <div className="mt-4">
                    {group.items.map((item) => (
                      <FaqItem key={item.question} question={item.question}>
                        <p>{item.answer}</p>
                        {item.bullets ? (
                          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-accent-foreground">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        ) : null}
                        {item.code ? (
                          <figure className="mt-4">
                            <figcaption className="type-meta mb-2 text-muted-foreground">{item.code.label}</figcaption>
                            <pre className="overflow-x-auto rounded-lg border border-border bg-paper/40 p-4 font-mono text-xs leading-relaxed text-foreground">
                              <code>{item.code.content}</code>
                            </pre>
                          </figure>
                        ) : null}
                        {item.links ? <FaqLinkList links={item.links} /> : null}
                      </FaqItem>
                    ))}
                  </div>
                </section>
              ))}

              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">{text.help.title}</h2>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{text.help.body}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={GITHUB_ISSUES_URL} target="_blank" rel="noreferrer" className={buttonSecondary}>
                    <GitHubIcon className="size-4" />
                    {text.help.githubLabel}
                  </a>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className={cn(textLink, 'inline-flex items-center gap-2 px-3 text-base')}
                  >
                    <MailIcon className="size-4" />
                    {text.help.emailLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
