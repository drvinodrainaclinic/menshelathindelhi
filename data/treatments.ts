import { DEEP_CONTENT } from "@/data/treatment-content";

export type TreatmentCategory = "Sexual Wellness" | "Mental Health" | "STI & STD";

export type TreatmentSeed = {
  slug: string;
  title: string;
  category: TreatmentCategory;
  meta_description: string;
  hero_summary: string;
  highlights: string[];
  html: string;
  faqs: { q: string; a: string }[];
  /** Absolute <title> for in-depth pages. */
  seoTitle?: string;
  /** Last medical review date (YYYY-MM-DD) for in-depth pages. */
  updated?: string;
};

type SeedSpec = {
  slug: string;
  title: string;
  category: TreatmentCategory;
  focus: string;
  approach: string;
  highlights?: string[];
};

function buildTreatment(spec: SeedSpec): TreatmentSeed {
  const { slug, title, category, focus, approach } = spec;
  // "Low Libido Treatment" -> "Low Libido" so headings don't read "Treat Low Libido Treatment"
  const condition = title.replace(/\s+(Treatment|Support|Care|Testing)$/i, "");
  const highlights = spec.highlights ?? [
    "100% confidential, stigma-free consultation",
    "Evidence-based evaluation & targeted testing",
    "In-clinic (Saket, New Delhi) & online visits",
  ];

  const meta_description = `Confidential ${title.toLowerCase()} in Saket, New Delhi at Dr. Vinod Raina Clinic. ${focus} Book an online or in-clinic appointment.`;
  const hero_summary = `${focus} Our team at Dr. Vinod Raina Clinic provides private, evidence-based evaluation and a personalized care plan in New Delhi or online.`;

  const html = `<h2>${title} in Delhi: Private, Evidence-Based Care</h2>
<p><strong>Direct Answer:</strong> ${focus} At Dr. Vinod Raina Clinic in Saket, New Delhi, ${title.toLowerCase()} is approached with strict confidentiality, accurate clinical assessment, and practical, guideline-aligned options tailored to your routine.</p>

<h3>How We Evaluate &amp; Treat ${condition}</h3>
<p>${approach}</p>
<ul>
  <li><strong>Private Intake:</strong> Stigma-free review of symptoms, medical history, medications, and personal goals.</li>
  <li><strong>Targeted Diagnostics:</strong> Only clinically relevant labs or screenings are recommended.</li>
  <li><strong>Personalized Plan:</strong> Clear, step-by-step medical, behavioural, or counselling strategies with measurable follow-ups.</li>
</ul>

<h3>Why Patients Choose Dr. Vinod Raina Clinic</h3>
<p>Located near Malviya Nagar Metro Station in Saket, New Delhi, we serve patients across Delhi NCR and pan-India via confidential online consultations. Every discussion and medical record is handled with complete discretion.</p>`;

  const faqs = [
    {
      q: `Is ${title.toLowerCase()} consultation confidential at Dr. Vinod Raina Clinic?`,
      a: `Yes. Every consultation for ${title.toLowerCase()}—whether in-clinic in Saket, New Delhi or online—is strictly private and judgement-free.`,
    },
    {
      q: `Can I consult online for ${title.toLowerCase()}?`,
      a: `Yes. You can book a private video or phone consultation from anywhere in India, or visit our Saket, New Delhi clinic in person.`,
    },
    {
      q: `What should I expect in my first ${title.toLowerCase()} appointment?`,
      a: `You will have a private intake with the doctor, discuss symptoms and history, receive guidance on any helpful tests, and leave with a clear, personalized next-step plan.`,
    },
  ];

  return {
    slug,
    title,
    category,
    meta_description: meta_description.slice(0, 160),
    hero_summary,
    highlights,
    html,
    faqs,
  };
}

const SPECS: SeedSpec[] = [
  // ---- Sexual Wellness (11) ----
  {
    slug: "anorgasmia",
    title: "Anorgasmia Treatment",
    category: "Sexual Wellness",
    focus: "Difficulty or inability to achieve orgasm despite adequate stimulation is common and treatable.",
    approach: "We assess physical, hormonal, medication-related, and psychological factors, then combine targeted behavioural techniques, counselling, and medical support.",
  },
  {
    slug: "compulsive-masturbation",
    title: "Compulsive Masturbation Support",
    category: "Sexual Wellness",
    focus: "When masturbation feels out of control or causes distress, structured, non-judgemental care helps restore balance.",
    approach: "We explore triggers, stress, anxiety, and habit loops, using evidence-based behavioural strategies and confidential counselling.",
  },
  {
    slug: "couples-sex-issues",
    title: "Couple's Sex Issues",
    category: "Sexual Wellness",
    focus: "Addressing mismatched desire, communication gaps, pain, or performance stress together as a couple.",
    approach: "We offer private, supportive sessions for individuals and couples to rebuild comfort, intimacy, and practical communication.",
  },
  {
    slug: "delayed-ejaculation",
    title: "Delayed Ejaculation Treatment",
    category: "Sexual Wellness",
    focus: "Persistent delay or difficulty reaching ejaculation can stem from nerve, medication, or anxiety factors.",
    approach: "We review medications, hormonal and metabolic health, and sensitivity patterns to create a tailored medical and behavioural plan.",
  },
  {
    slug: "erectile-dysfunction",
    title: "Erectile Dysfunction (ED)",
    category: "Sexual Wellness",
    focus: "Stepwise evaluation and evidence-based treatment for erectile dysfunction—physiological, psychological, or both.",
    approach: "We evaluate vascular, hormonal, lifestyle, and anxiety contributors, offering behavioural strategies, counselling, and targeted medications.",
  },
  {
    slug: "low-libido",
    title: "Low Libido Treatment",
    category: "Sexual Wellness",
    focus: "Low sexual desire can be linked to hormones, stress, sleep, medications, or relationship factors.",
    approach: "We perform a focused hormonal and lifestyle review alongside confidential counselling to safely restore desire and energy.",
  },
  {
    slug: "pain-during-sex",
    title: "Pain During Sex (Dyspareunia)",
    category: "Sexual Wellness",
    focus: "Pain during or after intercourse should never be ignored and is treatable with gentle, thorough evaluation.",
    approach: "We identify underlying anatomical, infection-related, lubrication, or pelvic-floor contributors and guide comfortable, stepwise recovery.",
  },
  {
    slug: "performance-anxiety",
    title: "Performance Anxiety Care",
    category: "Sexual Wellness",
    focus: "Worry about sexual performance often creates a self-reinforcing cycle that responds well to structured care.",
    approach: "We combine practical anxiety-reduction exercises, cognitive-behavioural strategies, and supportive clinical follow-up.",
  },
  {
    slug: "porn-addiction",
    title: "Porn Addiction Support",
    category: "Sexual Wellness",
    focus: "Compulsive pornography use affecting arousal, focus, or relationships can be addressed confidentially.",
    approach: "We build realistic habit-reset plans, address underlying stress or boredom triggers, and support healthy sexual responsiveness.",
  },
  {
    slug: "premature-ejaculation",
    title: "Premature Ejaculation (PE)",
    category: "Sexual Wellness",
    focus: "Effective medical and behavioural solutions to improve ejaculatory control and sexual confidence.",
    approach: "We combine proven behavioural techniques, topical or oral medical options when indicated, and practical follow-up milestones.",
  },
  {
    slug: "vaginismus",
    title: "Vaginismus Treatment",
    category: "Sexual Wellness",
    focus: "Involuntary pelvic floor tightening making penetration painful or difficult is highly treatable.",
    approach: "We provide gentle, paced education, pelvic relaxation guidance, and supportive counselling without judgement or rush.",
  },

  // ---- Mental Health (18) ----
  {
    slug: "addiction",
    title: "Addiction & Habit Recovery",
    category: "Mental Health",
    focus: "Confidential, compassionate support for substance or behavioural dependencies.",
    approach: "We assess dependence patterns, co-occurring stress or mood concerns, and build structured relapse-prevention and medical support plans.",
  },
  {
    slug: "adult-adhd",
    title: "Adult ADHD Care",
    category: "Mental Health",
    focus: "Evaluation and practical management for adult attention, focus, impulsivity, and executive-function challenges.",
    approach: "We conduct structured clinical screening and offer tailored behavioural strategies and medical guidance where appropriate.",
  },
  {
    slug: "anger-and-behavioural-issues",
    title: "Anger & Behavioural Issues",
    category: "Mental Health",
    focus: "Practical emotional regulation strategies for irritability, anger outbursts, and interpersonal strain.",
    approach: "We identify triggers, stress load, and sleep/mood links to build healthier response patterns.",
  },
  {
    slug: "anxiety",
    title: "Anxiety Treatment",
    category: "Mental Health",
    focus: "Evidence-based care for persistent worry, restlessness, and physical anxiety symptoms.",
    approach: "We combine calming cognitive-behavioural techniques, lifestyle adjustments, and medical options when clinically needed.",
  },
  {
    slug: "compulsive-sexual-behaviour",
    title: "Compulsive Sexual Behaviour",
    category: "Mental Health",
    focus: "Discreet, non-judgemental clinical care for intrusive sexual urges or behaviours causing distress.",
    approach: "We address underlying emotional regulation, anxiety, and habit cycles with structured therapy and follow-up.",
  },
  {
    slug: "couple-relationship-therapy",
    title: "Couple Relationship Therapy",
    category: "Mental Health",
    focus: "Structured support for communication breakdowns, trust issues, and emotional disconnection.",
    approach: "We facilitate constructive dialogue, boundary setting, and practical tools to strengthen partnership.",
  },
  {
    slug: "depression",
    title: "Depression Care",
    category: "Mental Health",
    focus: "Compassionate evaluation and treatment for persistent low mood, fatigue, and loss of interest.",
    approach: "We evaluate medical and lifestyle factors alongside evidence-based counselling and medication management when indicated.",
  },
  {
    slug: "individual-relationship-issues",
    title: "Individual Relationship Issues",
    category: "Mental Health",
    focus: "Navigate attachment patterns, breakup recovery, boundaries, and relationship stress privately.",
    approach: "One-on-one sessions focused on clarity, self-understanding, and healthier relationship choices.",
  },
  {
    slug: "low-self-esteem",
    title: "Low Self-Esteem Support",
    category: "Mental Health",
    focus: "Overcome chronic self-doubt, body-image worry, and confidence blocks.",
    approach: "We use evidence-based cognitive reframing and practical confidence-building exercises.",
  },
  {
    slug: "ocd",
    title: "OCD Treatment",
    category: "Mental Health",
    focus: "Structured, evidence-based care for intrusive thoughts and repetitive compulsive behaviours.",
    approach: "We guide exposure-based strategies, anxiety management, and medical support when appropriate.",
  },
  {
    slug: "overthinking",
    title: "Overthinking & Rumination Care",
    category: "Mental Health",
    focus: "Break free from repetitive thought loops, decision fatigue, and mental exhaustion.",
    approach: "Practical cognitive tools, mindfulness-based grounding, and sleep/stress alignment.",
  },
  {
    slug: "panic-attacks",
    title: "Panic Attacks Treatment",
    category: "Mental Health",
    focus: "Rapid-relief breathing/grounding tools and long-term care for sudden panic episodes.",
    approach: "We rule out medical mimics, teach acute panic-control techniques, and address underlying triggers.",
  },
  {
    slug: "postpartum-depression",
    title: "Postpartum Depression Care",
    category: "Mental Health",
    focus: "Sensitive, supportive care for mood, overwhelm, and adjustment after childbirth.",
    approach: "We provide empathetic clinical screening, family-aware support, and safe treatment options.",
  },
  {
    slug: "psychosis",
    title: "Psychosis Evaluation & Care",
    category: "Mental Health",
    focus: "Prompt, respectful clinical assessment for perceptual changes, confusion, or severe distress.",
    approach: "We coordinate careful diagnostic evaluation, family guidance, and evidence-based medical care.",
  },
  {
    slug: "sleep-related-issues",
    title: "Sleep-Related Issues & Insomnia",
    category: "Mental Health",
    focus: "Restore restful sleep by addressing insomnia, circadian shifts, and nighttime anxiety.",
    approach: "We combine CBT-I sleep hygiene protocols, stress reduction, and medical review.",
  },
  {
    slug: "stress-burnout",
    title: "Stress & Burnout Recovery",
    category: "Mental Health",
    focus: "Recover from chronic work pressure, emotional exhaustion, and burnout.",
    approach: "Structured recovery plans covering boundaries, nervous-system regulation, and energy restoration.",
  },
  {
    slug: "trauma",
    title: "Trauma-Informed Care",
    category: "Mental Health",
    focus: "Safe, paced support for past trauma, flashbacks, and hypervigilance.",
    approach: "Trauma-sensitive stabilization, grounding techniques, and confidential therapeutic follow-up.",
  },
  {
    slug: "other-mental-health",
    title: "General Mental Health Consultation",
    category: "Mental Health",
    focus: "Not sure what you are experiencing? Start with a confidential, judgement-free mental health evaluation.",
    approach: "We listen carefully, clarify what may be contributing, and guide you to the right care pathway.",
  },

  // ---- STI & STD (9) ----
  {
    slug: "chlamydia",
    title: "Chlamydia Testing & Treatment",
    category: "STI & STD",
    focus: "Discreet screening and fast, guideline-aligned antibiotic treatment for Chlamydia.",
    approach: "We arrange accurate NAAT/urine or swab testing, prescribe targeted treatment, and advise on partner care and re-testing.",
  },
  {
    slug: "gonorrhea",
    title: "Gonorrhoea Testing & Treatment",
    category: "STI & STD",
    focus: "Confidential diagnosis and up-to-date, resistance-aware treatment for Gonorrhoea.",
    approach: "We follow current clinical guidelines for testing, dual/targeted therapy, and cure verification.",
  },
  {
    slug: "hepatitis-testing",
    title: "Hepatitis B & C Testing",
    category: "STI & STD",
    focus: "Confidential blood screening, vaccination guidance, and liver-health follow-up for Hepatitis.",
    approach: "We explain window periods clearly, interpret serology accurately, and coordinate preventive vaccination or specialist care.",
  },
  {
    slug: "herpes",
    title: "Herpes (HSV-1 / HSV-2) Care",
    category: "STI & STD",
    focus: "Compassionate, stigma-free diagnosis and antiviral management for oral or genital herpes.",
    approach: "We provide episodic or suppressive antiviral plans, outbreak-prevention tips, and partner communication guidance.",
  },
  {
    slug: "hiv-aids-testing",
    title: "HIV & AIDS Confidential Testing",
    category: "STI & STD",
    focus: "Accurate 4th-generation HIV testing, window-period counselling, and immediate next-step care.",
    approach: "We explain testing timelines clearly and connect you seamlessly to PEP, PrEP, or ART care when needed.",
  },
  {
    slug: "syphilis-testing",
    title: "Syphilis Testing & Treatment",
    category: "STI & STD",
    focus: "Discreet VDRL/RPR & treponemal screening and effective stage-appropriate treatment.",
    approach: "We interpret lab titres accurately, provide guideline-aligned treatment, and monitor follow-up titres.",
  },
  {
    slug: "hiv-treatment",
    title: "HIV Treatment & ART Care",
    category: "STI & STD",
    focus: "Comprehensive, confidential antiretroviral therapy (ART), viral load & CD4 monitoring in Delhi.",
    approach: "We tailor modern, well-tolerated ART regimens to your lifestyle, monitor viral suppression, and support long-term health.",
  },
  {
    slug: "prep-pep",
    title: "PrEP & PEP (Within 72 Hours)",
    category: "STI & STD",
    focus: "Urgent Post-Exposure Prophylaxis (PEP) within 72 hours and ongoing PrEP prevention in Delhi.",
    approach: "Rapid risk assessment, baseline kidney & HIV screening, 28-day PEP initiation or daily/event-based PrEP follow-up.",
  },
  {
    slug: "sti-testing",
    title: "Comprehensive STI & STD Testing",
    category: "STI & STD",
    focus: "Complete, discreet STI/STD screening panels and same-week treatment guidance in South Delhi.",
    approach: "We recommend only relevant tests based on exposure and symptoms, explain results plainly, and treat confirmed infections.",
  },
];

// In-depth, doctor-reviewed content overrides the short template where available.
export const TREATMENTS_CATALOG: TreatmentSeed[] = SPECS.map((spec) => {
  const base = buildTreatment(spec);
  const deep = DEEP_CONTENT[spec.slug];
  return deep ? { ...base, ...deep } : base;
});

export function getSeedTreatmentBySlug(slug: string): TreatmentSeed | undefined {
  return TREATMENTS_CATALOG.find((t) => t.slug === slug);
}
