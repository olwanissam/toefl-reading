// The full mock: Reading, Listening, Writing and Speaking in the order of the real test.
import { ask, clock, h, link } from '../lib/dom.js';
import { findRecord, load, remove, save } from '../lib/store.js';
import { SOURCES, WARNINGS_MS } from '../lib/format.js';
import { FORMS } from '../content/index.js';
import { findMock, MOCKS } from '../content/mock/index.js';
import { startTimed } from '../lib/session.js';
import { advanceSection, beginPart, chooseSection, closeSection, endPart, otherSections, partLeft, partOf, SECTION_NAMES, SECTIONS, startMock, stopHere } from '../lib/mock-session.js';
import { closeMicrophone, deleteClips } from '../lib/speech.js';
import { addMock, mocks } from '../lib/mock-store.js';
import { timedIsRunning } from './timed.js';
import { examinerCard, soundCheck } from './setup.js';
import { listeningSection } from './listening.js';
import { writingSection } from './writing.js';
import { speakingSection } from './speaking.js';

const KEY = 'mock';
const VIEWS = { listening: listeningSection, writing: writingSection, speaking: speakingSection };
const refresh = () => window.dispatchEvent(new HashChangeEvent('hashchange'));

/** Files a finished Reading section into the mock it belongs to, and moves on. */
function collectReading(state) {
  if (state.section?.name !== 'reading' || !state.section.sessionId) return;
  const record = findRecord(state.section.sessionId);
  if (!record) return;
  const { taskIds, responses, timeUsed, id } = record;
  closeSection(state, { taskIds, responses, timeUsed, recordId: id });
  save(KEY, state);
}

/** Brings the saved mock up to date, and files it when everything is done. */
function current() {
  const state = load(KEY, null);
  if (!state) return { state: null };
  const mock = findMock(state.mockId);
  collectReading(state);
  if (state.section && state.section.name !== 'reading' && advanceSection(state.section, Date.now(), mock)) save(KEY, state);
  if (state.section?.status === 'done') leaveSection(state, mock);
  return state.section ? { state, mock } : { state: null, filed: file(state) };
}

function leaveSection(state, mock) {
  const s = state.section;
  const used = Object.values(s.used).reduce((a, b) => a + b, 0);
  closeSection(state, {
    listening: () => ({ taskIds: [...mock.listening.router, ...mock.listening[s.route]].map((t) => t.id), responses: s.responses, route: s.route, timeUsed: used }),
    writing: () => ({ build: s.build ?? {}, email: s.email ?? '', discussion: s.discussion ?? '', timeUsed: used }),
    speaking: () => ({ clips: s.clips ?? {}, skipped: Boolean(s.skipped), timeUsed: used }),
  }[s.name]());
  save(KEY, state);
}

function file(state) {
  const { id, mockId, title, done, startedAt } = state;
  const sections = SECTIONS.filter((s) => state.sections.includes(s));
  addMock({ id, mockId, title, sections, done, startedAt, finishedAt: Date.now(), reviews: {}, ...(findMock(mockId).practice && { practice: true }) });
  remove(KEY);
  closeMicrophone();
  return id;
}

/** True while a section's clock is running: the page may not be left then. */
export function mockIsRunning() {
  const { state } = current();
  return ['running', 'break'].includes(state?.section?.status);
}
/** True when a test was opened but none of it has been taken, so nothing is lost by leaving it. */
const untouched = ({ done, section }) => !Object.keys(done).length
  && (section.name === 'reading' ? !findRecord(section.sessionId) : section.status === 'intro');
/** The saved mock, if one is waiting to be continued. */
export function openMock() {
  const state = load(KEY, null);
  return state && !(state.section && untouched(state)) ? state : null;
}
/** Shown on the pages for one section, while something is still open. */
export const openMockCard = () => openMock() && h('div', { class: 'card resume' },
  h('p', {}, h('b', {}, openMock().title), ' is still open. Continue it, or end it there and keep the sections you have finished.'), link('#/mock', 'Open it', 'button'));
/** Starts one section of a test, or a practice set, in the exam screen. */
export function startSection(mock, section) {
  if (!openMock()) save(KEY, startMock(mock, [section], Date.now()));
  location.hash = '#/mock';
}
/** The page that a test was started from. */
export const homeOf = (mock) => (mock.readingForm ? '#/mock' : mock.listening ? '#/listening' : mock.speaking ? '#/speaking' : '#/writing');
export const belongsToMock = (recordId) => load(KEY, null)?.section?.sessionId === recordId;

export function mockView() {
  const { state, mock, filed } = current();
  if (filed) {
    queueMicrotask(() => location.replace(`#/mock/${filed}`));
    return { title: 'Full mock', el: h('div', { class: 'page' }) };
  }
  if (!state) return introView();
  return state.section.name === 'reading' || state.section.status === 'intro' ? directionsView(state, mock) : runView(state, mock);
}

const MINUTES = { reading: '30\u00a0min', listening: '25 to 29\u00a0min', writing: '23\u00a0min', speaking: 'about 8\u00a0min' };
const CONTENTS = {
  reading: ['50', 'Complete the Words, daily life texts, academic passages'],
  listening: ['47', '15 to 19 short replies, 5 conversations, 3 to 5 announcements, 2 to 4 talks'],
  writing: ['12', '10 sentences to build, an email, a discussion post'],
  speaking: ['11', '7 sentences to repeat, 4 interview questions'],
};

function introView() {
  const start = (mock, sections) => {
    save(KEY, startMock(mock, sections, Date.now()));
    refresh();
  };
  const startReading = (mock) => {
    save('timed', startTimed(FORMS.find((f) => f.id === mock.readingForm), Date.now()));
    location.hash = '#/test';
  };
  const taken = mocks();
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Full mock test'),
    h('p', { class: 'lead' }, 'All four sections in the order of the real test: 120 questions in about 90 minutes. The examiner then marks your Writing and Speaking. You can also take any section on its own.'),
    h('div', { class: 'cards' }, MOCKS.map((mock) => {
      const times = taken.filter((r) => r.mockId === mock.id && r.sections.length === 4).length;
      return h('div', { class: 'card' },
        h('h2', {}, mock.title),
        h('p', {}, times ? `Taken ${times === 1 ? 'once' : `${times} times`}.` : 'Not taken yet.', ` Its Reading section is ${FORMS.find((f) => f.id === mock.readingForm).title.toLowerCase()}.`),
        h('button', { type: 'button', class: 'button', onclick: () => start(mock, SECTIONS) }, `Start ${mock.title.toLowerCase()}`),
        h('p', {}, 'Or take one section only:'),
        h('div', { class: 'row', role: 'group', 'aria-label': `One section of ${mock.title.toLowerCase()}` }, SECTIONS.map((name) =>
          h('button', { type: 'button', class: 'button quiet', onclick: () => (name === 'reading' ? startReading(mock) : start(mock, [name])) }, SECTION_NAMES[name]))));
    })),
    h('h2', {}, 'Before you start'),
    soundCheck(), examinerCard(),
    h('h2', {}, 'What you will get'),
    h('div', { class: 'scroll-x' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Section', 'Questions', 'Time', 'Tasks'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, SECTIONS.map((s) => h('tr', {}, h('th', { scope: 'row' }, link(`#/guides/${s}`, SECTION_NAMES[s])), h('td', {}, CONTENTS[s][0]), h('td', {}, MINUTES[s]), h('td', {}, CONTENTS[s][1])))))),
    h('ul', {},
      h('li', {}, 'A running section cannot be paused, and its clock keeps going if you close the page. You can rest on the directions page between sections, but the real test has no scheduled break.'),
      h('li', {}, 'Recordings play once. In Listening you cannot return to a question.'),
      h('li', {}, 'Reading and Listening adapt: stage 2 is harder if you get at least 60% of stage 1 right.'),
      h('li', {}, 'You may take notes on paper, as in the test center.')),
    h('details', {}, h('summary', {}, 'How this compares with the official format'),
      h('ul', {},
        h('li', {}, 'Question numbers, section times, the 7 and 10 minutes for the two texts, the 8 to 12 seconds for each repeated sentence and the 45 seconds for each interview answer are the ones ETS publishes.'),
        h('li', {}, 'ETS does not publish a time for the ten sentences (we use the 6 minutes that remain), the rule that chooses stage 2, or the exact split of Listening questions between stages.'),
        h('li', {}, 'The voices are computer voices with American, Canadian, British and Australian accents. ETS also uses mostly computer voices, but they may sound more natural.')),
      h('p', {}, 'Sources: ', [SOURCES.specs, SOURCES.overview].flatMap(([name, url], i) => [i ? '; ' : '', h('a', { href: url, target: '_blank', rel: 'noopener' }, name)]), '.')));
  return { title: 'Full mock', el, dispose: closeMicrophone };
}

const DIRECTIONS = {
  reading: ['Fifty questions in two modules. You can move freely inside a module, but not back to module 1.'],
  listening: ['Each recording plays once, and the questions appear after it. Answer each question to go on. You cannot go back.', 'Stage 1 has 31 questions in 18 minutes. Stage 2 has 16 questions in 7 or 11 minutes. The clock includes the recordings.', 'Put your headphones on now.'],
  writing: ['First build ten sentences, in 6 minutes. Some have a word or phrase that is not needed.', 'Then write an email in 7 minutes and a discussion post in 10 minutes. There is no spelling check, so leave a minute to read your text again.'],
  speaking: ['First repeat seven sentences exactly as you hear them. Then answer four interview questions, with 45 seconds for each.', 'Start speaking right after the tone. There is no time to prepare, and nothing plays twice.', 'Your recordings stay in this browser.'],
};

function directionsView(state, mock) {
  const { name } = state.section;
  const go = () => {
    if (name === 'reading') {
      if (!timedIsRunning()) {
        const session = startTimed(FORMS.find((f) => f.id === mock.readingForm), Date.now());
        state.section.sessionId = session.id;
        save(KEY, state);
        save('timed', session);
      }
      location.hash = '#/test';
      return;
    }
    beginPart(state.section, Date.now());
    save(KEY, state);
    refresh();
  };
  const el = h('div', { class: 'page' });
  const fresh = untouched(state);
  const finished = state.sections.slice(0, state.at);
  const others = otherSections(state);
  const change = (action) => () => {
    action();
    save(KEY, state);
    refresh();
  };
  const quit = async () => {
    if (!fresh && !await ask(el, { title: 'Quit this test?', text: 'Everything from this test will be deleted, except a finished Reading section, which stays in your history.', yes: 'Quit and delete', danger: true })) return;
    deleteClips(state.id).catch(() => {});
    remove(KEY);
    if (homeOf(mock) === '#/mock') refresh();
    else location.hash = homeOf(mock);
  };
  el.append(...[
    h('p', { class: 'task-name' }, state.sections.length > 1 ? `${state.title}, section ${state.at + 1} of ${state.sections.length}` : state.title),
    h('h1', {}, SECTION_NAMES[name]),
    ...(mock.directions ?? DIRECTIONS[name]).map((t) => h('p', {}, t)),
    h('p', { class: 'row' }, h('button', { type: 'button', class: 'button', onclick: go }, `Start ${SECTION_NAMES[name]}`), h('button', { type: 'button', class: 'text-button', onclick: quit }, fresh ? 'Choose a different test' : 'Quit this test')),
    h('p', { class: 'note' }, 'The clock starts when you press the button.'),
    others.length > 0 && h('div', { class: 'card' }, h('h2', {}, 'Do another section first'),
      h('p', {}, 'The real test goes in the order Reading, Listening, Writing, Speaking. Here you can take them in any order.'),
      h('div', { class: 'row' }, others.map((s) => h('button', { type: 'button', class: 'button quiet', onclick: change(() => chooseSection(state, s)) }, SECTION_NAMES[s])))),
    finished.length > 0 && h('div', { class: 'card' }, h('h2', {}, 'Stop here'),
      h('p', {}, `You have finished ${finished.map((s) => SECTION_NAMES[s]).join(', ')}. You can end the test now and keep those results. You will not get a total score.`),
      h('button', { type: 'button', class: 'button quiet', onclick: change(() => stopHere(state)) }, 'End the test and see results'))].filter(Boolean));
  return { title: SECTION_NAMES[name], el, focus: () => el.querySelector('.button').focus() };
}

const PART_NAMES = { module1: 'stage 1 of 2', module2: 'stage 2 of 2', build: 'build a sentence', email: 'email', discussion: 'discussion', repeat: 'listen and repeat', interview: 'interview' };
const AFTER = {
  module2: (s) => ['Stage 1 is closed', `Stage 2 has 16 questions and ${s.route === 'lower' ? 7 : 11} minutes.`],
  email: () => ['Next: write an email', 'You will have 7 minutes.'],
  discussion: () => ['Next: write for a discussion', 'You will have 10 minutes. Aim for at least 100 words.'],
  interview: () => ['Next: take an interview', 'You will hear four questions. Answer each one as soon as you hear the tone. You have 45 seconds each time.'],
};

function runView(state, mock) {
  const session = state.section;
  const host = h('div', { class: 'exam-host' });
  const time = h('span', { class: 'time', role: 'timer' });
  const alert = h('p', { class: 'time-alert', role: 'alert' });
  let view = null;
  let drawn = null;
  let left = false;
  const store = () => save(KEY, state);
  const stage = () => `${session.status}${session.index}`;

  /** Every change goes through the clock first, so nothing is accepted after the deadline. */
  function commit(change) {
    if (left) return false;
    if (advanceSection(session, Date.now(), mock)) { store(); draw(); return false; }
    change();
    store();
    return true;
  }
  const finishPart = () => { if (commit(() => endPart(session, Date.now(), mock))) draw(); };
  const skipSection = () => { if (commit(() => { session.skipped = true; session.status = 'done'; })) draw(); };

  async function quit() {
    const yes = await ask(host, { title: 'Quit this test?', text: 'Your answers will be deleted and no result will be saved. A finished Reading section stays in your history.', yes: 'Quit and delete', danger: true });
    if (!yes || left) return;
    left = true;
    remove(KEY);
    deleteClips(state.id).catch(() => {});
    location.hash = '#/';
  }

  function breakScreen() {
    const [title, text] = AFTER[partOf(session)](session);
    const start = h('button', { type: 'button', class: 'button', onclick: () => { if (commit(() => beginPart(session, Date.now()))) draw(); } }, 'Start now');
    host.replaceChildren(h('div', { class: 'page break' }, h('h1', {}, title), h('p', { class: 'lead' }, text),
      session.name !== 'speaking' && h('p', {}, 'It starts by itself in ', time, '.'), start));
    start.focus();
  }

  function partScreen() {
    view = VIEWS[session.name]({ session, state, mock, commit, finishPart, skipSection, host });
    host.replaceChildren(h('div', { class: 'exam-frame' },
      h('div', { class: 'exam-bar' },
        h('p', { class: 'exam-title' }, `${SECTION_NAMES[session.name]}, ${PART_NAMES[partOf(session)]}`),
        session.limit && h('p', { class: 'clock' }, h('span', { class: 'clock-label' }, 'Time left '), time),
        h('button', { type: 'button', class: 'text-button', onclick: quit }, 'Quit'), alert)), view.el);
    view.focus();
  }

  function draw() {
    if (left || stage() === drawn) return;
    drawn = stage();
    view?.dispose();
    view = null;
    alert.textContent = '';
    if (session.status === 'done') { left = true; clearInterval(timer); closeMicrophone(); refresh(); return; }
    if (session.status === 'break') breakScreen();
    else partScreen();
    tick();
  }

  function tick() {
    if (left) return;
    if (advanceSection(session, Date.now(), mock)) { store(); draw(); return; }
    if (session.status === 'break') { time.className = 'time'; time.textContent = clock(Math.max(0, session.breakEndsAt - Date.now())); return; }
    const ms = partLeft(session, Date.now());
    if (ms === null) return;
    time.textContent = clock(ms);
    time.className = ms <= WARNINGS_MS[1] ? 'time last' : ms <= WARNINGS_MS[0] ? 'time low' : 'time';
    const due = WARNINGS_MS.filter((w) => ms <= w && !session.warned.includes(w));
    if (due.length) {
      session.warned.push(...due);
      store();
      alert.textContent = ms <= WARNINGS_MS[1] ? 'One minute left.' : 'Five minutes left.';
      setTimeout(() => { alert.textContent = ''; }, 8000);
    }
  }

  const timer = setInterval(tick, 250);
  draw();
  return { title: SECTION_NAMES[session.name], el: host, exam: true, focus: () => view?.focus(), dispose: () => { left = true; clearInterval(timer); view?.dispose(); } };
}

