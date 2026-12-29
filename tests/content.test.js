// Checks that every text has the right length and every question is complete.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMS, PRACTICE, SKILL_NAMES, everyTask, itemsOf, partsOf } from '../js/content/index.js';
import { STARTER_WORDS } from '../js/content/starter-words.js';
import { displayOrder } from '../js/lib/options.js';

const count = (text) => text.replace(/\[[A-D]\]/g, '').split(/\s+/).filter(Boolean).length;
const between = (n, low, high, label) => assert.ok(n >= low && n <= high, `${label}: ${n} words`);
const docText = (d) => [d.heading, ...(d.body ?? []), ...(d.rows ?? []).flat(), ...(d.messages ?? []).map((m) => m[2])].filter(Boolean).join(' ');

test('ids are unique', () => {
  const ids = everyTask().flatMap((t) => [t.id, ...itemsOf(t).map((i) => i.id)]);
  assert.equal(new Set(ids).size, ids.length);
});

test('texts have the length ETS describes (extended passages: 600 to 800)', () => {
  for (const t of everyTask()) {
    if (t.task === 'words') between(count(t.text), 70, 100, t.id);
    if (t.task === 'daily') between(count(docText(t.doc)), 15, 150, t.id);
    if (t.short) between(count(t.paragraphs.join(' ')), 55, 130, t.id);
    else if (t.task === 'academic') between(count(t.paragraphs.join(' ')), 165, 230, t.id);
    if (t.task === 'long') between(count(t.paragraphs.join(' ')), 600, 800, t.id);
  }
});

test('each Complete the Words text has 10 gaps with a note that belongs to the text', () => {
  for (const t of everyTask().filter((x) => x.task === 'words')) {
    assert.equal(partsOf(t).filter((p) => p.word).length, 10, t.id);
    assert.equal(t.notes.length, 10, t.id);
    assert.equal(partsOf(t).map((p) => p.text ?? p.word).join(''), t.text);
  }
});

test('each question has four different options, one answer and four explanations', () => {
  for (const t of everyTask().filter((x) => x.questions)) {
    for (const q of t.questions) {
      assert.ok(SKILL_NAMES[q.skill], q.id);
      assert.equal(q.options.length, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o[0].toLowerCase())).size, 4, q.id);
      assert.ok(q.options.every((o) => o[0] && o[1]?.length > 15), q.id);
      assert.ok(q.correct >= 0 && q.correct < 4, q.id);
    }
  }
});

test('vocabulary questions quote a word that is in the paragraph they name', () => {
  for (const t of everyTask().filter((x) => x.paragraphs)) {
    for (const q of t.questions.filter((x) => x.skill === 'vocabulary')) {
      const [, word, n] = q.stem.match(/“(.+?)” in paragraph (\d)/);
      assert.ok(t.paragraphs[n - 1].includes(word), `${q.id}: ${word}`);
    }
  }
});

test('explanations quote the text exactly', () => {
  const flat = (s) => s.replace(/ ?\[[A-D]\]/g, '').toLowerCase();
  for (const t of everyTask().filter((x) => x.questions)) {
    const text = flat(t.paragraphs?.join(' ') ?? docText(t.doc));
    for (const q of t.questions.filter((x) => x.skill !== 'vocabulary' && x.skill !== 'insert')) {
      for (const [, why] of q.options) {
        for (const [, quote] of why.matchAll(/“([^”]{12,})”/g)) {
          for (const piece of quote.split(/ ?\.\.\. ?/)) {
            const clean = flat(piece).replace(/[.,!?]$/, '');
            assert.ok(text.includes(clean), `${q.id}: “${piece}”`);
          }
        }
      }
    }
  }
});

test('insert questions have all four markers in one or more paragraphs', () => {
  for (const t of everyTask().filter((x) => x.paragraphs)) {
    const markers = t.paragraphs.join(' ').match(/\[[A-D]\]/g) ?? [];
    assert.equal(markers.join(''), t.questions.some((q) => q.skill === 'insert') ? '[A][B][C][D]' : '', t.id);
  }
});

test('timed tests follow the ETS blueprint on both routes', () => {
  const tally = (tasks) => tasks.reduce((n, t) => ({ ...n, [t.task]: (n[t.task] ?? 0) + itemsOf(t).length }), {});
  for (const f of FORMS) {
    for (const route of [f.upper, f.lower]) {
      const n = tally([...f.module1, ...route]);
      assert.equal(n.words, 30);
      assert.ok(n.daily >= 5 && n.daily <= 15 && n.academic >= 5 && n.academic <= 15);
      assert.equal(n.words + n.daily + n.academic, 50);
    }
    assert.equal(f.module1.flatMap(itemsOf).length, 35);
  }
});

test('timed tests and practice sets share no texts', () => {
  const timed = new Set(FORMS.flatMap((f) => [...f.module1, ...f.upper, ...f.lower]).map((t) => t.id));
  assert.ok(Object.values(PRACTICE).flat().every((t) => !timed.has(t.id)));
});

test('the position of the correct answer and its length give nothing away', () => {
  const questions = everyTask().flatMap((t) => t.questions ?? []).filter((q) => !q.fixedOrder);
  const positions = [0, 0, 0, 0];
  let longest = 0;
  for (const q of questions) {
    positions[displayOrder(q).indexOf(0)] += 1;
    const lengths = q.options.map((o) => o[0].length);
    if (lengths[0] === Math.max(...lengths)) longest += 1;
  }
  for (const n of positions) assert.ok(n / questions.length > 0.15 && n / questions.length < 0.35, positions.join());
  assert.ok(longest / questions.length < 0.45, `correct is longest in ${longest} of ${questions.length}`);
});

test('starter words each have one marked word', () => {
  for (const s of STARTER_WORDS) assert.equal(s.match(/\{\w+\}/g)?.length, 1, s);
  assert.equal(new Set(STARTER_WORDS.map((s) => s.match(/\{(\w+)\}/)[1])).size, STARTER_WORDS.length);
});
