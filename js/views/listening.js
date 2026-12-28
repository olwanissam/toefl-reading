// Listening: each recording plays once, then its questions appear one at a time. No going back.
import { h } from '../lib/dom.js';
import { audioFor, listeningTask, LISTENING_NAMES } from '../content/mock/index.js';
import { displayOrder } from '../lib/options.js';
import { listeningTaskIds } from '../lib/mock-session.js';
import { play, preload } from '../lib/audio.js';
import { icon } from './icons.js';

const LETTERS = 'ABCD';

export function listeningSection({ session, mock, commit, finishPart }) {
  const tasks = listeningTaskIds(session, mock).map(listeningTask);
  const steps = tasks.flatMap((task, i) => task.questions.map((question, n) => ({ task, question, n, next: tasks[i + 1] })));
  const root = h('section', { class: 'player' });
  let sound = null;
  session.heard ??= {};
  const step = () => steps[session.position];

  function where({ task, n }) {
    const size = task.questions.length;
    return h('div', { class: 'where' },
      h('p', {}, h('b', {}, `Question ${session.position + 1}`), ` of ${steps.length}`, size > 1 && `, ${n + 1} of ${size} on this recording`),
      h('p', { class: 'task-name' }, LISTENING_NAMES[task.task]));
  }

  async function listen(current) {
    const { task } = current;
    const status = h('p', { class: 'hint' }, 'You will hear this once.');
    const extra = h('div', {});
    root.replaceChildren(where(current), h('div', { class: 'stage' },
      icon('sound'), h('h1', { class: 'prompt', tabindex: '-1' }, task.intro ?? 'Listen, then choose the best response.'), status, extra));
    focus();
    sound = play(audioFor.task(task.id), {
      onStart: () => { extra.replaceChildren(); commit(() => { session.heard[task.id] = true; }); },
      onBlocked: (resume) => extra.replaceChildren(h('button', { type: 'button', class: 'button', onclick: resume }, 'Play the recording')),
    });
    try {
      if (await sound.done) draw();
    } catch {
      status.textContent = 'The recording could not be loaded. Check your connection.';
      extra.replaceChildren(h('button', { type: 'button', class: 'button', onclick: draw }, 'Try again'));
    }
  }

  function next() {
    if (session.responses[step().question.id] === undefined) return;
    if (session.position === steps.length - 1) finishPart();
    else if (commit(() => { session.position += 1; })) draw();
  }

  function draw() {
    const current = step();
    const { task, question } = current;
    if (current.next) preload(audioFor.task(current.next.id)).catch(() => {});
    if (!session.heard[task.id]) { listen(current); return; }
    const button = h('button', { type: 'button', class: 'button', onclick: next, disabled: session.responses[question.id] === undefined }, 'Next');
    root.replaceChildren(where(current),
      h('div', { class: 'question-pane narrow' },
        h('h1', { class: 'prompt', id: 'stem', tabindex: '-1' }, question.stem),
        h('div', { class: 'options', role: 'radiogroup', 'aria-labelledby': 'stem' },
          displayOrder(question).map((original, i) => h('label', { class: 'option' },
            h('input', {
              type: 'radio', name: question.id, value: String(original), checked: session.responses[question.id] === original,
              onchange: () => { if (commit(() => { session.responses[question.id] = original; })) button.disabled = false; },
            }),
            h('span', { class: 'letter', 'aria-hidden': 'true' }, LETTERS[i]), h('span', {}, question.options[original])))),
        h('div', { class: 'controls' }, h('p', { class: 'answered' }, 'You cannot return to a question.'), button)));
    focus();
  }

  const focus = () => root.querySelector('.prompt')?.focus({ preventScroll: true });

  function onKey(e) {
    if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey) return;
    const choice = '1234'.includes(e.key) ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    const input = e.key.length === 1 && choice >= 0 && root.querySelectorAll('.option input')[choice];
    if (input) {
      e.preventDefault();
      input.click();
      input.focus();
    } else if ((e.key === 'Enter' && !e.target.matches?.('button, summary')) || (e.key === 'ArrowRight' && !e.target.matches?.('input'))) {
      if (!root.querySelector('.options')) return;
      e.preventDefault();
      next();
    }
  }
  document.addEventListener('keydown', onKey);
  draw();
  return { el: root, focus, dispose: () => { document.removeEventListener('keydown', onKey); sound?.stop(); } };
}
