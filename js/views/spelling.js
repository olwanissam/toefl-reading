// The spelling notebook: type the whole word from its sentence and first half.
import { h, link, plural } from '../lib/dom.js';
import { MASTERED_AT, drillQueue, notebook, recordDrill } from '../lib/spelling.js';
import { letterDiff } from './feedback.js';

const firstHalf = (word) => word.slice(0, Math.floor(word.length / 2));

export function spellingView() {
  const el = h('div', { class: 'page' });

  function summary() {
    const entries = Object.values(notebook());
    const own = entries.filter((e) => e.misses > 0 && e.streak < MASTERED_AT);
    const mastered = entries.filter((e) => e.streak >= MASTERED_AT);
    el.replaceChildren(
      h('h1', {}, 'Spelling notebook'),
      h('p', { class: 'lead' }, 'Every word you miss in Complete the Words is collected here, together with a starter list of academic words that are often misspelled.'),
      h('p', {}, `Type the whole word each time. A word is learned when you spell it correctly ${MASTERED_AT} times in a row.`),
      entries.length > mastered.length
        ? h('button', { type: 'button', class: 'button', onclick: () => drill(drillQueue()) }, 'Practice 10 words')
        : h('p', {}, 'You have learned every word in the notebook.'),
      h('h2', {}, 'Words you missed'),
      own.length
        ? h('ul', { class: 'word-list' }, own.sort((a, b) => b.misses - a.misses).map((e) => h('li', {},
          h('b', {}, e.typed ? letterDiff(firstHalf(e.word) + e.typed, e.word) : e.word),
          h('span', {}, `missed ${e.misses === 1 ? 'once' : `${e.misses} times`}, ${e.streak} of ${MASTERED_AT} correct`))))
        : h('p', {}, 'None at the moment.'),
      h('p', {}, `${plural(mastered.length, 'word')} learned, ${entries.length - mastered.length} to go. `, link('#/guides/words', 'Read the spelling patterns'), '.'));
  }

  function drill(queue) {
    const total = queue.length;
    const missed = new Set();
    let right = 0;

    function show() {
      const entry = queue[0];
      if (!entry) { done(); return; }
      const [before, after] = entry.sentence.split(/\{\w+\}/);
      const shown = firstHalf(entry.word);
      const input = h('input', {
        type: 'text', class: 'word-input', id: 'word', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false',
      });
      const feedback = h('div', { 'aria-live': 'polite' });
      const button = h('button', { class: 'button' }, 'Check');
      let checked = false;
      const form = h('form', {
        onsubmit: (e) => {
          e.preventDefault();
          if (checked) { show(); return; }
          const typed = input.value.trim().toLowerCase();
          if (!typed) return;
          checked = true;
          const ok = typed === entry.word.toLowerCase();
          queue.shift();
          recordDrill(notebook()[entry.word.toLowerCase()] ?? entry, ok);
          if (ok && !missed.has(entry.word)) right += 1;
          if (!ok) { missed.add(entry.word); queue.push(entry); }
          input.readOnly = true;
          button.textContent = queue.length ? 'Next word' : 'Finish';
          feedback.replaceChildren(ok
            ? h('p', { class: 'verdict good' }, 'Correct')
            : h('div', {}, h('p', { class: 'verdict bad' }, 'Not quite'),
              h('p', { class: 'big-word' }, letterDiff(typed, entry.word)),
              h('p', {}, 'The underlined letters were missing or out of place. The word will come back at the end.')));
          button.focus();
        },
      },
      h('label', { for: 'word' }, `Type the whole word. It has ${entry.word.length} letters.`), input, button);
      el.replaceChildren(
        h('p', { class: 'task-name' }, `${queue.length} of ${total} left`),
        h('h1', { class: 'sentence' }, before, h('span', { class: 'blank' }, shown + '_'.repeat(entry.word.length - shown.length)), after),
        form, feedback,
        h('p', {}, h('button', { type: 'button', class: 'text-button', onclick: summary }, 'Stop')));
      input.focus();
    }

    function done() {
      el.replaceChildren(
        h('h1', {}, 'Round finished'),
        h('p', { class: 'lead' }, `${right} of ${total} correct at the first attempt.`),
        missed.size > 0 && h('p', {}, 'To review: ', h('b', {}, [...missed].join(', ')), '.') || '',
        h('p', { class: 'row' },
          h('button', { type: 'button', class: 'button', onclick: () => { const q = drillQueue(); if (q.length) drill(q); else summary(); } }, 'Another 10 words'),
          h('button', { type: 'button', class: 'button quiet', onclick: summary }, 'Back to the notebook')));
    }
    show();
  }

  summary();
  return { title: 'Spelling notebook', el };
}
