// The spelling notebook: words missed in Complete the Words, plus a starter list.
import { load, save } from './store.js';
import { STARTER_WORDS } from '../content/starter-words.js';

export const MASTERED_AT = 3;

const entryFrom = (sentence) => {
  const word = sentence.match(/\{(\w+)\}/)[1];
  return { word, sentence, streak: 0, misses: 0, starter: true };
};

/** All entries, keyed by word. Saved progress wins over the starter list. */
export function notebook() {
  const starters = Object.fromEntries(STARTER_WORDS.map(entryFrom).map((e) => [e.word, e]));
  return { ...starters, ...load('spelling', {}) };
}

function put(entry) {
  save('spelling', { ...load('spelling', {}), [entry.word.toLowerCase()]: entry });
}

/** The sentence of a paragraph that holds a gap, with the word in braces. */
function sentenceAround(parts, gap) {
  const text = parts.map((p) => (p === gap ? `{${p.word}}` : p.text ?? p.word)).join('');
  return text.match(/[^.!?]+[.!?]?/g).find((s) => s.includes('{')).trim();
}

export function recordMisses(marks, partsOf) {
  for (const { item, correct, response } of marks) {
    if (item.kind !== 'gap' || correct) continue;
    const { word } = item.gap;
    const old = notebook()[word.toLowerCase()];
    put({
      word, streak: 0, misses: (old?.misses ?? 0) + 1, typed: response || '',
      sentence: sentenceAround(partsOf(item.task), item.gap),
    });
  }
}

export function recordDrill(entry, correct) {
  put({ ...entry, streak: correct ? entry.streak + 1 : 0, misses: entry.misses + (correct ? 0 : 1) });
}

/** Words to practise: your own misses first, then the least practised. */
export function drillQueue(size = 10, random = Math.random) {
  return Object.values(notebook())
    .filter((e) => e.streak < MASTERED_AT)
    .map((e) => ({ e, rank: (e.starter ? 10 : 0) - Math.min(e.misses, 5) + e.streak * 3 + random() }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, size)
    .map(({ e }) => e);
}

/** Marks each letter of the correct word as present or missed, by longest common subsequence. */
export function compareLetters(typed, word) {
  const a = typed.toLowerCase();
  const b = word.toLowerCase();
  const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    }
  }
  const letters = [];
  let i = 0;
  for (let j = 0; j < b.length; j++) {
    while (i < a.length && a[i] !== b[j] && t[i + 1][j] >= t[i][j + 1]) i++;
    const ok = i < a.length && a[i] === b[j];
    if (ok) i++;
    letters.push({ letter: word[j], ok });
  }
  return letters;
}
