import Link from "next/link";
import { getAllGuides, searchGuides } from "@/lib/guides";
import { DifficultyBadge } from "@/components/difficulty-badge";
export default function Library({
  searchParams,
}: {
  searchParams: { q?: string | string[]; difficulty?: string | string[] };
}) {
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const difficulty =
    typeof searchParams.difficulty === "string" &&
    /^[1-5]$/.test(searchParams.difficulty)
      ? searchParams.difficulty
      : "";
  const guides = (q ? searchGuides(q) : getAllGuides()).filter(
    (g) =>
      !difficulty ||
      (g.last_researched !== "1970-01-01" &&
        g.difficulty === Number(difficulty)),
  );
  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="eyebrow">Developer resources / OAuth</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          OAuth setup guides
        </h1>
        <p className="mt-3 text-slate-600">
          Understand registration, approval and what your agent can automate
          before you start integrating.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href="/generate" className="primary">
            Generate a guide →
          </Link>
          <Link href="/about" className="text-sm underline underline-offset-4">
            How evidence works
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-600">
          Difficulty: 1 = basic registration · 5 = substantial security review.
        </p>
      </header>
      <form
        action="/"
        className="flex flex-wrap items-end gap-3 rounded-xl border bg-white p-4"
      >
        <label className="min-w-[180px] flex-1 text-sm font-medium">
          Search guides
          <input
            name="q"
            defaultValue={q}
            className="field mt-1"
            placeholder="App, category or auth type"
          />
        </label>
        <label className="text-sm font-medium">
          Difficulty
          <select
            name="difficulty"
            defaultValue={difficulty}
            className="field mt-1"
          >
            <option value="">All levels</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}/5
              </option>
            ))}
          </select>
        </label>
        <button className="primary">Search</button>
        <Link href="/" className="secondary">
          Reset
        </Link>
      </form>
      <p className="text-sm text-slate-500">{guides.length} guides found</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col gap-4 rounded-xl border bg-white p-5 transition hover:border-slate-400 hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 font-bold"
              >
                {g.app_name.slice(0, 1)}
              </span>
              <div>
                <h2 className="text-lg font-semibold">{g.app_name}</h2>
                <p className="text-xs text-slate-500">{g.category}</p>
              </div>
            </div>
            <div>
              {g.last_researched === "1970-01-01" ? (
                <span className="text-sm text-slate-500">Research pending</span>
              ) : (
                <DifficultyBadge score={g.difficulty} />
              )}
            </div>
            <div className="text-sm">
              <p className="font-medium">Setup time</p>
              <p className="mt-1 text-slate-600">{g.setup_time_estimate}</p>
            </div>
            <div className="mt-auto border-t pt-3 text-xs text-slate-500">
              Last researched:{" "}
              {g.last_researched === "1970-01-01"
                ? "Not yet researched"
                : g.last_researched.slice(0, 10)}
              <span className="mt-2 block font-semibold text-slate-800">
                Open guide →
              </span>
            </div>
          </Link>
        ))}
      </div>
      {!guides.length && (
        <p role="status" className="rounded-xl border p-6">
          No matching guides. Try another search or reset filters.
        </p>
      )}
      <aside className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
        <h2 className="font-semibold">Don’t see your app?</h2>
        <p className="my-2 text-sm text-slate-600">
          Research a new provider with visible sources and confidence labels.
        </p>
        <Link
          href="/generate"
          className="inline-block text-sm font-semibold underline underline-offset-4"
        >
          Generate a guide →
        </Link>
      </aside>
    </div>
  );
}
