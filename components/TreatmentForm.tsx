"use client";

import { useActionState } from "react";
import Link from "next/link";
import { upsertTreatmentAction } from "@/lib/treatment-actions";
import type { MergedTreatment } from "@/lib/treatment-actions";

export default function TreatmentForm({
  treatment,
  isNew = false,
}: {
  treatment?: MergedTreatment;
  isNew?: boolean;
}) {
  const [state, action, pending] = useActionState(upsertTreatmentAction, null);

  return (
    <form action={action} className="card space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">
          {isNew ? "Create New Treatment Page" : `Edit: ${treatment?.title}`}
        </h2>
        <Link href="/admin/treatments" className="btn btn-ghost text-sm">
          ← All Treatments
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-foreground/70 mb-1">Treatment Title</label>
          <input
            type="text"
            name="title"
            required
            defaultValue={treatment?.title || ""}
            className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground/70 mb-1">Category</label>
          <select
            name="category"
            defaultValue={treatment?.category || "Sexual Wellness"}
            className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
          >
            <option value="Sexual Wellness">Sexual Wellness</option>
            <option value="Mental Health">Mental Health</option>
            <option value="STI & STD">STI &amp; STD</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-foreground/70 mb-1">
            URL Slug (/treatments/...)
          </label>
          <input
            type="text"
            name="slug"
            required
            readOnly={!isNew}
            defaultValue={treatment?.slug || ""}
            placeholder="e.g. erectile-dysfunction"
            className={`w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm ${
              !isNew ? "opacity-70" : ""
            }`}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground/70 mb-1">
            Meta Description (SEO)
          </label>
          <input
            type="text"
            name="meta_description"
            required
            defaultValue={treatment?.meta_description || ""}
            className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-foreground/70 mb-1">Hero Summary</label>
        <textarea
          name="hero_summary"
          rows={2}
          required
          defaultValue={treatment?.hero_summary || ""}
          className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-foreground/70 mb-1">
          Highlights (one per line)
        </label>
        <textarea
          name="highlights"
          rows={3}
          defaultValue={treatment?.highlights?.join("\n") || ""}
          className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-foreground/70 mb-1">
          Page Content HTML (SEO + AEO + GEO)
        </label>
        <textarea
          name="html"
          rows={12}
          required
          defaultValue={treatment?.html || ""}
          className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-xs font-mono"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-foreground/70 mb-1">
          FAQs (JSON array or &quot;Question | Answer&quot; per line)
        </label>
        <textarea
          name="faqs"
          rows={6}
          defaultValue={treatment?.faqs ? JSON.stringify(treatment.faqs, null, 2) : "[]"}
          className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-xs font-mono"
        />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Saving & Indexing..." : "Save & Auto-Index"}
        </button>
        {!isNew && treatment?.slug && (
          <Link href={`/treatments/${treatment.slug}`} target="_blank" className="btn btn-ghost text-sm">
            Preview Live Page ↗
          </Link>
        )}
      </div>
    </form>
  );
}
