// The board for one Build a Sentence item: empty places, placed words, and the words to use.
import { h } from '../lib/dom.js';
import { displayOrder } from '../lib/options.js';

/** The chips of an item in their screen order. A spare word has the last index. */
export function chipOrder(mock, i) {
  const item = mock.writing.sentences[i];
  const order = displayOrder({ id: `${mock.id}s${i + 1}`, options: wordsOf(item) });
  // A short sentence can come out of the shuffle already solved.
  const solved = order.filter((c) => c < item.chips.length).every((c, k) => c === k);
  return solved ? order.reverse() : order;
}
export const wordsOf = (item) => (item.extra ? [...item.chips, item.extra] : item.chips);

/** `put(slot, value, focus)` stores a word in a place, or null to take it back. */
export function sentenceBoard({ mock, index, answer, put, locked = false }) {
  const item = mock.writing.sentences[index];
  const words = wordsOf(item);
  const full = answer.every((v) => v !== null);
  return [
    h('h1', { class: 'prompt', tabindex: '-1' }, 'Make an appropriate sentence.', item.extra && ' One word or phrase is not needed.'),
    h('p', { class: 'said' }, item.context),
    h('p', { class: 'slots' }, item.before && h('span', {}, item.before), answer.map((v, slot) => (v === null
      ? h('span', { class: 'slot', role: 'img', 'aria-label': `empty place ${slot + 1}` })
      : h('button', { type: 'button', class: 'chip placed', 'data-chip': v, disabled: locked, 'aria-label': `${words[v]}, remove`, onclick: () => put(slot, null, `.bank [data-chip="${v}"]`) }, words[v]))),
    h('span', {}, item.after)),
    !locked && h('div', { class: 'bank', role: 'group', 'aria-label': 'Words to use' }, chipOrder(mock, index).map((v) => h('button', {
      type: 'button', class: 'chip', 'data-chip': v, disabled: answer.includes(v) || full,
      onclick: () => put(answer.indexOf(null), v, '.bank .chip:not(:disabled), .controls .button:not(.quiet)'),
    }, words[v]))),
    !locked && h('p', { class: 'hint' }, 'Select a word to put it in the next empty place. Select a placed word to take it back.'),
  ].filter(Boolean);
}
