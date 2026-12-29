// The timed test: directions, module 1, a short change-over, module 2, then results.
import { ask, clock, h, link } from '../lib/dom.js';
import { addToHistory, history, load, remove, save } from '../lib/store.js';
import { SOURCES, WARNINGS_MS } from '../lib/format.js';
import { activeModule, advance, endModule, remaining, startModule2, startTimed, toRecord } from '../lib/session.js';
import { markTasks } from '../lib/scoring.js';
import { recordMisses } from '../lib/spelling.js';
import { FORMS, partsOf } from '../content/index.js';
import { MOCKS } from '../content/mock/index.js';
import { readingSets } from './practice.js';
import { createPlayer } from './player.js';
import { belongsToMock } from './mock.js';

const KEY = 'timed';

function fileResult(session) {
  const record = toRecord(session);
  addToHistory(record);
  recordMisses(markTasks(record.taskIds, record.responses), partsOf);
  remove(KEY);
  return record;
}

/** Brings a saved test up to date. A test that ran out while the page was closed is filed. */
export function timedIsRunning() {
  const session = load(KEY, null);
  if (!session) return false;
  if (advance(session, Date.now())) save(KEY, session);
  if (session.phase !== 'done') return true;
  fileResult(session);
  return false;
}

export function timedView() {
  return timedIsRunning() ? runView(load(KEY, null)) : introView();
}

function introView() {
  const taken = history().filter((r) => r.mode === 'timed');
  const unfinished = load('practice', null);
  const usedBy = (form) => {
    const mock = MOCKS.find((m) => m.readingForm === form.id);
    return mock ? `It is also the Reading section of ${mock.title.toLowerCase()}.` : 'It is not part of any full mock.';
  };
  const start = (form) => {
    save(KEY, startTimed(form, Date.now()));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Reading'),
    h('p', { class: 'lead' }, 'Full timed Reading tests, and practice for each type of question that appears in the official ETS practice tests.'),
    unfinished && h('div', { class: 'card resume' }, h('p', {}, 'You have an unfinished practice set: ', h('b', {}, unfinished.title), '.'), link('#/practice/run', 'Continue', 'button')),
    h('h2', {}, 'Timed Reading tests'),
    h('p', {}, 'The full Reading section: 50 questions in 30 minutes. The clock cannot be paused, and it keeps running if you close the page.'),
    h('div', { class: 'cards' }, FORMS.map((form) => {
      const count = taken.filter((r) => r.formId === form.id).length;
      return h('div', { class: 'card' },
        h('h3', {}, form.title),
        h('p', {}, count ? `Taken ${count === 1 ? 'once' : `${count} times`}. You may remember some answers.` : 'Not taken yet.', ' ', usedBy(form)),
        h('button', { type: 'button', class: 'button', onclick: () => start(form) }, `Start ${form.title.toLowerCase()}`));
    })),
    readingSets(),
    h('h2', {}, 'What you get in a timed test'),
    h('div', { class: 'scroll-x' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Part', 'Texts', 'Questions', 'Time'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {},
        [['Module 1', '2 word paragraphs, 2 daily life texts, 2 academic passages', '35', '21\u00a0min'],
          ['Module 2, harder', '1 word paragraph, 1 academic passage', '15', '9\u00a0min'],
          ['Module 2, easier', '1 word paragraph, 2 daily life texts', '15', '9\u00a0min'],
          ['Total', '8 or 9 texts', '50', '30\u00a0min']]
          .map(([a, ...rest]) => h('tr', {}, h('th', { scope: 'row' }, a), rest.map((c) => h('td', {}, c))))))),
    h('ul', {},
      h('li', {}, 'You take one version of module 2. It is the harder one if you get at least 60% of module 1 right.'),
      h('li', {}, 'You can move freely within a module. You cannot return to module 1.'),
      h('li', {}, 'Warnings appear at five minutes and at one minute. At zero the module locks.'),
      h('li', {}, 'Module 2 starts by itself 30 seconds after module 1 ends.')),
    h('details', {},
      h('summary', {}, 'How this compares with the official format'),
      h('ul', {},
        h('li', {}, 'ETS gives 50 items and about 30 minutes, in two adaptive stages: 18 to 21 minutes, then 9 minutes. We use 21 and 9.'),
        h('li', {}, 'ETS gives 30 Complete the Words items, 5 to 15 daily life items and 5 to 15 academic items. Both versions here stay inside those ranges.'),
        h('li', {}, 'ETS does not publish a fixed number of passages, the exact split between modules or the rule for choosing module 2. The 35 and 15 split and the 60% rule are our estimates.'),
        h('li', {}, 'The official total includes some questions that do not count, and does not say which. Here all 50 count.')),
      h('p', {}, 'Sources: ', [SOURCES.specs, SOURCES.overview, SOURCES.content].flatMap(([name, url], i) =>
        [i ? '; ' : '', h('a', { href: url, target: '_blank', rel: 'noopener' }, name)]), '.')),
    h('h2', {}, 'Keyboard'), keyboardHelp());
  return { title: 'Reading', el };
}

export const keyboardHelp = () => h('dl', { class: 'keys' },
  [['1 to 4, or A to D', 'Choose an answer'],
    ['← and →', 'Previous or next question'],
    ['Tab or Enter', 'Next missing word'],
    ['Ctrl + Enter', 'Next question, also from inside a word (add Shift to go back)']]
    .map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v))));

function runView(session) {
  const host = h('div', { class: 'exam-host' });
  const time = h('span', { class: 'time', role: 'timer' });
  const alert = h('p', { class: 'time-alert', role: 'alert' });
  let player = null;
  let drawnPhase = null;
  let finished = false;

  /** Every change goes through the clock first, so nothing is accepted after the deadline. */
  function commit(change) {
    if (advance(session, Date.now())) {
      save(KEY, session);
      draw();
      return false;
    }
    change();
    save(KEY, session);
    return true;
  }

  function finish() {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    // If another tab already filed this test, addToHistory ignores the second copy.
    const record = fileResult(session);
    location.replace(belongsToMock(record.id) ? '#/mock' : `#/results/${record.id}`);
  }

  async function endEarly() {
    const open = player.unanswered();
    const first = session.phase === 'module1';
    const phase = session.phase;
    const yes = await ask(host, {
      title: first ? 'Finish module 1?' : 'Finish the test?',
      text: `${open ? `You have ${open} unanswered. ` : ''}${first ? 'You cannot return to module 1 afterward.' : belongsToMock(session.id) ? 'You cannot return to Reading afterward.' : 'Your answers will be marked now.'}`,
      yes: first ? 'Finish module 1' : belongsToMock(session.id) ? 'Finish Reading' : 'Finish and see results',
    });
    if (yes && session.phase === phase) {
      commit(() => endModule(session, Date.now()));
      draw();
    }
  }

  async function quit() {
    const yes = await ask(host, {
      title: 'Quit this test?', text: 'Your answers will be deleted and no result will be saved.', yes: 'Quit and delete', danger: true,
    });
    if (!yes || finished) return;
    finished = true;
    remove(KEY);
    location.hash = belongsToMock(session.id) ? '#/mock' : '#/';
  }

  function moduleScreen() {
    const module = activeModule(session);
    const first = session.phase === 'module1';
    player = createPlayer({
      taskIds: module.taskIds, state: session, onChange: commit, onFinish: endEarly,
      finishLabel: first ? 'Finish module 1' : 'Finish test',
      top: h('div', { class: 'exam-bar' },
        h('p', { class: 'exam-title' }, h('span', { class: 'wide-only' }, `${session.title}, `), `module ${first ? 1 : 2} of 2`),
        h('p', { class: 'clock' }, h('span', { class: 'clock-label' }, 'Time left '), time),
        h('button', { type: 'button', class: 'text-button', onclick: quit }, 'Quit'),
        alert),
    });
    host.replaceChildren(player.el);
    player.focus();
  }

  function breakScreen() {
    const go = h('button', {
      type: 'button', class: 'button', onclick: () => { commit(() => startModule2(session, Date.now())); draw(); },
    }, 'Start module 2 now');
    host.replaceChildren(h('div', { class: 'page break' },
      h('h1', {}, 'Module 1 is closed'),
      h('p', { class: 'lead' }, 'Your answers are saved. Module 2 has 15 questions and 9 minutes.'),
      h('p', {}, 'It starts by itself in ', time, '.'), go));
    go.focus();
  }

  function draw() {
    if (session.phase === 'done') { finish(); return; }
    if (session.phase === drawnPhase) return;
    drawnPhase = session.phase;
    player?.dispose();
    player = null;
    alert.textContent = '';
    if (session.phase === 'break') breakScreen();
    else moduleScreen();
    tick();
  }

  function tick() {
    if (finished) return;
    if (advance(session, Date.now())) {
      save(KEY, session);
      draw();
      return;
    }
    const left = remaining(session, Date.now());
    time.textContent = clock(left);
    if (session.phase === 'break') { time.className = 'time'; return; }
    time.className = left <= WARNINGS_MS[1] ? 'time last' : left <= WARNINGS_MS[0] ? 'time low' : 'time';
    const due = WARNINGS_MS.filter((w) => left <= w && !session.warned.includes(w));
    if (due.length) {
      session.warned.push(...due);
      save(KEY, session);
      alert.textContent = left <= WARNINGS_MS[1]
        ? 'One minute left. Fill any blanks now.'
        : 'Five minutes left in this module.';
      setTimeout(() => { alert.textContent = ''; }, 8000);
    }
  }

  const timer = setInterval(tick, 250);
  draw();
  return {
    title: 'Timed test', el: host, exam: true, focus: () => player?.focus(),
    dispose: () => { clearInterval(timer); player?.dispose(); },
  };
}

