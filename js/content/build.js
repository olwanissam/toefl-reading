// Small helpers that keep the content files readable.
// Every multiple-choice question is written with the CORRECT option first; the order shown on
// screen is a fixed shuffle based on the question id, so positions carry no clue.

/** mc(skill, stem, [[option, why], ...]) with the correct option first. */
export const mc = (skill, stem, options) => ({ skill, stem, options });

/** insert(sentence, {A: why, B: why, C: why, D: why}, correctLetter) */
export const insert = (sentence, why, correct) => ({
  skill: 'insert',
  stem: 'Four locations, A, B, C and D, are marked in the passage. Where would the following sentence best fit?',
  sentence,
  options: ['A', 'B', 'C', 'D'].map((letter) => [`Location ${letter}`, why[letter]]),
  correct: 'ABCD'.indexOf(correct),
  fixedOrder: true,
});

const withIds = (taskId, questions) =>
  questions.map((q, i) => ({ correct: 0, ...q, id: `${taskId}.q${i + 1}` }));

export const words = (id, title, text, notes) => ({ id, task: 'words', title, text, notes });
export const daily = (id, title, doc, questions) =>
  ({ id, task: 'daily', title, doc, questions: withIds(id, questions) });
export const passage = (id, title, topic, paragraphs, questions) =>
  ({ id, task: 'academic', title, topic, paragraphs, questions: withIds(id, questions) });
export const longPassage = (id, title, topic, paragraphs, questions) =>
  ({ ...passage(id, title, topic, paragraphs, questions), task: 'long' });
/** A short academic text of one to three paragraphs, for practice of a single question type. */
export const excerpt = (id, title, topic, paragraphs, questions) =>
  ({ ...passage(id, title, topic, paragraphs, questions), short: true });
