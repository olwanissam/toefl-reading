// The Writing page: timed tests, and practice sorted by pattern. Tests, emails and posts run in the
// same exam screen as a mock. Sentence sets are untimed and explain every answer at once.
import { h, link, plural } from '../lib/dom.js';
import { load, remove, save } from '../lib/store.js';
import { startMock } from '../lib/mock-session.js';
import { fullSentence, reviewsDue, scoreMock, sentenceCorrect, sentenceOf } from '../lib/mock-scoring.js';
import { addMock, mocks } from '../lib/mock-store.js';
import { DISCUSSION_SETS, EMAIL_SETS, OFFICIAL, SENTENCE_SETS } from '../content/writing/patterns.js';
import { WRITING_TESTS } from '../content/writing/tests.js';
import { sentenceBoard } from './builder.js';
import { examinerCard } from './setup.js';
import { openMock } from './mock.js';

const KEY = 'sentence-practice';

/** The latest result of a test or set in a few words, or nothing. */
export function lastResult(mock, records) {
  const record = records.find((r) => r.mockId === mock.id);
  if (!record) return null;
  if (mock.writing.sentences && mock.practice) {
    const right = mock.writing.sentences.filter((s, i) => sentenceCorrect(s, record.done.writing.build[i])).length;
    return `${right} of ${mock.writing.sentences.length} correct`;
  }
  if (reviewsDue(record, mock).length) return 'done, not marked yet';
  if (!mock.practice) return `${scoreMock(record, mock)[0].scaled} / 30`;
  return `${record.reviews[mock.writing.email ? 'email' : 'discussion'].score} / 5`;
}

export function writingView() {
  const records = mocks();
  const running = openMock();
  const saved = load(KEY, null);
  const start = (mock) => {
    if (openMock()) { location.hash = '#/mock'; return; }
    save('mock', startMock(mock, ['writing'], Date.now()));
    location.hash = '#/mock';
  };
  const done = (mock) => { const text = lastResult(mock, records); return text && h('span', { class: 'done' }, ` ✓ ${text}`); };
  const texts = (sets) => h('ul', { class: 'set-list' }, sets.map((set) => h('li', {},
    h('button', { type: 'button', class: 'set', disabled: Boolean(running), onclick: () => start(set) }, h('b', {}, set.kind), h('span', {}, set.title, done(set))))));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Writing'),
    h('p', { class: 'lead' }, 'Full timed Writing tests, and practice for each pattern that appears in the official ETS practice tests.'),
    running && h('div', { class: 'card resume' }, h('p', {}, h('b', {}, running.title), ' is still open. Finish or quit it before you start something new.'), link('#/mock', 'Continue', 'button')),
    saved && h('div', { class: 'card resume' }, h('p', {}, 'You have an unfinished set of sentences.'), link(`#/writing/${saved.setId}`, 'Continue', 'button')),
    h('h2', {}, 'Timed Writing tests'),
    h('p', {}, 'Ten sentences in 6 minutes, an email in 7 and a discussion post in 10, as in the real section. None of this appears in the full mocks.'),
    h('div', { class: 'cards' }, WRITING_TESTS.map((test) => h('div', { class: 'card' }, h('h3', {}, test.title), h('p', {}, done(test) ?? 'Not taken yet.'),
      h('button', { type: 'button', class: 'button', disabled: Boolean(running), onclick: () => start(test) }, `Start ${test.title.toLowerCase()}`)))),
    h('p', { class: 'note' }, 'Each full mock also has a Writing section that you can take alone. Its sentences are harder than the official ones, and each has a spare word. ', link('#/mock', 'Go to the mocks'), '.'),
    examinerCard(),
    h('h2', {}, 'Build a Sentence, by pattern'),
    h('p', {}, `Untimed, with an explanation after every sentence. The numbers show how often a pattern appears in the ${OFFICIAL.items} sentences of three official ETS practice sets. There, ${OFFICIAL.questions} of ${OFFICIAL.items} answers are questions, and only ${OFFICIAL.spareWord} have a word that you do not need. `, link('#/guides/build', 'Read the guide')),
    h('ul', { class: 'set-list' }, SENTENCE_SETS.map((set) => h('li', {}, h('a', { class: 'set', href: `#/writing/${set.id}` },
      h('b', {}, set.title), h('span', {}, `${plural(set.writing.sentences.length, 'sentence')}, seen in ${set.official}`, done(set)))))),
    h('h2', {}, 'Write an Email, by purpose'),
    h('p', {}, 'One email in 7 minutes. The official tasks ask you to report a problem, give feedback or solve a conflict. ETS also names recommendations and invitations. ', link('#/guides/email', 'Read the guide')),
    texts(EMAIL_SETS),
    h('h2', {}, 'Academic discussion, by type of question'),
    h('p', {}, 'One post in 10 minutes. The official sets contain the first three types. The open question is an extra. ', link('#/guides/discussion', 'Read the guide')),
    texts(DISCUSSION_SETS));
  return { title: 'Writing', el };
}

export function sentencePracticeView(id) {
  const set = SENTENCE_SETS.find((s) => s.id === id);
  if (!set) return writingView();
  const items = set.writing.sentences;
  const old = load(KEY, null);
  const state = old?.setId === id ? old : { setId: id, position: 0, build: {}, checked: false, startedAt: Date.now() };
  const body = h('section', { class: 'player' });
  const store = () => save(KEY, state);

  function finish() {
    const now = Date.now();
    const record = { id: `${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`, mockId: id, title: `Sentences: ${set.title}`, sections: ['writing'], practice: true, startedAt: state.startedAt, finishedAt: now, done: { writing: { build: state.build } }, reviews: {} };
    addMock(record);
    remove(KEY);
    location.replace(`#/mock/${record.id}`);
  }
  function draw(focusOn) {
    const i = state.position;
    const item = items[i];
    const answer = state.build[i] ?? item.chips.map(() => null);
    const put = (slot, value, target) => { state.build[i] = answer.map((v, k) => (k === slot ? value : v)); store(); draw(target); };
    const right = sentenceCorrect(item, answer);
    const next = () => {
      if (i === items.length - 1) { finish(); return; }
      state.position += 1;
      state.checked = false;
      store();
      draw();
    };
    body.replaceChildren(
      h('div', { class: 'where' }, h('p', {}, h('b', {}, `Sentence ${i + 1}`), ` of ${items.length}`), h('p', { class: 'task-name' }, 'Build a Sentence')),
      h('div', { class: 'question-pane narrow' },
        i === 0 && !state.checked && h('p', { class: 'note' }, h('b', {}, 'The pattern: '), set.rule, ' For example: ', h('i', {}, set.example)),
        sentenceBoard({ mock: set, index: i, answer, put, locked: state.checked }),
        state.checked && h('div', { class: 'feedback', role: 'status' },
          h('p', {}, h('span', { class: `badge ${right ? 'strong' : 'weak'}` }, right ? 'Correct' : 'Not quite'), ' ', !right && [h('ins', {}, fullSentence(item, item.chips)), h('br'), 'You built: ', h('del', {}, fullSentence(item, sentenceOf(item, answer)))]),
          h('p', {}, item.note, item.extra && ` The spare word was “${item.extra}”.`)),
        h('div', { class: 'controls' },
          !state.checked && h('button', { type: 'button', class: 'button quiet', disabled: answer.every((v) => v === null), onclick: () => { delete state.build[i]; store(); draw(); } }, 'Clear'),
          state.checked ? h('button', { type: 'button', class: 'button', onclick: next }, i === items.length - 1 ? 'See the result' : 'Next')
            : h('button', { type: 'button', class: 'button', disabled: answer.includes(null), onclick: () => { state.checked = true; store(); draw('.controls .button'); } }, 'Check'))));
    (body.querySelector(focusOn ?? '.prompt') ?? body.querySelector('.prompt')).focus({ preventScroll: true });
  }
  draw();
  const el = h('div', { class: 'exam-host' }, h('div', { class: 'exam-frame' },
    h('div', { class: 'exam-bar practice' }, h('p', { class: 'exam-title' }, set.title), h('p', { class: 'badge' }, 'Untimed practice'), link('#/writing', 'Leave (saved)', 'text-button'))),
    body);
  return { title: set.title, el, exam: true, focus: () => body.querySelector('.prompt')?.focus({ preventScroll: true }) };
}
