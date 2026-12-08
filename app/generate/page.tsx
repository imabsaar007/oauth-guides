import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import {
  getGeneratedGuide,
  getGuideBySlug
} from '@/lib/guides';

import { ConfidenceBadge } from '@/components/confidence-badge';
import { DifficultyBadge } from '@/components/difficulty-badge';
import { GuideActions } from '@/components/guide-actions';
import { DISCLAIMER, guideToMarkdown } from '@/lib/markdown';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type PageProps = {
  params: {
    slug: string;
  };
  searchParams: {
    source?: string;
  };
};

// Resolve static and generated guides.
// Cache avoids duplicate retrieval during the same render.
const resolveGuide = cache(
  async (slug: string, source?: string) => {
    const seed = getGuideBySlug(slug);

    if (source === 'generated' || !seed) {
      const generated = await getGeneratedGuide(slug);

      if (generated) {
        return {
          guide: generated,
          generated: true
        };
      }
    }

    return {
      guide: seed,
      generated: false
    };
  }
);

// Generate dynamic SEO metadata.
export async function generateMetadata({
  params,
  searchParams
}: PageProps): Promise<Metadata> {

  const { guide: g } = await resolveGuide(
    params.slug,
    searchParams.source
  );

  if (!g) {
    return {
      title: 'Guide not found'
    };
  }

  const title = `${g.app_name} OAuth setup — ${
    g.last_researched === '1970-01-01'
      ? 'Research pending'
      : `Difficulty ${g.difficulty}/5`
  }`;

  return {
    title,
    description: g.difficulty_reason,
    openGraph: {
      title,
      description: g.difficulty_reason,
      type: 'article'
    }
  };
}

// Reusable section component.
function Section({
  title,
  children,
  id
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="panel space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

// Reusable list component.
function Items({ items }: { items: string[] }) {
  return items.length ? (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
      {items.map((value, index) => (
        <li key={index}>{value}</li>
      ))}
    </ul>
  ) : (
    <p className="text-sm text-slate-500">
      Pending research.
    </p>
  );
}

// External source link.
function Source({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="break-all text-sm text-blue-700 underline underline-offset-2"
    >
      {url}
    </a>
  );
}

// Main guide page.
export default async function GuidePage({
  params,
  searchParams
}: PageProps) {

  const { guide: g, generated } = await resolveGuide(
    params.slug,
    searchParams.source
  );

  if (!g) {
    notFound();
  }

  const stub = g.last_researched === '1970-01-01';

  return (
    <article className="guide-document mx-auto max-w-4xl space-y-5">

      <Link
        href="/"
        className="text-sm font-medium text-slate-600"
      >
        ← All guides
      </Link>

      {/* Disclaimer */}
      <aside className="sticky top-0 z-10 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
        {DISCLAIMER}
      </aside>

      {/* Low-confidence warning */}
      {generated &&
        g.evidence.filter(
          e => e.confidence === 'docs' && e.source_url
        ).length < 3 && (
          <aside className="rounded border border-amber-300 bg-amber-50 p-3">
            Low-confidence guide — verify manually.

            {!g.evidence.some(
              e => e.confidence === 'docs' && e.source_url
            ) && ' Could not establish documented claims.'}
          </aside>
        )}

      {/* Guide header */}
      <header className="panel space-y-5">

        <p className="eyebrow">
          {g.category} / {g.auth_type}
        </p>

        <h1 className="text-4xl font-bold tracking-tight">
          {g.app_name}
        </h1>

        <div className="flex flex-wrap items-center gap-3">

          {stub ? (
            <span className="font-semibold text-slate-600">
              Research pending — placeholder guide
            </span>
          ) : (
            <DifficultyBadge score={g.difficulty} />
          )}

          <span className="text-xs text-slate-500">
            Last researched:{' '}
            {stub ? 'Not yet researched' : g.last_researched}
          </span>

        </div>

        <p className="text-sm leading-relaxed text-slate-700">
          {g.difficulty_reason}
        </p>

        {/* Setup information */}
        <dl className="grid gap-3 sm:grid-cols-3">

          {[
            ['Setup time', g.setup_time_estimate],
            ['Approval time', g.approval_time_estimate],
            ['Cost', g.cost]
          ].map(([key, value]) => (
            <div
              key={key}
              className="rounded-lg bg-slate-50 p-4"
            >
              <dt className="eyebrow">{key}</dt>

              <dd className="mt-2 text-sm leading-relaxed">
                {value}
              </dd>
            </div>
          ))}

        </dl>

        <GuideActions
          markdown={guideToMarkdown(g)}
          slug={g.slug}
        />

      </header>

      {/* Section navigation */}
      <nav
        aria-label="Guide sections"
        className="flex flex-wrap gap-3 text-sm text-slate-600"
      >

        {[
          ['requirements', 'Requirements'],
          ['steps', 'Steps'],
          ['gotchas', 'Gotchas'],
          ['responsibilities', 'Responsibilities'],
          ['evidence', 'Evidence'],
          ['managed', 'Managed alternative']
        ].map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="underline underline-offset-4"
          >
            {label}
          </a>
        ))}

      </nav>

      {/* Requirements */}
      <Section id="requirements" title="Requirements">
        <Items items={g.requirements} />
      </Section>

      {/* Setup steps */}
      <Section id="steps" title="Steps">

        {g.steps.length ? (
          <ol className="space-y-5">

            {g.steps.map((step, index) => (
              <li key={index} className="flex gap-4">

                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {index + 1}
                </span>

                <div className="min-w-0 space-y-2">

                  <h3 className="font-semibold">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-700">
                    {step.description}
                  </p>

                  {step.source && (
                    <Source url={step.source} />
                  )}

                </div>

              </li>
            ))}

          </ol>
        ) : (
          <p>Pending research.</p>
        )}

      </Section>

      {/* Gotchas */}
      <Section id="gotchas" title="Gotchas">
        <Items items={g.gotchas} />
      </Section>

      {/* Responsibilities */}
      <div
        id="responsibilities"
        className="grid gap-4 md:grid-cols-2"
      >

        <Section title="Agent can do">
          <Items items={g.agent_can_do} />
        </Section>

        <Section title="Human must do">
          <Items items={g.human_must_do} />
        </Section>

      </div>

      {/* Evidence */}
      <Section id="evidence" title="Evidence">

        <p className="text-sm text-slate-600">
          Confidence describes the basis of each claim,
          not a guarantee of current accuracy.
        </p>

        <details className="evidence-details rounded-lg border">

          <summary className="cursor-pointer p-4 font-medium">
            View evidence ({g.evidence.length} claims)
          </summary>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[520px] text-left text-sm">

              <thead className="bg-slate-50">
                <tr>
                  {['Claim', 'Confidence', 'Source'].map(
                    heading => (
                      <th
                        key={heading}
                        scope="col"
                        className="p-3"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>

                {g.evidence.map((evidence, index) => (
                  <tr
                    key={index}
                    className="border-t align-top"
                  >

                    <td className="p-3 leading-relaxed">
                      {evidence.claim}
                    </td>

                    <td className="p-3">
                      <ConfidenceBadge
                        confidence={evidence.confidence}
                      />
                    </td>

                    <td className="max-w-[240px] p-3">

                      {evidence.source_url ? (
                        <Source url={evidence.source_url} />
                      ) : (
                        <span className="text-slate-500">
                          No source supplied
                        </span>
                      )}

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </details>

      </Section>

      {/* Managed OAuth alternative */}
      <Section id="managed" title="Managed alternative">

        <p className="text-sm font-medium">
          {stub
            ? 'Not assessed'
            : g.managed_alternative.relevant
              ? 'Relevant alternative'
              : 'Not identified as relevant'}
        </p>

        <p className="text-sm leading-relaxed text-slate-700">
          {g.managed_alternative.notes}
        </p>

      </Section>

    </article>
  );
}