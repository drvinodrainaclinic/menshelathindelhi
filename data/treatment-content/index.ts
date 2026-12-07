import type { DeepContent } from "./types";
import { ERECTILE_DYSFUNCTION, PREMATURE_EJACULATION, LOW_LIBIDO, COMPULSIVE_MASTURBATION } from "./sexual";
import { PREP_PEP, HIV_TREATMENT, HIV_TESTING, STI_TESTING } from "./hiv-sti";

export type { DeepContent };

/** Treatment slug → in-depth content. Pages listed here use this instead of the short template. */
export const DEEP_CONTENT: Record<string, DeepContent> = {
  "erectile-dysfunction": ERECTILE_DYSFUNCTION,
  "premature-ejaculation": PREMATURE_EJACULATION,
  "low-libido": LOW_LIBIDO,
  "compulsive-masturbation": COMPULSIVE_MASTURBATION,
  "prep-pep": PREP_PEP,
  "hiv-treatment": HIV_TREATMENT,
  "hiv-aids-testing": HIV_TESTING,
  "sti-testing": STI_TESTING,
};
