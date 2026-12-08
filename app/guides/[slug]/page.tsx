import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGeneratedGuide, getGuideBySlug } from "@/lib/guides";
import { ConfidenceBadge } from "@/components/confidence-badge";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { GuideActions } from "@/components/guide-actions";
import { DISCLAIMER, guideToMarkdown } from "@/lib/markdown";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const g = getGuideBySlug(params.slug) || (await getGeneratedGuide(params.slug))
  if (!g) return { title: "Guide not found" };
  const title = `${g.app_name} OAuth setup — ${g.last_researched === "1970-01-01" ? "Research pending" : `Difficulty ${g.difficulty}/5`}`;
  return {
    title,
    description: g.difficulty_reason,
    openGraph: { title, description: g.difficulty_reason, type: "article" },
  };
}
function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="panel space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
function Items({ items }: { items: string[] }) {
  return items.length ? (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
      {items.map((v, i) => (
        <li key={i}>{v}</li>
      ))}
    </ul>
  ) : (
    <p className="text-sm text-slate-500">Pending research.</p>
  );
}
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
export default async function GuidePage({ params }: { params: { slug: string } }) {
  const g = getGuideBySlug(params.slug) || (await getGeneratedGuide(params.slug))
  if (!g) notFound();
  const generated = !getGuideBySlug(params.slug);
  const stub = g.last_researched === "1970-01-01";
  return (
    <article className="guide-document mx-auto max-w-4xl space-y-5">
      <Link href="/" className="text-sm font-medium text-slate-600">
        ← All guides
      </Link>
      <aside className="sticky top-0 z-10 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
        {DISCLAIMER}
      </aside>
      {generated && g.evidence.filter((e) => e.source_url).length < 3 && (
        <aside className="rounded border border-amber-300 bg-amber-50 p-3">
          Low-confidence guide — verify manually.{" "}
          {!g.evidence.some((e) => e.source_url) &&
            "Could not verify official docs."}
        </aside>
      )}
      <header className="panel space-y-5">
        <p className="eyebrow">
          {g.category} / {g.auth_type}
        </p>
        <h1 className="text-4xl font-bold tracking-tight">{g.app_name}</h1>
        <div className="flex flex-wrap items-center gap-3">
          {stub ? (
            <span className="font-semibold text-slate-600">
              Research pending — placeholder guide
            </span>
          ) : (
            <DifficultyBadge score={g.difficulty} />
          )}
          <span className="text-xs text-slate-500">
            Last researched: {stub ? "Not yet researched" : g.last_researched}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-700">
          {g.difficulty_reason}
        </p>
        <dl className="grid gap-3 sm:grid-cols-3">
          {[
            ["Setup time", g.setup_time_estimate],
            ["Approval time", g.approval_time_estimate],
            ["Cost", g.cost],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-slate-50 p-4">
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <GuideActions markdown={guideToMarkdown(g)} slug={g.slug} />
      </header>
      <nav
        aria-label="Guide sections"
        className="flex flex-wrap gap-3 text-sm text-slate-600"
      >
        {[
          ["requirements", "Requirements"],
          ["steps", "Steps"],
          ["gotchas", "Gotchas"],
          ["responsibilities", "Responsibilities"],
          ["evidence", "Evidence"],
          ["managed", "Managed alternative"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="underline underline-offset-4">
            {label}
          </a>
        ))}
      </nav>
      <Section id="requirements" title="Requirements">
        <Items items={g.requirements} />
      </Section>
      <Section id="steps" title="Steps">
        {g.steps.length ? (
          <ol className="space-y-5">
            {g.steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0 space-y-2">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {s.description}
                  </p>
                  {s.source && <Source url={s.source} />}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p>Pending research.</p>
        )}
      </Section>
      <Section id="gotchas" title="Gotchas">
        <Items items={g.gotchas} />
      </Section>
      <div id="responsibilities" className="grid gap-4 md:grid-cols-2">
        <Section title="Agent can do">
          <Items items={g.agent_can_do} />
        </Section>
        <Section title="Human must do">
          <Items items={g.human_must_do} />
        </Section>
      </div>
      <Section id="evidence" title="Evidence">
        <p className="text-sm text-slate-600">
          Confidence describes the basis of each claim, not a guarantee of
          current accuracy.
        </p>
        <details className="evidence-details rounded-lg border">
          <summary className="cursor-pointer p-4 font-medium">
            View evidence ({g.evidence.length} claims)
          </summary>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {["Claim", "Confidence", "Source"].map((x) => (
                    <th key={x} scope="col" className="p-3">
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.evidence.map((e, i) => (
                  <tr key={i} className="border-t align-top">
                    <td className="p-3 leading-relaxed">{e.claim}</td>
                    <td className="p-3">
                      <ConfidenceBadge confidence={e.confidence} />
                    </td>
                    <td className="max-w-[240px] p-3">
                      {e.source_url ? (
                        <Source url={e.source_url} />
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
      <Section id="managed" title="Managed alternative">
        <p className="text-sm font-medium">
          {stub
            ? "Not assessed"
            : g.managed_alternative.relevant
              ? "Relevant alternative"
              : "Not identified as relevant"}
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          {g.managed_alternative.notes}
        </p>
      </Section>
    </article>
  );
}
