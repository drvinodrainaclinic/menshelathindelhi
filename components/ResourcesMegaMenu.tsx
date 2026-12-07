import Link from "next/link";

export default function ResourcesMegaMenu() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(28rem,92vw)]">
      <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-2xl shadow-black/15 grid grid-cols-1">
        <p className="font-semibold mb-2">Resources</p>
        <ul className="grid gap-1">
          <li>
            <Link href="/resources" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              Blog
            </Link>
          </li>
          <li>
            <Link href="/sawal-jawab" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              Sawal-Jawab (Q&amp;A in Hindi)
            </Link>
          </li>
          <li>
            <Link href="/sexologist-near-me" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              Clinic location &amp; routes
            </Link>
          </li>
          <li>
            <Link href="/areas-we-serve" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              Areas we serve (Delhi NCR)
            </Link>
          </li>
          <li>
            <Link href="/vlog" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              Doctor Videos (90+)
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
