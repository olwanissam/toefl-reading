// Untimed practice: check each answer as you go.
import { ask, h, link, plural } from '../lib/dom.js';
import { addToHistory, history, load, remove, save } from '../lib/store.js';
import { startPractice, toRecord } from '../lib/session.js';
import { markTasks } from '../lib/scoring.js';
import { recordMisses } from '../lib/spelling.js';
import { PRACTICE, itemsOf, partsOf } from '../content/index.js';
import { OFFICIAL_READING, READING_SETS, TEXT_SETS, TYPE_SETS } from '../content/reading-types.js';
import { createPlayer } from './player.js';

const KEY = 'practice';
const GROUPS = [
  ['words', 'Complete the Words', 'Ten missing words in each paragraph.', 'words'],
  ['daily', 'Read in Daily Life', 'Short everyday texts with 2 or 3 questions.', 'daily'],
  ['academic', 'Academic passages', 'About 200 words with 5 questions, the length used in the current test.', 'academic'],
  ['long', 'Extended passages', '600 to 800 words with 8 questions. Longer than the current test, for building stamina and vocabulary.', 'academic'],
];

function begin(title, tasks) {
  save(KEY, startPractice(title, tasks, Date.now()));
  location.hash = '#/practice/run';
}

/** Shortcuts to several paragraphs in a row. */
function wordSets(done) {
  const fresh = PRACTICE.words.filter((t) => !done.has(t.id));
  const set = (label, title, tasks) => h('li', {}, h('button', { type: 'button', class: 'set', onclick: () => begin(title, tasks) },
    h('b', {}, label), h('span', {}, plural(tasks.length * 10, 'word'))));
  return [
    fresh.length > 3 && set('Three new paragraphs', 'Three word paragraphs', fresh.slice(0, 3)),
    set(`All ${PRACTICE.words.length} paragraphs`, 'All word paragraphs', PRACTICE.words),
  ];
}

const questionsIn = (set) => set.tasks.flatMap(itemsOf).length;
const isSet = (record, set) => record.mode === 'practice' && record.taskIds.join() === set.tasks.map((t) => t.id).join();

/** The last result of a set, such as “7 of 9”, or null. The history has the newest record first. */
function lastOf(set) {
  const record = history().find((r) => isSet(r, set));
  if (!record) return null;
  const marks = markTasks(record.taskIds, record.responses);
  return `${marks.filter((m) => m.correct).length} of ${marks.length}`;
}

/** Practice sorted by question type and by kind of text, shown on the Reading page. */
export function readingSets() {
  const list = (sets) => h('ul', { class: 'set-list' }, sets.map((set) => {
    const last = lastOf(set);
    return h('li', {}, h('a', { class: 'set', href: `#/practice/${set.id}` },
      h('b', {}, set.title), h('span', {}, `${plural(questionsIn(set), 'question')}, seen in ${set.official}`, last && h('span', { class: 'done' }, ` ✓ ${last}`))));
  }));
  return [
    h('h2', {}, 'Practice by question type'),
    h('p', {}, `Untimed, with an explanation after every answer. The numbers show how often a type appears in the ${OFFICIAL_READING.questions} multiple-choice questions of three official ETS practice sets. Factual detail is by far the most common.`),
    list(TYPE_SETS),
    h('h2', {}, 'Practice by kind of everyday text'),
    h('p', {}, `The numbers show how many of the ${OFFICIAL_READING.dailyTexts} everyday texts in the official sets are of each kind. `, link('#/guides/daily', 'Read the guide')),
    list(TEXT_SETS),
    h('h2', {}, 'Complete the Words and whole passages'),
    h('p', {}, `These words are 30 of the 50 questions in the test. There are ${PRACTICE.words.length} practice paragraphs, and also longer passages with mixed questions. `, link('#/practice', 'Go to the texts')),
  ];
}

/** One set by type: its rule, then the start button. */
export function practiceSetView(id) {
  const set = READING_SETS.find((s) => s.id === id);
  if (!set) return practiceView();
  const saved = load(KEY, null);
  const same = saved && isSet(saved, set);
  const last = lastOf(set);
  const start = h('button', { type: 'button', class: same ? 'button quiet' : 'button', onclick: () => begin(set.title, set.tasks) }, same ? 'Start again' : 'Start');
  const el = h('div', { class: 'page' },
    h('p', {}, link('#/test', 'Back to Reading')),
    h('h1', {}, set.title, ' ', h('span', { class: 'badge' }, 'Untimed')),
    h('p', { class: 'lead' }, set.rule),
    h('p', {}, `${plural(questionsIn(set), 'question')} on ${plural(set.tasks.length, 'short text')}, with an explanation after every answer. `, link(`#/guides/${set.guide}`, 'Read the guide')),
    last && h('p', {}, 'Last result: ', h('b', {}, last), '.'),
    saved && !same && h('p', { class: 'note' }, 'You have an unfinished set, ', h('b', {}, saved.title), '. Starting this one deletes it. ', link('#/practice/run', 'Continue the old one')),
    h('p', { class: 'row' }, same && link('#/practice/run', 'Continue', 'button'), start));
  return { title: set.title, el };
}

export function practiceView() {
  const saved = load(KEY, null);
  const done = new Set(history().flatMap((r) => r.taskIds));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Practice ', h('span', { class: 'badge' }, 'Untimed')),
    h('p', { class: 'lead' }, 'No clock. Check each answer and read the explanation before you move on. None of these texts appear in the timed tests. ', link('#/test', 'Practice by question type'), ' is on the Reading page.'),
    saved && h('div', { class: 'card resume' },
      h('p', {}, 'You have an unfinished set: ', h('b', {}, saved.title), '.'), link('#/practice/run', 'Continue', 'button')),
    GROUPS.map(([key, title, text, guide]) => h('section', {},
      h('h2', {}, title),
      h('p', {}, text, ' ', link(`#/guides/${guide}`, 'Read the guide')),
      h('ul', { class: 'set-list' }, PRACTICE[key].map((task) => h('li', {},
        h('button', { type: 'button', class: 'set', onclick: () => begin(task.title, [task]) },
          h('b', {}, task.title),
          h('span', {}, task.topic ? `${task.topic}, ` : '', plural(itemsOf(task).length, task.task === 'words' ? 'word' : 'question'),
            done.has(task.id) && h('span', { class: 'done' }, ' ✓ done'))))),
      key === 'words' && wordSets(done)))));
  return { title: 'Practice', el };
}

export function practiceRunView() {
  const session = load(KEY, null);
  if (!session) return practiceView();
  const byType = READING_SETS.some((set) => isSet(session, set));
  const host = h('div', { class: 'exam-host' });

  function finish() {
    session.finishedAt = Date.now();
    const record = toRecord(session);
    addToHistory(record);
    recordMisses(markTasks(record.taskIds, record.responses), partsOf);
    remove(KEY);
    location.replace(`#/results/${record.id}`);
  }

  async function confirmFinish() {
    const open = player.unanswered();
    if (open && !(await ask(host, {
      title: 'Finish this set?', text: `You have ${open} unanswered. They will be marked as wrong.`, yes: 'Finish',
    }))) return;
    finish();
  }

  const player = createPlayer({
    taskIds: session.taskIds, state: session, instant: true, finishLabel: 'Finish',
    onChange: (change) => { change(); save(KEY, session); },
    onFinish: confirmFinish,
    top: h('div', { class: 'exam-bar practice' },
      h('p', { class: 'exam-title' }, session.title),
      h('p', { class: 'badge' }, 'Untimed practice'),
      link(byType ? '#/test' : '#/practice', 'Leave (saved)', 'text-button')),
  });
  host.append(player.el);
  return { title: session.title, el: host, exam: true, focus: player.focus, dispose: player.dispose };
}
