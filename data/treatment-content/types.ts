/** In-depth, doctor-reviewed content that replaces the short template for a treatment page. */
export type DeepContent = {
  /** Full <title> (absolute, ~60 characters). */
  seoTitle: string;
  meta_description: string;
  hero_summary: string;
  highlights: string[];
  /** HTML body. h2 elements should carry an id for the table of contents. */
  html: string;
  faqs: { q: string; a: string }[];
  /** Date this content was last medically reviewed (YYYY-MM-DD). */
  updated: string;
};
