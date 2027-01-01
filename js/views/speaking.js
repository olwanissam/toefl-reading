// Speaking: seven sentences to repeat, then four interview questions. Everything runs by itself,
// as in the test: the voice, a tone, then the time to answer. Nothing can be heard or recorded twice.
import { h } from '../lib/dom.js';
import { audioFor } from '../content/mock/index.js';
import { beep, play, preload } from '../lib/audio.js';
import { INTERVIEW_SECONDS, partOf } from '../lib/mock-session.js';
import { closeMicrophone, NO_SOUND, openMicrophone, readable, record, saveClip } from '../lib/speech.js';
import { icon } from './icons.js';

export function speakingSection({ session, state, mock, commit, finishPart, skipSection }) {
  const part = partOf(session);
  const { repeat, interview } = mock.speaking;
  const items = part === 'repeat'
    ? repeat.sentences.map(([, seconds], i) => ({ key: `repeat${i + 1}`, url: audioFor.repeat(mock, i), seconds }))
    : interview.questions.map((_, i) => ({ key: `interview${i + 1}`, url: audioFor.interview(mock, i), seconds: INTERVIEW_SECONDS }));
  const intro = part === 'repeat' ? { text: repeat.intro, url: audioFor.repeatIntro(mock) } : { text: interview.intro, url: audioFor.interviewIntro(mock) };
  const root = h('section', { class: 'player' });
  let disposed = false;
  let sound = null;
  let active = null;
  let ticker = null;
  session.clips ??= {};
  session.begun ??= {};

  function screen({ name, title, text, extra }) {
    root.replaceChildren(
      h('div', { class: 'where' },
        h('p', {}, h('b', {}, part === 'repeat' ? `Sentence ${session.position + 1}` : `Question ${session.position + 1}`), ` of ${items.length}`),
        h('p', { class: 'task-name' }, part === 'repeat' ? 'Listen and Repeat' : 'Take an Interview')),
      h('div', { class: `stage ${name}` }, icon(name), h('h1', { class: 'prompt', tabindex: '-1', 'aria-live': 'polite' }, title), text && h('p', { class: 'scene' }, text), extra));
  }

  /** Plays a recording. If it cannot be loaded, offers to try again. */
  async function say(url, view) {
    const extra = h('div', {});
    screen({ name: 'sound', ...view, extra });
    for (;;) {
      sound = play(url, { onStart: () => extra.replaceChildren(), onBlocked: (resume) => extra.replaceChildren(h('button', { type: 'button', class: 'button', onclick: resume }, 'Continue')) });
      try {
        return await sound.done;
      } catch {
        await new Promise((resolve) => {
          extra.replaceChildren(h('p', {}, 'The recording could not be loaded. Check your connection.'), h('button', { type: 'button', class: 'button', onclick: resolve }, 'Try again'));
        });
      }
    }
  }

  async function answer(item) {
    const bar = h('span', {});
    const left = h('p', { class: 'countdown', role: 'timer' });
    await beep();
    if (disposed) return;
    active = await record(item.seconds);
    const started = Date.now();
    commit(() => { session.begun[item.key] = true; });
    screen({
      name: 'mic', title: part === 'repeat' ? 'Repeat the sentence now' : 'Answer the question now',
      extra: [h('div', { class: 'bar wide', 'aria-hidden': 'true' }, bar), left,
        part === 'interview' && h('button', { type: 'button', class: 'button quiet', onclick: () => active?.stop() }, 'I have finished my answer')],
    });
    const tick = () => {
      const gone = (Date.now() - started) / 1000;
      bar.style.width = `${Math.min(100, (gone / item.seconds) * 100)}%`;
      left.textContent = `${Math.max(0, Math.ceil(item.seconds - gone))} seconds left`;
    };
    tick();
    ticker = setInterval(tick, 200);
    const blob = await active.result;
    clearInterval(ticker);
    active = null;
    if (disposed) return;
    // An empty recording is a fault of the equipment, so the question may be answered once more.
    if (!session.retried?.[item.key] && !await readable(blob)) {
      if (disposed) return;
      closeMicrophone();
      commit(() => { session.retried = { ...session.retried, [item.key]: true }; delete session.begun[item.key]; });
      throw new Error(NO_SOUND);
    }
    if (disposed) return;
    await saveClip(`${state.id}/${item.key}`, blob);
    commit(() => { session.clips[item.key] = { seconds: Math.round((Date.now() - started) / 1000) }; });
  }

  async function run() {
    try {
      await openMicrophone();
      if (!session.introduced?.[part]) {
        const scene = { title: part === 'repeat' ? 'Listen and repeat' : 'Take an interview', text: intro.text };
        if (!await say(intro.url, scene)) return;
        commit(() => { session.introduced = { ...session.introduced, [part]: true }; });
      }
      while (!disposed && session.position < items.length) {
        const item = items[session.position];
        const later = items[session.position + 1];
        if (later) preload(later.url).catch(() => {});
        // After a reload in the middle of an answer, that answer is over.
        if (!session.begun[item.key]) {
          if (!await say(item.url, { title: part === 'repeat' ? 'Listen' : 'Listen to the question' })) return;
          await answer(item);
        }
        if (disposed) return;
        if (session.position === items.length - 1) { finishPart(); return; }
        commit(() => { session.position += 1; });
      }
    } catch (error) {
      if (!disposed) trouble(error);
    }
  }

  function trouble(error) {
    const text = error.name === 'NotAllowedError' ? 'The microphone is blocked for this site. Allow it in the address bar, then try again.'
      : error.name === 'NotFoundError' ? 'No microphone was found. Connect one, then try again.'
        : error.message;
    root.replaceChildren(h('div', { class: 'stage' }, icon('mic'), h('h1', { class: 'prompt', tabindex: '-1' }, 'Recording did not work'), h('p', {}, text),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'button', onclick: run }, 'Try again'),
        h('button', { type: 'button', class: 'button quiet', onclick: skipSection }, 'Skip Speaking'))));
  }

  run();
  return {
    el: root, focus: () => root.querySelector('.prompt')?.focus({ preventScroll: true }),
    dispose: () => { disposed = true; clearInterval(ticker); sound?.stop(); active?.stop(); },
  };
}
