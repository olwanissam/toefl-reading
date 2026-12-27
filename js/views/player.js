// The question screen, shared by the timed test and untimed practice.
// One screen is either a whole Complete the Words paragraph or a single question.
import { h } from '../lib/dom.js';
import { itemsOf, partsOf, tasksOf, TASK_NAMES } from '../content/index.js';
import { displayOrder } from '../lib/options.js';
import { markItem } from '../lib/scoring.js';
import { gapReview, optionList } from './feedback.js';
import { passageBody } from './document.js';

const LETTERS = 'ABCD';
const finePointer = () => matchMedia('(pointer: fine)').matches;

export function screensOf(taskIds) {
  let number = 1;
  return tasksOf(taskIds).flatMap((task) => {
    const items = itemsOf(task);
    const groups = task.task === 'words' ? [items] : items.map((i) => [i]);
    return groups.map((group) => {
      const screen = { task, items: group, from: number, to: number + group.length - 1 };
      number += group.length;
      return screen;
    });
  });
}

const hasInput = (value) => value !== undefined && value !== null && value !== '';
/** A half-filled word still counts as unanswered. */
const isDone = (item, value) =>
  hasInput(value) && (item.kind !== 'gap' || value.length === item.gap.missing.length);

/**
 * options: { taskIds, state, onChange, onFinish, finishLabel, top, instant }
 * state holds responses, position and (in practice) checked. onChange saves it; when it returns
 * false the section has just been locked and the change must not be stored.
 */
export function createPlayer({ taskIds, state, onChange, onFinish, finishLabel, top, instant }) {
  const screens = screensOf(taskIds);
  const total = screens.at(-1).to;
  const root = h('section', { class: 'player' });
  const scrolls = new Map(); // keeps your place in a passage while you move between its questions
  let refreshStatus = () => {};

  const screen = () => screens[state.position];
  const isChecked = (s) => Boolean(instant && state.checked[s.items[0].id]);

  function answer(id, value) {
    if (onChange(() => { state.responses[id] = value; }) !== false) refreshStatus();
  }

  function go(to) {
    if (to < 0 || to >= screens.length || to === state.position) return;
    if (onChange(() => { state.position = to; }) !== false) draw(true);
  }

  function next() {
    if (state.position === screens.length - 1) onFinish();
    else go(state.position + 1);
  }

  function check() {
    onChange(() => { state.checked[screen().items[0].id] = true; });
    draw(false);
    root.querySelector('.feedback')?.focus({ preventScroll: true });
  }

  function gapInput(item) {
    const { gap } = item;
    const size = gap.missing.length;
    return h('input', {
      class: 'gap', type: 'text', maxlength: size, style: `--n:${size}`, 'data-gap': item.id,
      value: state.responses[item.id] ?? '',
      'aria-label': `Word ${gap.gap + 1}, begins with ${gap.shown.split('').join(' ')}, ${size} missing letter${size === 1 ? '' : 's'}`,
      autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false',
      oninput: (e) => {
        const clean = e.target.value.replace(/[^A-Za-z]/g, '');
        if (clean !== e.target.value) e.target.value = clean;
        answer(item.id, clean);
        if (clean.length === size && e.inputType !== 'deleteContentBackward') stepGap(e.target, 1);
      },
      onkeydown: (e) => {
        if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          e.stopPropagation();
          stepGap(e.target, 1);
        } else if (e.key === 'Backspace' && e.target.value === '') {
          e.preventDefault();
          stepGap(e.target, -1);
        }
      },
    });
  }

  function stepGap(input, delta) {
    const gaps = [...root.querySelectorAll('input.gap')];
    const target = gaps[gaps.indexOf(input) + delta];
    if (!target) return;
    target.focus();
    target.setSelectionRange(target.value.length, target.value.length);
  }

  function wordsScreen(s) {
    if (isChecked(s)) return gapReview(s.task, s.items.map((i) => markItem(i, state.responses[i.id])));
    const byGap = new Map(s.items.map((i) => [i.gap, i]));
    return h('div', { class: 'words' },
      h('h1', { class: 'prompt', tabindex: '-1' }, 'Fill in the missing letters in the paragraph.'),
      h('p', { class: 'gap-text' }, partsOf(s.task).map((p) => (p.word
        ? h('span', { class: 'gap-word' }, p.shown, gapInput(byGap.get(p)))
        : p.text))),
      h('p', { class: 'hint' }, 'Each line stands for one letter. Tab or Enter moves to the next word.'));
  }

  function choiceScreen(s) {
    const [{ id, question }] = s.items;
    const checked = isChecked(s);
    const body = checked
      ? optionList(question, state.responses[id])
      : h('div', { class: 'options', role: 'radiogroup', 'aria-labelledby': 'stem' },
        displayOrder(question).map((original, i) => h('label', { class: 'option' },
          h('input', {
            type: 'radio', name: id, value: String(original), checked: state.responses[id] === original,
            onchange: () => { answer(id, original); if (instant) draw(false, original); },
          }),
          h('span', { class: 'letter', 'aria-hidden': 'true' }, LETTERS[i]),
          h('span', {}, question.options[original][0]))));
    const passage = h('div', {
      class: 'text-pane', tabindex: '0', role: 'region', 'aria-label': 'Text',
      onscroll: (e) => scrolls.set(s.task.id, e.target.scrollTop),
    }, passageBody(s.task, question));
    return h('div', { class: 'split' }, passage,
      h('div', { class: 'question-pane' },
        h('h1', { class: 'prompt', id: 'stem', tabindex: '-1' }, question.stem),
        question.sentence && h('blockquote', {}, question.sentence),
        body));
  }

  function navigator() {
    return h('details', { class: 'navigator' },
      h('summary', {}, 'All questions'),
      h('ol', {}, screens.map((s, i) => h('li', {},
        h('button', { type: 'button', 'data-screen': i, 'aria-current': i === state.position ? 'step' : null, onclick: () => go(i) },
          s.from === s.to ? String(s.from) : `${s.from}–${s.to}`)))));
  }

  function draw(moved, refocus) {
    const s = screen();
    const last = state.position === screens.length - 1;
    const open = root.querySelector('.navigator')?.open;
    const status = h('p', { class: 'answered' });
    const nav = navigator();
    nav.open = Boolean(open);
    const checkButton = instant && !isChecked(s)
      && h('button', { type: 'button', class: 'button', onclick: check }, 'Check answer');

    refreshStatus = () => {
      const done = screens.flatMap((x) => x.items).filter((i) => isDone(i, state.responses[i.id])).length;
      status.textContent = `${done} of ${total} answered`;
      if (checkButton) checkButton.disabled = !s.items.some((i) => hasInput(state.responses[i.id]));
      for (const button of nav.querySelectorAll('button')) {
        const target = screens[button.dataset.screen];
        const full = target.items.every((i) => isDone(i, state.responses[i.id]));
        button.classList.toggle('full', full);
        const range = target.from === target.to ? `Question ${target.from}` : `Questions ${target.from} to ${target.to}`;
        button.setAttribute('aria-label', `${range}, ${full ? 'answered' : 'not finished'}`);
      }
    };

    root.replaceChildren(
      ...(top ? [top] : []),
      h('div', { class: 'where' },
        h('p', {}, h('b', {}, s.from === s.to ? `Question ${s.from}` : `Questions ${s.from} to ${s.to}`), ` of ${total}`),
        h('p', { class: 'task-name' }, TASK_NAMES[s.task.task])),
      s.task.task === 'words' ? wordsScreen(s) : choiceScreen(s),
      h('div', { class: 'controls' },
        h('button', { type: 'button', class: 'button quiet', disabled: state.position === 0, onclick: () => go(state.position - 1) }, 'Back'),
        status,
        checkButton,
        h('button', { type: 'button', class: checkButton ? 'button quiet' : 'button', onclick: next }, last ? finishLabel : 'Next')),
      nav);
    refreshStatus();

    const pane = root.querySelector('.text-pane');
    if (pane) {
      pane.scrollTop = scrolls.get(s.task.id) ?? 0;
      if (moved) reveal(pane);
    }
    if (refocus !== undefined) root.querySelector(`input[value="${refocus}"]`)?.focus();
    else if (moved) focus();
  }

  /** Bring the word or the locations that the question is about into view. */
  function reveal(pane) {
    const target = pane.querySelector('mark, .marker');
    if (!target) return;
    const box = pane.getBoundingClientRect();
    const at = target.getBoundingClientRect();
    if (at.top < box.top || at.bottom > box.bottom - 40) pane.scrollTop += at.top - box.top - 60;
  }

  function focus() {
    const gap = finePointer() && [...root.querySelectorAll('input.gap')].find((i) => !i.value);
    (gap || root.querySelector('.prompt'))?.focus({ preventScroll: finePointer() });
    if (!finePointer()) window.scrollTo(0, 0);
  }

  function onKey(e) {
    if (document.querySelector('dialog[open]') || e.altKey) return;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (e.shiftKey) go(state.position - 1);
      else next();
      return;
    }
    const typing = e.target.matches?.('input[type=text], summary') || e.ctrlKey || e.metaKey;
    if (typing) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      if (e.key === 'ArrowLeft') go(state.position - 1);
      else if (state.position < screens.length - 1) next();
      return;
    }
    const choice = '1234'.includes(e.key) ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    const input = e.key.length === 1 && choice >= 0 && root.querySelectorAll('.option input')[choice];
    if (input) {
      e.preventDefault();
      input.click();
      input.focus();
    } else if (e.key === 'Enter' && e.target.matches?.('.option input')) {
      e.preventDefault();
      if (instant && !isChecked(screen())) check();
      else next();
    }
  }

  draw(false);
  document.addEventListener('keydown', onKey);
  return {
    el: root,
    focus,
    unanswered: () => screens.flatMap((x) => x.items).filter((i) => !isDone(i, state.responses[i.id])).length,
    dispose: () => document.removeEventListener('keydown', onKey),
  };
}
