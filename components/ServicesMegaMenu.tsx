import Link from "next/link";

export default function ServicesMegaMenu() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(32rem,92vw)]">
      <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-2xl shadow-black/15 grid grid-cols-1">
        <p className="font-semibold mb-2">Services</p>
        <ul className="grid gap-1">
          <li>
            <Link href="/services" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              All Services
            </Link>
          </li>
          <li>
            <Link href="/services/vip-consultation" className="block rounded-md px-3 py-2 font-medium hover:bg-[var(--brand-contrast)] hover:text-[var(--brand)]">
              VIP Consultation
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
