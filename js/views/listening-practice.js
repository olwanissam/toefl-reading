// The Listening page: timed tests, and practice sorted by pattern. Tests run in the same exam screen
// as a mock. Practice sets are untimed: hear a recording, answer, and see at once why it is right.
import { h, link, plural } from '../lib/dom.js';
import { play, preload } from '../lib/audio.js';
import { load, remove, save } from '../lib/store.js';
import { lastResult } from '../lib/mock-scoring.js';
import { addMock, mocks } from '../lib/mock-store.js';
import { displayOrder } from '../lib/options.js';
import { LISTENING_SETS, LONGER_SETS, OFFICIAL, REPLY_SETS } from '../content/listening/patterns.js';
import { LISTENING_TESTS } from '../content/listening/tests.js';
import { audioFor, LISTENING_NAMES } from '../content/mock/index.js';
import { icon } from './icons.js';
import { openMock, openMockCard, startSection } from './mock.js';
import { soundCheck } from './setup.js';

const KEY = 'listening-practice';
const LETTERS = 'ABCD';

export function listeningView() {
  const records = mocks();
  const running = Boolean(openMock());
  const saved = load(KEY, null);
  const done = (mock) => { const text = lastResult(mock, records); return text && h('span', { class: 'done' }, ` ✓ ${text}`); };
  const list = (sets, about) => h('ul', { class: 'set-list' }, sets.map((set) => h('li', {}, h('a', { class: 'set', href: `#/listening/${set.id}` },
    h('b', {}, set.title), h('span', {}, about(set), done(set))))));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Listening'),
    h('p', { class: 'lead' }, 'Full timed Listening tests, and practice for each pattern that appears in the official ETS practice tests.'),
    openMockCard(),
    saved && h('div', { class: 'card resume' }, h('p', {}, 'You have an unfinished practice set.'), link(`#/listening/${saved.setId}`, 'Continue', 'button')),
    h('h2', {}, 'Timed Listening tests'),
    h('p', {}, 'Forty-seven questions in 25 to 29 minutes, in two stages. The second stage is harder if you get at least 60% of the first one right. None of this appears in the full mocks.'),
    h('div', { class: 'cards' }, LISTENING_TESTS.map((test) => h('div', { class: 'card' }, h('h3', {}, test.title), h('p', {}, done(test) ?? 'Not taken yet.'),
      h('button', { type: 'button', class: 'button', disabled: running, onclick: () => startSection(test, 'listening') }, `Start ${test.title.toLowerCase()}`)))),
    h('p', { class: 'note' }, 'Each full mock also has a Listening section that you can take alone. Its announcements and talks are a little longer than the official ones. ', link('#/mock', 'Go to the mocks'), '.'),
    soundCheck({ microphone: false }),
    h('h2', {}, 'Choose a Response, by type of line'),
    h('p', {}, `Untimed, with an explanation after every answer. The numbers show how often a type appears in the ${OFFICIAL.lines} lines of three official ETS practice sets. About half of the official questions and requests get an indirect reply, so the last set trains only those. `, link('#/guides/respond', 'Read the guide')),
    list(REPLY_SETS, (set) => `8 lines, seen in ${set.official}`),
    h('h2', {}, 'Conversations, announcements and talks'),
    h('p', {}, 'Sorted by what the questions ask. After each recording you can play it again and read the transcript. Guides: ',
      link('#/guides/conversation', 'conversations'), ', ', link('#/guides/announcement', 'announcements'), ', ', link('#/guides/talk', 'talks')),
    list(LONGER_SETS, (set) => `${plural(set.listening.tasks.length, 'recording')}, ${set.listening.tasks.flatMap((t) => t.questions).length} questions. ${set.official ? `Seen in ${set.official}` : 'All four official types'}`));
  return { title: 'Listening', el };
}

export function listeningPracticeView(id) {
  const set = LISTENING_SETS.find((s) => s.id === id);
  if (!set) return listeningView();
  const { tasks } = set.listening;
  const steps = tasks.flatMap((task, i) => task.questions.map((question, n) => ({ task, question, n, next: tasks[i + 1] })));
  const old = load(KEY, null);
  const state = old?.setId === id ? old : { setId: id, position: 0, responses: {}, heard: {}, startedAt: Date.now() };
  const store = () => save(KEY, state);
  const root = h('section', { class: 'player' });
  let sound = null;
  let disposed = false;
  let checked = false;
  const step = () => steps[state.position];
  const focus = (target = '.prompt') => root.querySelector(target)?.focus({ preventScroll: true });
  const button = (text, onclick, more) => h('button', { type: 'button', class: 'button', onclick, ...more }, text);

  const where = ({ task, n }) => h('div', { class: 'where' },
    h('p', {}, h('b', {}, `Question ${state.position + 1}`), ` of ${steps.length}`, task.questions.length > 1 && `, ${n + 1} of ${task.questions.length} on this recording`),
    h('p', { class: 'task-name' }, LISTENING_NAMES[task.task]));

  function ready(current, problem) {
    const { task } = current;
    preload(audioFor.task(task.id)).catch(() => {});
    root.replaceChildren(where(current), h('div', { class: 'stage' }, ...[
      icon('sound'), h('h1', { class: 'prompt', tabindex: '-1' }, problem ? 'That did not work' : task.intro ?? 'Listen, then choose the best response.'),
      problem && h('p', { class: 'note' }, problem),
      state.position === 0 && !problem && h('p', { class: 'scene' }, set.rule),
      button(problem ? 'Try again' : 'Play the recording', () => listen(current))].filter(Boolean)));
    focus();
  }

  async function listen(current) {
    const { task } = current;
    root.replaceChildren(where(current), h('div', { class: 'stage' }, icon('sound'), h('h1', { class: 'prompt', tabindex: '-1' }, 'Listen'), h('p', { class: 'hint' }, 'Answer after hearing it once, as in the test. You can play it again afterwards.')));
    focus();
    sound = play(audioFor.task(task.id));
    try {
      if (!await sound.done || disposed) return;
      state.heard[task.id] = true;
      store();
      draw();
    } catch {
      if (!disposed) ready(current, 'The recording could not be loaded. Check your connection.');
    }
  }

  function finish() {
    const now = Date.now();
    const record = {
      id: `${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`, mockId: id, title: `Listening: ${set.title}`, sections: ['listening'], practice: true,
      startedAt: state.startedAt, finishedAt: now, done: { listening: { taskIds: tasks.map((t) => t.id), responses: state.responses } }, reviews: {},
    };
    addMock(record);
    remove(KEY);
    location.replace(`#/mock/${record.id}`);
  }
  function next() {
    if (state.position === steps.length - 1) { finish(); return; }
    state.position += 1;
    checked = false;
    store();
    draw();
  }

  function draw() {
    const current = step();
    const { task, question, n } = current;
    if (current.next) preload(audioFor.task(current.next.id)).catch(() => {});
    if (!state.heard[task.id]) { ready(current); return; }
    const own = state.responses[question.id];
    checked ||= own !== undefined;
    let chosen = own;
    const right = own === question.correct;
    const lastOnTask = n === task.questions.length - 1;
    const check = button('Check', () => { state.responses[question.id] = chosen; checked = true; store(); draw(); }, { disabled: true });
    root.replaceChildren(where(current), h('div', { class: 'question-pane narrow' },
      h('h1', { class: 'prompt', id: 'stem', tabindex: '-1' }, question.stem),
      h('div', { class: 'options', role: 'radiogroup', 'aria-labelledby': 'stem' }, displayOrder(question).map((original, i) =>
        h('label', { class: `option ${checked ? (original === question.correct ? 'right' : original === own ? 'wrong' : '') : ''}` },
          h('input', { type: 'radio', name: question.id, value: String(original), checked: own === original, disabled: checked, onchange: () => { chosen = original; check.disabled = false; } }),
          h('span', { class: 'letter', 'aria-hidden': 'true' }, LETTERS[i]), h('span', {}, question.options[original])))),
      checked && h('div', { class: 'feedback', role: 'status' },
        h('p', {}, h('span', { class: `badge ${right ? 'strong' : 'weak'}` }, right ? 'Correct' : 'Not quite'), !right && [' The right answer is: ', h('b', {}, question.options[question.correct])]),
        h('p', {}, question.why),
        // The text stays hidden until the last question on a recording, so it cannot give the next answer away.
        lastOnTask && [h('audio', { controls: true, preload: 'none', src: audioFor.task(task.id) }),
          h('details', { open: task.task === 'respond' }, h('summary', {}, 'Transcript'), task.lines.map(([, text]) => h('p', {}, text)))]),
      h('div', { class: 'controls' }, checked ? button(state.position === steps.length - 1 ? 'See the result' : 'Next', next) : check)));
    focus(checked ? '.controls .button' : '.prompt');
  }

  function onKey(e) {
    if (checked || e.altKey || e.ctrlKey || e.metaKey || e.key.length !== 1) return;
    const choice = '1234'.includes(e.key) ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    const input = choice >= 0 && root.querySelectorAll('.option input')[choice];
    if (!input) return;
    e.preventDefault();
    input.click();
    input.focus();
  }
  document.addEventListener('keydown', onKey);
  draw();
  const el = h('div', { class: 'exam-host' },
    h('div', { class: 'exam-frame' }, h('div', { class: 'exam-bar practice' }, h('p', { class: 'exam-title' }, set.title), h('p', { class: 'badge' }, 'Untimed practice'), link('#/listening', 'Leave (saved)', 'text-button'))),
    root);
  return { title: set.title, el, exam: true, focus, dispose: () => { disposed = true; document.removeEventListener('keydown', onKey); sound?.stop(); } };
}
