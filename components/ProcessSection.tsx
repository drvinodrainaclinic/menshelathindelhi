import Image from "next/image";

const STEPS = [
  { title: "Book privately", desc: "Book online, call or WhatsApp. A first name and phone number are enough to start." },
  { title: "Confidential consultation", desc: "Discuss symptoms or exposure one-to-one with the doctor — in clinic or by video." },
  { title: "Only the tests you need", desc: "Targeted labs (HIV, STI panel, hormones) explained in plain language." },
  { title: "Treatment & follow-up", desc: "A clear written plan, medicines and scheduled reviews until you are better." },
];

export default function ProcessSection() {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">How it works</span>
          <h2 id="process-title" className="section-title mt-2">Your visit in 4 simple steps</h2>
          <p className="mt-3 lead max-w-xl">
            We keep every step simple, quick and private — so you can focus on getting better.
          </p>
          <ol className="mt-8 grid gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-white font-bold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-lg">{s.title}</h3>
                  <p className="text-foreground/75 mt-1">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="overflow-hidden rounded-3xl border border-black/5">
          <Image
            src="/images/care-pathway.svg"
            alt="Treatment pathway at Dr. Vinod Raina Clinic: talk, test, treat and follow-up"
            width={800}
            height={640}
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
