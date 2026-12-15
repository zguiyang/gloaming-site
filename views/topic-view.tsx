import Link from 'next/link';

import { FaqItem } from '@/components/faq-item';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import {
  buttonPrimary,
  buttonSecondary,
  cardPaper,
  eyebrowPill,
  labelChip,
  pageTitle,
  textLink,
} from '@/components/ui';
import { TOPIC_TEXT, type TopicBlock, type TopicKey } from '@/content/topics';
import { pick, type Locale } from '@/lib/i18n';
import { routePath } from '@/lib/routes';
import { APP_LIBRARY_URL } from '@/lib/site-config';
import { breadcrumbNode, jsonLdGraph } from '@/lib/structured-data';
import { cn } from '@/lib/utils';

/* View chrome shared by all topic pages; doc copy lives in content/. */
const VIEW_TEXT: Record<
  Locale,
  { updatedPrefix: string; faqTitle: string; relatedTitle: string; startReading: string; seePricing: string }
> = {
  zh: {
    updatedPrefix: '最后更新：',
    faqTitle: '常见问题',
    relatedTitle: '相关阅读',
    startReading: '开始阅读',
    seePricing: '查看定价',
  },
  en: {
    updatedPrefix: 'Last updated: ',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Related',
    startReading: 'Start reading',
    seePricing: 'See pricing',
  },
};

function TopicBlockView({ block }: { block: TopicBlock }) {
  switch (block.type) {
    case 'p':
      return <p className="text-base leading-[1.75] text-muted-foreground">{block.text}</p>;
    case 'bullets':
      return (
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-base leading-[1.75] text-muted-foreground marker:text-accent-foreground">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="flex flex-col gap-4">
          {block.items.map((item, index) => (
            <li key={item.title} className={cardPaper}>
              <div className="flex items-start gap-4">
                <span className={cn(labelChip, 'mt-0.5 shrink-0 tabular-nums')} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {block.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="border border-outline-variant bg-paper px-4 py-3 text-left font-semibold text-foreground"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={cell}
                          scope="row"
                          className="border border-outline-variant px-4 py-3 text-left align-top font-medium text-foreground"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={`${row[0]}-${cellIndex}`}
                          className="border border-outline-variant px-4 py-3 align-top leading-relaxed text-muted-foreground"
                        >
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{block.note}</p> : null}
        </div>
      );
  }
}

export function TopicView({ locale, topicKey }: { locale: Locale; topicKey: TopicKey }) {
  const doc = pick(TOPIC_TEXT, locale)[topicKey];
  const view = VIEW_TEXT[locale];

  const jsonLd = jsonLdGraph([
    ...(doc.faq.length > 0
      ? [
          {
            '@type': 'FAQPage',
            inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
            mainEntity: doc.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ]
      : []),
    breadcrumbNode(locale, topicKey),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="container pt-10 pb-16 sm:pt-12 lg:pt-14 lg:pb-20">
        <article className="mx-auto max-w-3xl">
          <header>
            <p className={eyebrowPill}>{doc.eyebrow}</p>
            <h1 className={cn(pageTitle, 'mt-5')}>{doc.title}</h1>
            <p className="type-lead mt-5 text-muted-foreground">{doc.lead}</p>
            <p className="type-meta mt-4 text-muted-foreground">
              {view.updatedPrefix}
              {doc.updated}
            </p>
          </header>

          <div className="mt-8 border-t border-border/60">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-24 border-b border-border/60 py-8 last:border-b-0"
              >
                <h2
                  id={`${section.id}-title`}
                  className="font-heading text-2xl font-bold tracking-tight text-balance text-foreground"
                >
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4">
                  {section.blocks.map((block, blockIndex) => (
                    <TopicBlockView key={blockIndex} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {doc.faq.length > 0 ? (
            <section aria-labelledby="topic-faq-title" className="mt-10">
              <h2
                id="topic-faq-title"
                className="font-heading text-2xl font-bold tracking-tight text-balance text-foreground"
              >
                {view.faqTitle}
              </h2>
              <div className="mt-4">
                {doc.faq.map((item) => (
                  <FaqItem key={item.question} question={item.question}>
                    <p>{item.answer}</p>
                  </FaqItem>
                ))}
              </div>
            </section>
          ) : null}

          <nav aria-label={view.relatedTitle} className="mt-12 border-t border-border/60 pt-8">
            <h2 className="type-meta text-muted-foreground">{view.relatedTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {doc.related.map((link) => (
                <li key={link.route}>
                  <Link href={routePath(locale, link.route)} className={textLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="mt-12 rounded-[14px] border border-outline-variant bg-paper p-8 text-center">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-balance text-foreground">
              {doc.cta.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{doc.cta.body}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href={APP_LIBRARY_URL} target="_blank" rel="noreferrer" className={buttonPrimary}>
                {view.startReading}
                <ArrowUpRightIcon className="size-4" />
              </a>
              <Link href={routePath(locale, 'pricing')} className={buttonSecondary}>
                {view.seePricing}
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
