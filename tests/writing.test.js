// Writing tests and practice sets: content, short sessions, marking, and the advice on Progress.
import test from 'node:test';
import assert from 'node:assert/strict';
import { findMock, MOCKS } from '../js/content/mock/index.js';
import { DISCUSSION_SETS, EMAIL_SETS, OFFICIAL, PATTERN_NAMES, SENTENCE_SETS } from '../js/content/writing/patterns.js';
import { WRITING_TESTS } from '../js/content/writing/tests.js';
import { chipOrder } from '../js/views/builder.js';
import { advanceSection, beginPart, endPart, partOf, startMock } from '../js/lib/mock-session.js';
import { fullSentence, reviewsDue, scoreMock, sentenceCorrect } from '../js/lib/mock-scoring.js';
import { messageFor } from '../js/lib/examiner.js';
import { progressOf } from '../js/lib/progress.js';

const MINUTE = 60_000;
const withSentences = [...SENTENCE_SETS, ...WRITING_TESTS];
const all = [...withSentences, ...EMAIL_SETS, ...DISCUSSION_SETS];
const solved = (item) => item.chips.map((_, k) => k);

test('every set can be found, and no id or sentence is used twice', () => {
  assert.equal(new Set([...all, ...MOCKS].map((m) => m.id)).size, all.length + MOCKS.length);
  for (const m of all) assert.equal(findMock(m.id), m);
  const contexts = [...withSentences, ...MOCKS].flatMap((m) => m.writing.sentences.map((s) => s.context));
  assert.equal(new Set(contexts).size, contexts.length);
});

test('sentences are complete, shuffled and named by pattern', () => {
  for (const m of [...withSentences, ...MOCKS]) {
    m.writing.sentences.forEach((s, i) => {
      const name = `${m.id} sentence ${i + 1}`;
      assert.ok(PATTERN_NAMES[s.pattern], name);
      assert.ok(s.chips.length >= 4 && s.note && s.extra !== undefined && !s.chips.includes(s.extra), name);
      const order = chipOrder(m, i);
      assert.equal(order.length, s.chips.length + (s.extra ? 1 : 0), name);
      assert.notDeepEqual(order.filter((c) => c < s.chips.length), solved(s), `${name} is shown already in order`);
      assert.match(fullSentence(s, s.chips), /^[A-Z][^_]*\w[.?]$/, name);
      assert.ok(!/ [.?]| {2}|undefined|null/.test(fullSentence(s, s.chips)), name);
    });
  }
});

test('the timed tests follow the official mix', () => {
  for (const m of WRITING_TESTS) {
    const { sentences, email, discussion } = m.writing;
    assert.equal(sentences.length, 10);
    assert.equal(email.points.length, 3);
    assert.equal(discussion.posts.length, 2);
    const share = (n) => n / OFFICIAL.items * 10;
    assert.ok(Math.abs(sentences.filter((s) => s.after.endsWith('?')).length - share(OFFICIAL.questions)) < 1, m.id);
    assert.equal(sentences.filter((s) => s.extra).length, share(OFFICIAL.spareWord));
  }
});

test('a practice email is one timed part and one mark', () => {
  const [set] = EMAIL_SETS;
  const { section } = startMock(set, ['writing'], 0);
  beginPart(section, 0);
  assert.equal(partOf(section), 'email');
  assert.equal(section.limit, 7 * MINUTE);
  advanceSection(section, 8 * MINUTE, set);
  assert.equal(section.status, 'done');
  const record = { mockId: set.id, sections: ['writing'], done: { writing: { build: {}, email: 'Dear Ms. Tran', discussion: '' } }, reviews: {} };
  assert.deepEqual(reviewsDue(record, set), ['email']);
  assert.ok(scoreMock(record, set)[0].waiting);
  assert.ok(messageFor('email', set, record.done.writing).prompt.includes(set.writing.email.points[0]));
});

test('a practice post is a discussion of ten minutes, and a test still has three parts', () => {
  const post = startMock(DISCUSSION_SETS[0], ['writing'], 0).section;
  beginPart(post, 0);
  assert.equal(post.limit, 10 * MINUTE);
  const { section } = startMock(WRITING_TESTS[0], ['writing'], 0);
  beginPart(section, 0);
  endPart(section, MINUTE, WRITING_TESTS[0]);
  assert.equal(section.status, 'break');
  assert.equal(partOf(section), 'email');
});

test('a Writing test gets a score, and practice shows the weakest pattern but no score', () => {
  const [t] = WRITING_TESTS;
  const build = Object.fromEntries(t.writing.sentences.map((s, i) => [i, solved(s)]));
  const review = { score: 4, reason: '', criteria: [], corrections: [], next: '' };
  const taken = { id: 'a', mockId: 'wt1', title: t.title, sections: ['writing'], finishedAt: 1, done: { writing: { build, email: 'x', discussion: 'x' } }, reviews: { email: review, discussion: review } };
  assert.equal(scoreMock(taken, t)[0].points, 18);
  const set = SENTENCE_SETS.find((s) => s.pattern === 'negative');
  assert.ok(set.writing.sentences.every((s) => sentenceCorrect(s, solved(s))));
  const practice = { id: 'b', mockId: set.id, title: 'x', practice: true, sections: ['writing'], finishedAt: 2, done: { writing: { build: {} } }, reviews: {} };
  const p = progressOf([], [practice, taken]);
  assert.equal(p.sections.writing.length, 1);
  const focus = p.focus.find((f) => f.key === 'build');
  assert.match(focus.why, /Negative statements”: 2 of 10/);
  assert.equal(focus.to[0], '#/writing/wb-negative');
});
