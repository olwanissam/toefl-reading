// Untimed practice: check each answer as you go.
import { ask, h, link, plural } from '../lib/dom.js';
import { addToHistory, history, load, remove, save } from '../lib/store.js';
import { startPractice, toRecord } from '../lib/session.js';
import { markTasks } from '../lib/scoring.js';
import { recordMisses } from '../lib/spelling.js';
import { PRACTICE, itemsOf, partsOf } from '../content/index.js';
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

export function practiceView() {
  const saved = load(KEY, null);
  const done = new Set(history().flatMap((r) => r.taskIds));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Practice ', h('span', { class: 'badge' }, 'Untimed')),
    h('p', { class: 'lead' }, 'No clock. Check each answer and read the explanation before you move on. None of these texts appear in the timed tests.'),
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
      link('#/practice', 'Leave (saved)', 'text-button')),
  });
  host.append(player.el);
  return { title: session.title, el: host, exam: true, focus: player.focus, dispose: player.dispose };
}
