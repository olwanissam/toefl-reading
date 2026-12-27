// Marked answers with explanations, used after "Check answer" and on the results page.
import { h } from '../lib/dom.js';
import { partsOf } from '../content/index.js';
import { displayOrder } from '../lib/options.js';
import { compareLetters } from '../lib/spelling.js';

const LETTERS = 'ABCD';
const RESULT_TEXT = {
  correct: 'Correct', blank: 'No answer', spelling: 'Spelling slip', word: 'Different word', wrong: 'Incorrect',
};

export const verdict = (result) =>
  h('span', { class: `verdict ${result === 'correct' ? 'good' : 'bad'}` }, RESULT_TEXT[result]);

/** The correct word with the letters that were missed or misplaced underlined. */
export const letterDiff = (typed, word) =>
  h('span', { class: 'letters' }, compareLetters(typed, word).map(({ letter, ok }) => (ok ? letter : h('u', {}, letter))));

export function optionList(question, response) {
  const result = response === undefined || response === null ? 'blank' : response === question.correct ? 'correct' : 'wrong';
  return h('div', { class: 'feedback', tabindex: '-1' },
    h('p', {}, verdict(result)),
    h('ul', { class: 'marked' }, displayOrder(question).map((original, i) => {
      const [text, why] = question.options[original];
      const right = original === question.correct;
      const chosen = original === response;
      return h('li', { class: right ? 'right' : chosen ? 'chosen' : '' },
        h('p', { class: 'marked-option' }, h('span', { class: 'letter' }, LETTERS[i]), h('span', {}, text)),
        (right || chosen) && h('p', { class: 'tag' }, right ? (chosen ? 'Correct answer, and your answer' : 'Correct answer') : 'Your answer'),
        h('p', { class: 'why' }, why));
    })));
}

export function gapReview(task, marks, onlyMistakes = false) {
  const byGap = new Map(marks.map((m) => [m.item.gap, m]));
  const rows = marks.filter((m) => !onlyMistakes || !m.correct);
  return h('div', { class: 'feedback words', tabindex: '-1' },
    h('p', { class: 'gap-text' }, partsOf(task).map((p) => {
      if (!p.word) return p.text;
      return h('span', { class: byGap.get(p).correct ? 'filled good' : 'filled bad' }, p.word);
    })),
    h('p', {}, `${marks.filter((m) => m.correct).length} of ${marks.length} words correct`),
    h('ul', { class: 'gap-list' }, rows.map(({ item, response, result, correct }) => h('li', {},
      h('div', { class: 'gap-line' },
        h('span', { class: 'number' }, String(item.gap.gap + 1)),
        correct
          ? h('b', {}, item.gap.word)
          : [h('span', { class: 'typed' }, response ? item.gap.shown + response : `${item.gap.shown}…`),
            h('span', { 'aria-label': 'correct word' }, '→'),
            h('b', {}, response && result === 'spelling' ? letterDiff(item.gap.shown + response, item.gap.word) : item.gap.word)],
        verdict(result)),
      h('p', { class: 'why' }, item.why)))));
}
