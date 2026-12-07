import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/seo";
import { QUESTIONS, QUESTION_TOPICS } from "@/data/questions";

export const metadata = {
  title: { absolute: "Sawal-Jawab: Sexual Health Questions in Hindi | Dr. Vinod Raina" },
  description:
    "Sex timing kaise badhaye, shighrapatan ka ilaj, gupt rog, nightfall, sex tablet ka sach — patients ke asli sawalon ke doctor-reviewed jawab. Dr. Vinod Raina, Delhi.",
  alternates: { canonical: "/sawal-jawab" },
  openGraph: {
    title: "Sawal-Jawab: Sexual Health Questions | Dr. Vinod Raina",
    description: "Patients ke asli sawalon ke doctor-reviewed jawab — Hindi/Hinglish me.",
    url: "/sawal-jawab",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function SawalJawabIndex() {
  return (
    <div className="container-page section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Sawal-Jawab — Sexual Health Questions",
          url: absoluteUrl("/sawal-jawab"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: QUESTIONS.map((q, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/sawal-jawab/${q.slug}`),
              name: q.question,
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Sawal-Jawab" }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10">
        <span className="eyebrow"><MessageCircleQuestion className="h-4 w-4" aria-hidden /> Sawal-Jawab</span>
        <h1 className="mt-3 text-3xl sm:text-[2.6rem] font-extrabold leading-tight max-w-3xl">
          Sexual health ke sawal — doctor ke seedhe jawab
        </h1>
        <p className="mt-4 lead max-w-2xl">
          Ye wahi sawal hain jo log sabse zyada Google par poochte hain — sex timing, shighrapatan, erection, gupt rog,
          nightfall, sex tablet aur sperm test. Har jawab Dr. Vinod Raina ke 25+ saal ke anubhav par aadharit, saaf aur imaandaar.
        </p>
      </header>

      {QUESTION_TOPICS.map((topic) => {
        const items = QUESTIONS.filter((q) => q.topic === topic);
        if (!items.length) return null;
        return (
          <section key={topic} className="mb-10" aria-labelledby={`t-${topic}`}>
            <h2 id={`t-${topic}`} className="text-xl font-extrabold">{topic}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {items.map((q) => (
                <li key={q.slug}>
                  <Link href={`/sawal-jawab/${q.slug}`} className="card card-link group h-full">
                    <h3 className="font-bold text-[var(--ink)] group-hover:text-[var(--brand)]">{q.question}</h3>
                    <p className="mt-1.5 text-sm text-foreground/70 line-clamp-2">{q.shortAnswer}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
                      Jawab padhein <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <CTASection title="Apna sawal doctor se poochiye" subtitle="Gopniya consultation — Saket clinic me ya online, poore India se." />
    </div>
  );
}
