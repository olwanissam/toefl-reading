// Helpers for the Listening, Writing and Speaking content.
// As in the Reading files, the CORRECT option is always written first. The order on screen is a
// fixed shuffle based on the question id.
//
// Voices (see tools/make-audio.py): usm, usf = American; ukm, ukf = British; aum = Australian;
// caf = Canadian.

const question = (stem, options, why) => ({ stem, options, why, correct: 0 });
export const q = question;

/** Listen and Choose a Response: one spoken line, four written replies. */
export const respond = (voice, line, options, why) => ({
  task: 'respond', lines: [[voice, line]], questions: [question('Choose the best response.', options, why)],
});
/** Any longer recording: lines are [voice, text] pairs, spoken in order. */
const recording = (task) => (title, intro, lines, questions) => ({ task, title, intro, lines, questions });
export const conversation = recording('conversation');
export const announcement = recording('announcement');
export const talk = recording('talk');

/** Build a Sentence. `chips` are in the right order; `extra` is a word that is not needed, or null. */
export const build = (context, before, chips, after, extra, note) => ({ context, before, chips, after, extra, note });

/** Give every task and question a stable id, such as l1a3.q1. */
export const number = (prefix, tasks) => tasks.map((task, i) => {
  const id = `${prefix}${i + 1}`;
  return { ...task, id, questions: task.questions.map((item, n) => ({ ...item, id: `${id}.q${n + 1}` })) };
});
