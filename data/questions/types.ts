/** A "Sawal-Jawab" (question & answer) page built around how people actually search. */
export type QuestionPage = {
  slug: string;
  /** The question exactly as people search it — used as the H1. */
  question: string;
  /** Short SEO <title> (absolute). */
  seoTitle: string;
  meta_description: string;
  /** 2–3 sentence direct answer shown at the top (featured-snippet friendly). */
  shortAnswer: string;
  /** Body HTML (h2s should carry ids). */
  html: string;
  /** Extra Q&As shown as FAQ with FAQPage schema. */
  faqs: { q: string; a: string }[];
  /** Related treatment page slugs. */
  treatments: string[];
  /** Related YouTube video ids from data/youtube.ts. */
  videoIds: string[];
  /** Search phrases this page answers (from Google Ads search-terms data). */
  searches: string[];
  topic: "Timing & PE" | "Erection" | "Medicines" | "Infections" | "Fertility" | "Habits" | "Choosing a doctor";
  updated: string;
};
