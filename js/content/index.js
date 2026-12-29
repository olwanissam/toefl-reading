import test1 from './test1.js';
import test2 from './test2.js';
import test3 from './test3.js';
import test4 from './test4.js';
import test5 from './test5.js';
import test6 from './test6.js';
import { practiceAcademic, practiceDaily, practiceWords } from './practice.js';
import { moreWords } from './practice-words.js';
import { fungi, messinian, relays } from './long1.js';
import { cold, prints } from './long2.js';
import { READING_SETS } from './reading-types.js';
import { buildGaps } from '../lib/gaps.js';

export const FORMS = [test1, test2, test3, test4, test5, test6];

export const PRACTICE = {
  words: [...practiceWords, ...moreWords],
  daily: practiceDaily,
  academic: practiceAcademic,
  long: [fungi, relays, messinian, prints, cold],
};

export const TASK_NAMES = {
  words: 'Complete the Words',
  daily: 'Read in Daily Life',
  academic: 'Read an Academic Passage',
  long: 'Extended passage',
};

export const SKILL_NAMES = {
  words: 'Complete the Words',
  'main-idea': 'Main idea',
  detail: 'Factual detail',
  negative: 'Negative fact (EXCEPT)',
  vocabulary: 'Vocabulary in context',
  inference: 'Inference',
  purpose: 'Author’s purpose',
  relationship: 'Relationship between ideas',
  insert: 'Insert a sentence',
};

const allTasks = [
  ...FORMS.flatMap((f) => [...f.module1, ...f.upper, ...f.lower]),
  ...Object.values(PRACTICE).flat(),
  ...READING_SETS.flatMap((s) => s.tasks),
];
const byId = new Map(allTasks.map((t) => [t.id, t]));

export const getTask = (id) => byId.get(id);
export const tasksOf = (ids) => ids.map(getTask).filter(Boolean);
export const everyTask = () => allTasks;

const gapCache = new Map();
/** Text parts and gaps of a Complete the Words task. */
export function partsOf(task) {
  if (!gapCache.has(task.id)) gapCache.set(task.id, buildGaps(task.text));
  return gapCache.get(task.id);
}

/** The scorable items of a task: one per missing word, or one per question. */
export function itemsOf(task) {
  if (task.task === 'words') {
    return partsOf(task)
      .filter((p) => p.word)
      .map((gap) => ({ id: `${task.id}.${gap.gap + 1}`, kind: 'gap', skill: 'words', task, gap, why: task.notes[gap.gap] }));
  }
  return task.questions.map((question) => ({ id: question.id, kind: 'choice', skill: question.skill, task, question }));
}
