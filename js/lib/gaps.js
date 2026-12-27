// Complete the Words: builds the gaps the way the ETS sample tasks do, and marks them.
// ETS: "Following an intact first sentence, the second half of every second word is
// deleted ... Each text contains 10 words with missing letters."

export const GAPS_PER_TEXT = 10;

const FIRST_SENTENCE = /^.*?[.!?]["”]?(?=\s)/s;
const WORDS = /[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;

/** Returns [{text}|{gap, word, shown, missing}] covering the whole paragraph in order. */
export function buildGaps(paragraph, limit = GAPS_PER_TEXT) {
  const first = paragraph.match(FIRST_SENTENCE)?.[0] ?? '';
  const parts = [];
  let cursor = 0;
  let position = 0;
  let gap = 0;
  let due = false;

  for (const match of paragraph.matchAll(WORDS)) {
    if (gap === limit) break;
    if (match.index < first.length) continue;
    const word = match[0];
    position += 1;
    if (position % 2 === 0) due = true;
    // One-letter, hyphenated and contracted words cannot be halved: use the next word instead.
    if (!due || word.length < 2 || !/^[A-Za-z]+$/.test(word)) continue;
    due = false;
    position = 0;
    const cut = Math.floor(word.length / 2);
    parts.push({ text: paragraph.slice(cursor, match.index) });
    parts.push({ gap, word, shown: word.slice(0, cut), missing: word.slice(cut) });
    cursor = match.index + word.length;
    gap += 1;
  }
  parts.push({ text: paragraph.slice(cursor) });
  return parts;
}

export const normalise = (typed) => (typed ?? '').trim().toLowerCase();

/** Every missing letter has to be right; there is no partial credit. */
export const isGapCorrect = (gap, typed) => normalise(typed) === gap.missing.toLowerCase();

/** Edit distance in which swapping two neighbouring letters counts as one slip. */
export function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** 'correct' | 'blank' | 'spelling' (right word, wrong letters) | 'word' (a different word) */
export function classifyGap(gap, typed) {
  const value = normalise(typed);
  if (!value) return 'blank';
  if (isGapCorrect(gap, value)) return 'correct';
  const distance = editDistance(value, gap.missing.toLowerCase());
  const allowance = gap.missing.length >= 5 ? 2 : gap.missing.length >= 3 ? 1 : 0;
  return distance <= allowance ? 'spelling' : 'word';
}
