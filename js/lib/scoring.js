import { classifyGap } from './gaps.js';
import { itemsOf, tasksOf } from '../content/index.js';

// ETS concordance between the 1-6 band and the 0-30 Reading scale (Test Overview, Table 3).
// Each row: band, lowest 0-30 score in that band, highest.
export const READING_CONCORDANCE = [
  [6, 29, 30], [5.5, 27, 28], [5, 24, 26], [4.5, 22, 23], [4, 18, 21], [3.5, 12, 17],
  [3, 6, 11], [2.5, 4, 5], [2, 3, 3], [1.5, 2, 2], [1, 0, 1],
];

export const bandFor = (scaled) => READING_CONCORDANCE.find(([, low]) => scaled >= low)[0];

/**
 * Estimated score. ETS publishes the band to 0-30 table but not the step from raw answers to the
 * scale, which depends on the difficulty of each form. We use the share of correct answers.
 */
export function estimate(correct, total) {
  const scaled = total ? Math.round((correct / total) * 30) : 0;
  return { scaled, band: bandFor(scaled) };
}

export function markItem(item, response) {
  if (item.kind === 'gap') {
    const result = classifyGap(item.gap, response);
    return { item, response, result, correct: result === 'correct' };
  }
  if (response === undefined || response === null) return { item, response, result: 'blank', correct: false };
  const correct = response === item.question.correct;
  return { item, response, result: correct ? 'correct' : 'wrong', correct };
}

export const markTasks = (taskIds, responses) =>
  tasksOf(taskIds).flatMap((task) => itemsOf(task)).map((item) => markItem(item, responses[item.id]));

export function tally(marks, keyOf) {
  const groups = new Map();
  for (const mark of marks) {
    const key = keyOf(mark);
    const group = groups.get(key) ?? { key, correct: 0, total: 0 };
    group.total += 1;
    if (mark.correct) group.correct += 1;
    groups.set(key, group);
  }
  return [...groups.values()];
}

export const bySkill = (marks) => tally(marks, (m) => m.item.skill);

/** Weakest skill of one session. A practice set is short, so fewer answers are enough. */
export const weakestOf = (record, marks) => weakest(bySkill(marks), record.mode === 'timed' ? 3 : 2);

/** The skill with the lowest accuracy, among those with enough answers to mean something. */
export function weakest(groups, minimum = 5) {
  return groups
    .filter((g) => g.total >= minimum && g.correct < g.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total)[0] ?? null;
}
