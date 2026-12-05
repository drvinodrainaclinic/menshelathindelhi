"use client";

import { useEffect, useState } from "react";
import { X, CalendarCheck, ShieldCheck } from "lucide-react";

const SERVICES = [
  "Emergency PEP (Within 72 Hours)",
  "PrEP (HIV Prevention)",
  "HIV Treatment & ART Care",
  "Confidential STI / STD Testing",
  "Erectile Dysfunction (ED)",
  "Premature Ejaculation (PE)",
  "Low Libido / Performance Anxiety",
  "Mental Health / Relationship Therapy",
  "VIP Private Consultation",
  "General Consultation",
];

const TIME_SLOTS = [
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 07:00 PM",
];

export default function BookAppointmentModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [mode, setMode] = useState("In-Clinic (Saket, New Delhi)");
  const [service, setService] = useState(SERVICES[0]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onOpen = () => {
      setError(null);
      setSuccess(null);
      setOpen(true);
    };
    window.addEventListener("open-appointment-modal", onOpen);

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href='/appointments']") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (window.location.pathname.startsWith("/admin")) return;
      if (window.location.pathname === "/appointments") return;
      // Capture phase + stopPropagation: open the popup instead of letting
      // next/link also navigate to /appointments behind it.
      e.preventDefault();
      e.stopPropagation();
      onOpen();
    };
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("open-appointment-modal", onOpen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          date,
          time,
          service: `${service} (${mode})`,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Could not submit your appointment.");
      } else {
        setSuccess(
          data.message || "Appointment request received! Our team will confirm shortly."
        );
        const w = window as unknown as { gtag_report_conversion?: () => void };
        w.gtag_report_conversion?.();
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again or call +91 98716 05858.");
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center bg-[#0b2239]/70 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-black/10 bg-white p-6 shadow-2xl my-4 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Confidential Booking
            </span>
            <h2 id="book-modal-title" className="text-xl font-semibold mt-2">
              Book Appointment
            </h2>
            <p className="text-xs text-foreground/70">
              Dr. Vinod Raina Clinic · Saket, New Delhi or Online Consultation
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn btn-ghost !p-2"
            aria-label="Close appointment popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-800 dark:text-emerald-200 flex items-start gap-3">
              <CalendarCheck className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Request Confirmed in Queue</p>
                <p className="mt-1">{success}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Consultation Mode
                </label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                >
                  <option value="In-Clinic (Saket, New Delhi)">In-Clinic (Saket, New Delhi)</option>
                  <option value="Online Video/Phone">Online Video / Phone</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/75 mb-1">
                  Preferred Time
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                Treatment / Concern
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              >
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground/75 mb-1">
                Confidential Note (Optional)
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any specific concern or preferred callback time..."
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Submitting..." : "Confirm Appointment Request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
