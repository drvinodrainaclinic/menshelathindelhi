"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { PincodeGroup } from "@/data/pincodes";

/** Search box over all areas & pincodes — shows which page/route serves that area. */
export default function AreaSearch({ groups }: { groups: PincodeGroup[] }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    const out: { group: PincodeGroup; pin: string; area: string }[] = [];
    for (const g of groups)
      for (const p of g.pincodes)
        for (const a of p.areas)
          if (a.toLowerCase().includes(term) || p.pin.startsWith(term)) out.push({ group: g, pin: p.pin, area: a });
    return out.slice(0, 30);
  }, [q, groups]);

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-lg shadow-teal-900/5">
      <label htmlFor="area-search" className="font-bold">Find your area or pincode</label>
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-black/15 px-3 focus-within:border-[var(--brand)]">
        <Search className="h-5 w-5 text-foreground/50" aria-hidden />
        <input
          id="area-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. Laxmi Nagar, Dwarka, 110092, Sector 62"
          className="w-full py-3 text-[15px] outline-none"
        />
      </div>
      {q.trim().length >= 2 && (
        <ul className="mt-3 max-h-80 divide-y divide-black/5 overflow-y-auto text-[15px]">
          {results.length === 0 && <li className="py-3 text-foreground/60">No match — you can still consult online from anywhere in India.</li>}
          {results.map((r) => (
            <li key={`${r.pin}-${r.area}`} className="flex items-center justify-between gap-3 py-2.5">
              <span>
                <strong>{r.area}</strong> <span className="text-foreground/60">· {r.pin} · {r.group.name}</span>
              </span>
              <Link href={`/sexologist-in-${r.group.slug}`} className="shrink-0 text-sm font-semibold text-[var(--brand)] hover:underline">
                Route &amp; details →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
