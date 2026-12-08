"use client";
import { useState } from "react";
import Link from "next/link";
import type { Progress } from "@/lib/research-agent";
export default function GeneratePage() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [events, setEvents] = useState<Progress[]>([]);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  async function submit() {
    if (busy || !query.trim()) return;
    setBusy(true);
    setEvents([]);
    setError("");
    setUrl("");
    try {
      const r = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      if (!r.ok) throw new Error((await r.json()).error || "Request failed");
      if (!r.body) throw new Error("Streaming unavailable");
      const reader = r.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let finished = false;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let end: number;
        while ((end = buffer.indexOf("\n\n")) >= 0) {
          const frame = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          if (!frame.startsWith("data: ")) continue;
          const e = JSON.parse(frame.slice(6)) as Progress;
          setEvents((old) => [...old, e]);
          if (e.type === "done") {
            setUrl(e.url);
            finished = true;
          }
          if (e.type === "error") throw new Error(e.message);
        }
      }
      if (!finished) throw new Error("Stream ended before a guide was saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-5">
      <header>
        <p className="eyebrow">LIVE RESEARCH</p>
        <h1 className="text-3xl font-bold">Generate an OAuth guide</h1>
        <p className="mt-2 text-slate-600">
          Research provider documentation with visible sources and uncertainty.
        </p>
      </header>
      <form
        className="panel space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <label htmlFor="app" className="block font-medium">
          App name or website URL
        </label>
        <input
          id="app"
          required
          maxLength={300}
          disabled={busy}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Linear or https://airtable.com"
          className="field"
        />
        <button
          disabled={busy || !query.trim()}
          className="primary disabled:opacity-50"
        >
          {busy ? "Researching…" : "Generate guide"}
        </button>
        <p className="text-xs text-slate-600">
          Use a public app name or website only. Never enter secrets. Research
          may take up to a minute.
        </p>
      </form>
      <section className="panel space-y-3" aria-label="Research progress">
        <div role="status" className="text-sm text-slate-600">
          {busy
            ? "Research in progress…"
            : url
              ? "Guide saved successfully."
              : error
                ? "Research stopped."
                : "Ready to research."}
        </div>
        <h2 className="font-semibold">Research progress</h2>
        {!events.length && (
          <p className="text-sm text-slate-600">
            {busy ? "Connecting to research service…" : "Waiting for input."}
          </p>
        )}
        {events.map((e, i) =>
          e.type === "progress" ? (
            <p key={i} className="text-sm font-medium">
              {e.message}
            </p>
          ) : e.type === "source" ? (
            <p key={i} className="text-sm break-all">
              <a
                className="text-blue-700 underline"
                href={e.source.url}
                target="_blank"
                rel="noreferrer"
              >
                {e.source.title}
              </a>
            </p>
          ) : e.type === "warning" ? (
            <p key={i} className="rounded bg-amber-50 p-2 text-sm">
              {e.message}
            </p>
          ) : null,
        )}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p role="alert" className="text-red-800">
              {error}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() => void submit()}
              className="secondary mt-3"
            >
              Retry research
            </button>
          </div>
        )}
        {url && (
          <Link
            className="inline-block rounded bg-slate-900 px-4 py-2 text-white"
            href={url}
          >
            Open generated guide →
          </Link>
        )}
      </section>
    </div>
  );
}
