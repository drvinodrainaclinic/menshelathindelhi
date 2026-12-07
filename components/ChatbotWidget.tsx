"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageSquareText, X, Send, Phone, MessageCircle, CalendarCheck, ShieldCheck } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PHONE_TEL, whatsappLink } from "@/lib/contact";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Namaste! I'm Dr. Raina's clinic assistant. Ask me anything about HIV, PEP, STIs, ED, PE or appointments — in Hindi or English. Your chat is private.",
};

const QUICK = [
  "Condom fat gaya, ab kya karun?",
  "ED ka ilaj kaise hota hai?",
  "Is my consultation confidential?",
  "Clinic timings and location?",
];

/** Renders **bold** and [text](/path) links. Only site-relative links are made clickable. */
function RichText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => {
        const parts = line.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
        return (
          <Fragment key={li}>
            {parts.map((p, i) => {
              const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
              if (link) {
                const href = link[2].trim();
                return href.startsWith("/") ? (
                  <a key={i} href={href} className="font-semibold text-[var(--brand)] underline underline-offset-2">{link[1]}</a>
                ) : (
                  <span key={i}>{link[1]}</span>
                );
              }
              const bold = p.match(/^\*\*([^*]+)\*\*$/);
              if (bold) return <strong key={i}>{bold[1]}</strong>;
              return <Fragment key={i}>{p}</Fragment>;
            })}
            {li < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </>
  );
}

export default function ChatbotWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [teaser, setTeaser] = useState(false);
  const userOpened = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  useEffect(() => {
    // Don't steal focus (and pop the mobile keyboard) when the panel opened by itself.
    if (open && userOpened.current) inputRef.current?.focus();
  }, [open]);

  // Invite visitors to chat: auto-open on desktop, a small teaser bubble on mobile
  // (a full-screen popup on mobile would hide content and can hurt Google rankings).
  // Shown once per browser session; never again after the visitor closes it.
  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/appointments")) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("chatInviteSeen") === "1";
    } catch {}
    if (seen) return;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("chatInviteSeen", "1");
      } catch {}
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(true);
      else setTeaser(true);
    }, 7000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openChat() {
    userOpened.current = true;
    setTeaser(false);
    setOpen(true);
    try {
      sessionStorage.setItem("chatInviteSeen", "1");
    } catch {}
  }

  if (pathname?.startsWith("/admin")) return null;

  async function send(textArg?: string) {
    const text = (textArg ?? input).trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      window.gtag?.("event", "chatbot_message", { method: "website_chat" });
    } catch {}
    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // greeting is UI-only; send the real conversation
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json().catch(() => ({}));
      const reply: string =
        data?.answer || "Sorry, I couldn't answer that right now. Please call or WhatsApp the clinic.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Network problem — please try again, or call / WhatsApp the clinic." }]);
    } finally {
      setLoading(false);
    }
  }

  const userCount = messages.filter((m) => m.role === "user").length;

  return (
    <>
      {/* Mobile teaser bubble */}
      {teaser && !open && (
        <div className="fixed z-[55] bottom-[9.5rem] right-4 w-[min(280px,calc(100vw-2rem))] animate-fade-in md:hidden">
          <div className="relative rounded-2xl rounded-br-md border border-black/10 bg-white p-3.5 pr-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setTeaser(false)}
              aria-label="Dismiss"
              className="absolute right-1.5 top-1.5 rounded-full p-1 text-foreground/50 hover:bg-black/5"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" onClick={openChat} className="text-left">
              <p className="text-sm font-bold text-[var(--ink)]">Namaste 👋 Koi sawal hai?</p>
              <p className="mt-0.5 text-[13px] text-foreground/70">Yahan private chat karein — HIV, PEP, ED, PE kuch bhi poochhiye.</p>
              <span className="mt-2 inline-flex rounded-full bg-[var(--brand)] px-3 py-1 text-xs font-semibold text-white">Chat shuru karein</span>
            </button>
          </div>
        </div>
      )}

      {/* Launcher: labelled pill on desktop, round button on mobile */}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Chat with clinic assistant"}
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openChat())}
        className="fixed z-[55] bottom-20 md:bottom-5 right-4 md:right-5 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-0 text-white shadow-xl shadow-teal-900/30 transition hover:scale-105 md:px-5"
      >
        {!open && (
          <span className="pointer-events-none absolute inset-0 rounded-full ring-4 ring-[var(--brand)]/30 animate-ping [animation-duration:2.5s]" aria-hidden />
        )}
        {open ? <X className="h-6 w-6" aria-hidden /> : <MessageSquareText className="h-6 w-6" aria-hidden />}
        {!open && <span className="hidden text-sm font-bold md:inline">Chat with us</span>}
        {!open && (
          <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" aria-hidden />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Clinic chat assistant"
          className="fixed z-[60] bottom-36 md:bottom-24 right-4 md:right-5 flex max-h-[min(600px,calc(100vh-11rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl"
        >
          <div className="flex items-center gap-3 bg-[var(--brand)] px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <ShieldCheck className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight">Clinic Assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-white/85">
                <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden /> Online · replies instantly · private
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-lg p-1.5 hover:bg-white/15">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4 text-[14.5px] leading-relaxed" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-[var(--brand)] px-3.5 py-2.5 text-white"
                      : "max-w-[90%] rounded-2xl rounded-bl-md border border-black/5 bg-white px-3.5 py-2.5 text-[var(--ink)] shadow-sm"
                  }
                >
                  {m.role === "assistant" ? <RichText text={m.content} /> : m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-black/5 bg-white px-4 py-3 shadow-sm" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-[var(--brand)]/60" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </div>
              </div>
            )}
            {userCount === 0 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-[var(--brand)]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand-contrast)]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1.5 border-t border-black/5 bg-white px-3 pt-2.5 text-xs font-semibold">
            <TrackedLink track="call_chat" href={PHONE_TEL} className="flex items-center justify-center gap-1 rounded-lg border border-black/10 py-1.5 hover:bg-black/5">
              <Phone className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden /> Call
            </TrackedLink>
            <TrackedLink track="whatsapp_chat" href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 rounded-lg bg-[var(--whatsapp)] py-1.5 text-[#06301b]">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
            </TrackedLink>
            <a href="/appointments" className="flex items-center justify-center gap-1 rounded-lg bg-[var(--brand)] py-1.5 text-white">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden /> Book
            </a>
          </div>

          <form
            className="flex gap-2 bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={800}
              placeholder="Type your question…"
              aria-label="Your question"
              className="min-w-0 flex-1 rounded-xl border border-black/15 px-3 py-2.5 text-[15px] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)] text-white disabled:opacity-40"
            >
              <Send className="h-5 w-5" aria-hidden />
            </button>
          </form>
          <p className="bg-white px-4 pb-3 text-[11px] leading-snug text-foreground/55">
            AI assistant for general information only — not a diagnosis. For emergencies call 112.
          </p>
        </div>
      )}
    </>
  );
}
