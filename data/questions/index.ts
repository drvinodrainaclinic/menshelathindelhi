import type { QuestionPage } from "./types";
import { Q_PART1 } from "./part1";
import { Q_PART2 } from "./part2";

export type { QuestionPage };

/** "Sawal-Jawab" pages — real patient questions from search data. */
export const QUESTIONS: QuestionPage[] = [...Q_PART1, ...Q_PART2];

export const QUESTION_TOPICS: QuestionPage["topic"][] = [
  "Timing & PE",
  "Erection",
  "Medicines",
  "Infections",
  "Fertility",
  "Habits",
  "Choosing a doctor",
];

export function getQuestion(slug: string) {
  return QUESTIONS.find((q) => q.slug === slug);
}

export function questionsForTreatment(treatmentSlug: string, limit = 4) {
  return QUESTIONS.filter((q) => q.treatments.includes(treatmentSlug)).slice(0, limit);
}
