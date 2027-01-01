// The Speaking page: timed tests, and practice sorted by pattern. Tests and interviews run in the same
// exam screen as a mock. Sentence sets go one at a time: hear it, say it, see at once what was different.
import { h, link, plural } from '../lib/dom.js';
import { beep, play, preload } from '../lib/audio.js';
import { load, remove, save } from '../lib/store.js';
import { lastResult } from '../lib/mock-scoring.js';
import { addMock, mocks } from '../lib/mock-store.js';
import { scoreRepeat } from '../lib/repeat.js';
import { closeMicrophone, loadClip, NO_SOUND, openMicrophone, record, saveClip, transcribe } from '../lib/speech.js';
import { INTERVIEW_SETS, OFFICIAL, REPEAT_SETS } from '../content/speaking/patterns.js';
import { SPEAKING_TESTS } from '../content/speaking/tests.js';
import { audioFor } from '../content/mock/index.js';
import { icon } from './icons.js';
import { openMock, openMockCard, startSection } from './mock.js';
import { repeatSteps } from './report.js';
import { examinerCard, soundCheck } from './setup.js';

const KEY = 'repeat-practice';

export function speakingView() {
  const records = mocks();
  const running = Boolean(openMock());
  const saved = load(KEY, null);
  const done = (mock) => { const text = lastResult(mock, records); return text && h('span', { class: 'done' }, ` ✓ ${text}`); };
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Speaking'),
    h('p', { class: 'lead' }, 'Full timed Speaking tests, and practice for each pattern that appears in the official ETS practice tests.'),
    openMockCard(),
    saved && h('div', { class: 'card resume' }, h('p', {}, 'You have an unfinished set of sentences.'), link(`#/speaking/${saved.setId}`, 'Continue', 'button')),
    h('h2', {}, 'Timed Speaking tests'),
    h('p', {}, 'Seven sentences to repeat and four interview questions, about 8 minutes. None of this appears in the full mocks.'),
    h('div', { class: 'cards' }, SPEAKING_TESTS.map((test) => h('div', { class: 'card' }, h('h3', {}, test.title), h('p', {}, done(test) ?? 'Not taken yet.'),
      h('button', { type: 'button', class: 'button', disabled: running, onclick: () => startSection(test, 'speaking') }, `Start ${test.title.toLowerCase()}`)))),
    h('p', { class: 'note' }, 'Each full mock also has a Speaking section that you can take alone. Its last sentences are a little longer than the official ones. ', link('#/mock', 'Go to the mocks'), '.'),
    soundCheck(), examinerCard(),
    h('h2', {}, 'Listen and Repeat, by type of sentence'),
    h('p', {}, `Hear a sentence once, say it, and see at once which words were different. The numbers show how often a type appears in the ${OFFICIAL.sentences} sentences of three official ETS practice sets. Those have ${OFFICIAL.words.join(' to ')} words. `, link('#/guides/repeat', 'Read the guide')),
    h('ul', { class: 'set-list' }, REPEAT_SETS.map((set) => h('li', {}, h('a', { class: 'set', href: `#/speaking/${set.id}` },
      h('b', {}, set.title), h('span', {}, `${plural(set.speaking.repeat.sentences.length, 'sentence')}, seen in ${set.official}`, done(set)))))),
    h('h2', {}, 'Take an Interview, by type of question'),
    h('p', {}, `Four questions of one type, with 45 seconds for each. The examiner marks every answer. The numbers count the ${OFFICIAL.questions} official questions. `, link('#/guides/interview', 'Read the guide')),
    h('ul', { class: 'set-list' }, INTERVIEW_SETS.map((set) => h('li', {}, h('button', { type: 'button', class: 'set', disabled: running, onclick: () => startSection(set, 'speaking') },
      h('b', {}, set.title), h('span', {}, `4 questions, seen in ${set.official}`, done(set)))))));
  return { title: 'Speaking', el, dispose: closeMicrophone };
}

export function repeatPracticeView(id) {
  const set = REPEAT_SETS.find((s) => s.id === id);
  if (!set) return speakingView();
  const items = set.speaking.repeat.sentences;
  const old = load(KEY, null);
  const now = Date.now();
  const state = old?.setId === id ? old : { setId: id, id: `${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`, position: 0, clips: {}, startedAt: now };
  const store = () => save(KEY, state);
  const root = h('section', { class: 'player' });
  const urls = [];
  let disposed = false;
  let sound = null;
  let active = null;
  let ticker = null;

  function screen(name, title, ...content) {
    root.replaceChildren(...[
      h('div', { class: 'where' }, h('p', {}, h('b', {}, `Sentence ${state.position + 1}`), ` of ${items.length}`), h('p', { class: 'task-name' }, 'Listen and Repeat')),
      h('div', { class: `stage ${name}` }, icon(name), h('h1', { class: 'prompt', tabindex: '-1', 'aria-live': 'polite' }, title), ...content)].filter(Boolean));
    root.querySelector('.prompt').focus({ preventScroll: true });
  }
  const button = (text, onclick, quiet) => h('button', { type: 'button', class: quiet ? 'button quiet' : 'button', onclick }, text);
  const key = () => `repeat${state.position + 1}`;

  function ready() {
    preload(audioFor.repeat(set, state.position)).catch(() => {});
    screen('sound', state.position ? 'Ready for the next sentence?' : 'Listen, then repeat',
      state.position === 0 && h('p', { class: 'scene' }, set.rule),
      state.position === 0 && h('p', { class: 'note' }, 'Your first try counts for the result. After it, you can try again as often as you like.'),
      button('Play the sentence', attempt));
  }

  async function attempt() {
    const [text, seconds] = items[state.position];
    try {
      await openMicrophone();
      screen('sound', 'Listen');
      sound = play(audioFor.repeat(set, state.position));
      if (!await sound.done || disposed) return;
      await beep();
      if (disposed) return;
      active = await record(seconds);
      const started = Date.now();
      const bar = h('span', {});
      screen('mic', 'Repeat the sentence now', h('div', { class: 'bar wide', 'aria-hidden': 'true' }, bar), button('I have finished', () => active?.stop(), true));
      ticker = setInterval(() => { bar.style.width = `${Math.min(100, (Date.now() - started) / seconds / 10)}%`; }, 200);
      const blob = await active.result;
      clearInterval(ticker);
      active = null;
      if (disposed) return;
      const progress = h('p', { class: 'note' }, 'This happens on your computer. The first time takes longer.');
      screen('sound', 'Turning your answer into text', progress);
      const heard = await transcribe(blob, (share) => { progress.textContent = `Downloading the speech recognizer: ${Math.min(100, Math.round(share * 100))}%`; });
      if (disposed) return;
      if (heard.lost) { closeMicrophone(); throw new Error(NO_SOUND); }
      if (!state.clips[key()]) {
        await saveClip(`${state.id}/${key()}`, blob);
        state.clips[key()] = heard;
        store();
      }
      if (!disposed) result(text, heard, blob);
    } catch (error) {
      clearInterval(ticker);
      if (!disposed) trouble(error);
    }
  }

  function result(text, heard, blob) {
    const { score, steps } = scoreRepeat(text, heard.transcript);
    const first = scoreRepeat(text, state.clips[key()].transcript).score;
    const last = state.position === items.length - 1;
    const own = blob && URL.createObjectURL(blob);
    if (own) urls.push(own);
    screen('done', heard.transcript ? (score === 5 ? 'Exactly right' : score === 4 ? 'Almost there' : 'Some words were different') : 'No speech was heard',
      h('div', { class: 'feedback', role: 'status' },
        h('p', {}, h('b', { class: 'mark' }, `${score} / 5`), ' ', text),
        score < 5 && heard.transcript && h('p', {}, 'You: ', repeatSteps(steps)),
        first !== score && h('p', { class: 'note' }, `Your first try: ${first} of 5.`),
        score < 5 && heard.transcript && h('p', { class: 'note' }, 'Missing or changed words are struck through, and added words are underlined. If you did say a word, the software may have misheard it.')),
      h('p', { class: 'player-line' }, h('span', {}, 'The speaker'), h('audio', { controls: true, preload: 'none', src: audioFor.repeat(set, state.position) })),
      own && h('p', { class: 'player-line' }, h('span', {}, 'You'), h('audio', { controls: true, src: own })),
      h('div', { class: 'row' }, button('Try again', attempt, true), button(last ? 'See the result' : 'Next sentence', next)));
  }

  function next() {
    if (state.position === items.length - 1) {
      const { clips, startedAt } = state;
      addMock({ id: state.id, mockId: id, title: `Repeat: ${set.title}`, sections: ['speaking'], practice: true, startedAt, finishedAt: Date.now(), done: { speaking: { clips, skipped: false } }, reviews: {} });
      remove(KEY);
      location.replace(`#/mock/${state.id}`);
      return;
    }
    state.position += 1;
    store();
    ready();
  }

  function trouble(error) {
    const text = error.name === 'NotAllowedError' ? 'The microphone is blocked for this site. Allow it in the address bar, then try again.'
      : error.name === 'NotFoundError' ? 'No microphone was found. Connect one, then try again.' : error.message;
    screen('mic', 'That did not work', h('p', {}, text), h('div', { class: 'row' }, button('Try again', attempt), link('#/speaking', 'Back to Speaking', 'button quiet')));
  }

  // After a reload, an answered sentence shows its result again.
  if (state.clips[key()]) loadClip(`${state.id}/${key()}`).catch(() => null).then((blob) => { if (!disposed) result(items[state.position][0], state.clips[key()], blob); });
  else ready();
  const el = h('div', { class: 'exam-host' },
    h('div', { class: 'exam-frame' }, h('div', { class: 'exam-bar practice' }, h('p', { class: 'exam-title' }, set.title), h('p', { class: 'badge' }, 'Practice'), link('#/speaking', 'Leave (saved)', 'text-button'))),
    root);
  return {
    title: set.title, el, exam: true, focus: () => root.querySelector('.prompt')?.focus({ preventScroll: true }),
    dispose: () => { disposed = true; clearInterval(ticker); sound?.stop(); active?.stop(); closeMicrophone(); urls.forEach((u) => URL.revokeObjectURL(u)); },
  };
}
