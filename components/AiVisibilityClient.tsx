"use client";

import { useActionState, useState } from "react";
import { runAiVisibilityCheckAction, runAdvancedClaudeToolAction } from "@/lib/growth-engine";
import type { AiVisibilityRow } from "@/lib/db";

const SAMPLE_QUERIES = [
  "Best HIV treatment clinic in South Delhi",
  "Where to get emergency PEP within 72 hours in Delhi",
  "Confidential STI testing clinic near Saket New Delhi",
  "Best sexologist for erectile dysfunction in Delhi",
];

export default function AiVisibilityClient({
  history,
}: {
  history: AiVisibilityRow[];
}) {
  const [visState, visAction, visPending] = useActionState(runAiVisibilityCheckAction, null);
  const [toolState, toolAction, toolPending] = useActionState(runAdvancedClaudeToolAction, null);

  const [query, setQuery] = useState(SAMPLE_QUERIES[0]);
  const [schemaInput, setSchemaInput] = useState("PEP within 72 hours in Delhi");
  const [questionTopic, setQuestionTopic] = useState("Confidential STI testing in Delhi");
  const [keywordsInput, setKeywordsInput] = useState(
    "pep treatment in delhi\nprep clinic saket\nhiv test cost delhi\ned doctor south delhi\npremature ejaculation treatment delhi\nconfidential std test delhi"
  );

  return (
    <div className="space-y-8">
      {/* AI Citation Tracker */}
      <section className="card space-y-4">
        <div>
          <h3 className="text-lg font-semibold">AI Visibility &amp; Citation Tracker (GEO)</h3>
          <p className="text-sm text-foreground/70">
            Test target patient queries to see if AI engines cite Dr. Vinod Raina Clinic / menshealthindelhi.co.in, and log historical checks.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAMPLE_QUERIES.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuery(q)}
              className="btn btn-ghost !py-1 !px-2.5 text-xs border border-black/10 dark:border-white/10"
            >
              {q}
            </button>
          ))}
        </div>

        <form action={visAction} className="flex flex-wrap gap-3">
          <input
            type="text"
            name="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 min-w-[240px] rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
          />
          <button type="submit" disabled={visPending} className="btn btn-primary">
            {visPending ? "Checking..." : "Check AI Visibility"}
          </button>
        </form>

        {visState?.message && (
          <p className="text-sm text-emerald-700 dark:text-emerald-300">{visState.message}</p>
        )}

        {history.length > 0 && (
          <div className="pt-2">
            <h4 className="text-sm font-semibold mb-2">Recent Visibility Checks</h4>
            <ul className="divide-y divide-black/10 dark:divide-white/10">
              {history.map((h) => (
                <li key={h.id} className="py-2.5 text-sm space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium">{h.query}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        h.cited
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      }`}
                    >
                      {h.engine} · {h.cited ? "Cited / Ready" : "Not Cited"}
                    </span>
                  </div>
                  <p className="text-xs text-foreground/70">{h.snippet}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* AEO Question Mining + Schema Auto-Generator + Keyword Clustering */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card space-y-3">
          <h3 className="text-lg font-semibold">Question Mining Tool (AEO Gaps)</h3>
          <p className="text-xs text-foreground/70">
            Mine real Reddit / Quora / Google questions with 40–60 word direct answers for Featured Snippets.
          </p>
          <form action={toolAction} className="space-y-3">
            <input type="hidden" name="tool" value="questions" />
            <input
              type="text"
              name="input"
              value={questionTopic}
              onChange={(e) => setQuestionTopic(e.target.value)}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
            />
            <button type="submit" disabled={toolPending} className="btn btn-primary text-sm">
              {toolPending ? "Mining..." : "Mine Questions"}
            </button>
          </form>
          {toolState?.tool === "questions" && toolState.output && (
            <textarea
              readOnly
              rows={9}
              value={toolState.output}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
            />
          )}
        </section>

        <section className="card space-y-3">
          <h3 className="text-lg font-semibold">Schema Markup Auto-Generator</h3>
          <p className="text-xs text-foreground/70">
            Generate FAQPage, HowTo, or MedicalWebPage JSON-LD from any topic or page content.
          </p>
          <form action={toolAction} className="space-y-3">
            <input type="hidden" name="tool" value="schema" />
            <input
              type="text"
              name="input"
              value={schemaInput}
              onChange={(e) => setSchemaInput(e.target.value)}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
            />
            <button type="submit" disabled={toolPending} className="btn btn-primary text-sm">
              {toolPending ? "Generating..." : "Generate JSON-LD"}
            </button>
          </form>
          {toolState?.tool === "schema" && toolState.output && (
            <textarea
              readOnly
              rows={9}
              value={toolState.output}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
            />
          )}
        </section>
      </div>

      {/* Keyword Clustering */}
      <section className="card space-y-3">
        <h3 className="text-lg font-semibold">Keyword Clustering (Topical Authority)</h3>
        <p className="text-xs text-foreground/70">
          Paste target keywords (one per line) to group them into topic clusters with Pillar &amp; Cluster URLs.
        </p>
        <form action={toolAction} className="space-y-3">
          <input type="hidden" name="tool" value="cluster" />
          <textarea
            name="input"
            rows={5}
            value={keywordsInput}
            onChange={(e) => setKeywordsInput(e.target.value)}
            className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
          />
          <button type="submit" disabled={toolPending} className="btn btn-primary text-sm">
            {toolPending ? "Clustering..." : "Cluster Keywords"}
          </button>
        </form>
        {toolState?.tool === "cluster" && toolState.output && (
          <textarea
            readOnly
            rows={10}
            value={toolState.output}
            className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
          />
        )}
      </section>
    </div>
  );
}
