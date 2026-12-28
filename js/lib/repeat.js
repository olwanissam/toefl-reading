// Marks Listen and Repeat by comparing the transcript with the sentence, word by word, along the
// lines of the ETS scoring guide: 5 exact, 4 small changes that keep the meaning, 3 a full sentence
// with some content missing or changed, 2 a large part missing, 1 a few words, 0 nothing.
const FUNCTION_WORDS = new Set(('a an the this that these those of to in on at by for from with near into up as and or but if so than then '
  + 'is are was were be been being am do does did have has had will would can could should may might must shall '
  + 'i you he she it we they me him her us them my your his its our their please who which what there here').split(' '));
const SPELLINGS = { colour: 'color', ok: 'okay', theatre: 'theater', centre: 'center', programme: 'program' };
const NUMBERS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 15: 'fifteen', '3rd': 'third' };
const CONTRACTIONS = [[/\bo'clock\b/g, 'oclock'], [/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'],
  [/n't\b/g, ' not'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/'d\b/g, ' would'], [/\b(it|that|here|there)'s\b/g, '$1 is'], [/'m\b/g, ' am']];

export function wordsOf(text) {
  let t = text.toLowerCase().replace(/[’‘]/g, "'").replace(/\b9:00\b/g, "9 o'clock").replace(/\bweb site\b/g, 'website');
  for (const [from, to] of CONTRACTIONS) t = t.replace(from, to);
  return t.replace(/'/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
    .filter((w) => !/^(u+m+|u+h+|e+r+m*|h+m+)$/.test(w))
    .map((w) => NUMBERS[w] ?? SPELLINGS[w] ?? w);
}

/** Aligns the two word lists. Returns [{ word, said }]; word is null for something added. */
export function align(target, said) {
  const cost = Array.from({ length: target.length + 1 }, (_, i) => Array.from({ length: said.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= target.length; i++) {
    for (let j = 1; j <= said.length; j++) {
      cost[i][j] = Math.min(cost[i - 1][j] + 1, cost[i][j - 1] + 1, cost[i - 1][j - 1] + (target[i - 1] === said[j - 1] ? 0 : 1));
    }
  }
  const steps = [];
  let i = target.length;
  let j = said.length;
  while (i || j) {
    if (i && j && cost[i][j] === cost[i - 1][j - 1] + (target[i - 1] === said[j - 1] ? 0 : 1)) steps.push({ word: target[--i], said: said[--j] });
    else if (i && cost[i][j] === cost[i - 1][j] + 1) steps.push({ word: target[--i], said: null });
    else steps.push({ word: null, said: said[--j] });
  }
  return steps.reverse();
}

const stem = (w) => w.replace(/(ies|es|s|ed|ing)$/, '');

export function scoreRepeat(sentence, transcript) {
  const target = wordsOf(sentence);
  const said = wordsOf(transcript);
  const steps = align(target, said);
  if (!said.length) return { score: 0, steps };
  const kept = steps.filter((s) => s.word && s.word === s.said).length;
  // An ending that changed (book, books) counts as a small slip, like a function word.
  const small = (s) => (s.word === null ? FUNCTION_WORDS.has(s.said) || target.includes(s.said)
    : FUNCTION_WORDS.has(s.word) || (s.said !== null && stem(s.said) === stem(s.word)));
  const wrong = steps.filter((s) => s.word !== s.said);
  const slips = wrong.filter(small).length;
  const lost = wrong.length - slips;
  const content = target.filter((w) => !FUNCTION_WORDS.has(w));
  const contentKept = steps.filter((s) => s.word && !FUNCTION_WORDS.has(s.word) && (s.word === s.said || small(s))).length;
  const share = contentKept / content.length;
  let score;
  if (!wrong.length) score = 5;
  else if (lost === 0 && slips <= 2) score = 4;
  else if (lost === 1 && slips <= 1 && share >= 0.7) score = 4;
  else if (share >= 0.6 && kept / target.length >= 0.55) score = 3;
  else if (kept >= 3 && share >= 0.2) score = 2;
  else score = kept ? 1 : 0;
  return { score, steps };
}
