/** Časť vypracovaných otázok na skúšku (`GET /api/mobile/courses/[id]/exam-answers`). */
export type ExamAnswerPartSummary = {
  /** Písmeno časti: A–E. */
  code: string;
  title: string;
  topicCount: number;
};

export type ExamAnswerPartsResponse = { parts: ExamAnswerPartSummary[] };

/** Podotázka s vypracovanou odpoveďou (odpoveď môže mať viac riadkov). */
export type ExamAnswerItem = {
  id: string;
  question: string;
  answer: string;
};

/** Okruh obsahuje 1 – 4 podotázky (počet sa líši podľa časti). */
export type ExamAnswerTopic = {
  id: string;
  number: number;
  items: ExamAnswerItem[];
};

/** Časť s okruhmi (`GET /api/mobile/courses/[id]/exam-answers/[part]`). */
export type ExamAnswerPart = {
  code: string;
  title: string;
  topics: ExamAnswerTopic[];
};
