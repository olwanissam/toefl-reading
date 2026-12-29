// Listening tests and practice sets: content, types, short records, and the advice on Progress.
import test from 'node:test';
import assert from 'node:assert/strict';
import { findMock, MOCKS } from '../js/content/mock/index.js';
import { KIND_NAMES, LISTENING_SETS, LONGER_SETS, REPLY_SETS } from '../js/content/listening/patterns.js';
import { LISTENING_TESTS } from '../js/content/listening/tests.js';
import { kindOf, setFor } from '../js/lib/listening-types.js';
import { displayOrder } from '../js/lib/options.js';
import { beginPart, endPart, listeningTaskIds, partOf, startMock } from '../js/lib/mock-session.js';
import { lastResult, reviewsDue, scoreMock } from '../js/lib/mock-scoring.js';
import { progressOf } from '../js/lib/progress.js';

const inTests = LISTENING_TESTS.flatMap(({ listening: l }) => [...l.router, ...l.upper, ...l.lower]);
const inSets = LISTENING_SETS.flatMap((s) => s.listening.tasks);
const inMocks = MOCKS.flatMap(({ listening: l }) => [...l.router, ...l.upper, ...l.lower]);
const items = (tasks) => tasks.flatMap((t) => t.questions.map((question) => ({ task: t, question, kind: kindOf(t, question) })));
const words = (t) => t.lines.reduce((sum, [, text]) => sum + text.split(' ').length, 0);
const answers = (tasks, wrong = () => false) => Object.fromEntries(items(tasks).map((i) => [i.question.id, wrong(i) ? 1 : 0]));
const record = (mock, tasks, responses, route) => ({ id: 'a', mockId: mock.id, title: mock.id, sections: ['listening'], finishedAt: 1, done: { listening: { taskIds: tasks.map((t) => t.id), responses, route } }, reviews: {}, ...(mock.practice && { practice: true }) });

test('everything can be found, and nothing is used twice', () => {
  for (const m of [...LISTENING_TESTS, ...LISTENING_SETS]) assert.equal(findMock(m.id), m);
  const all = [...inTests, ...inSets, ...inMocks];
  assert.equal(new Set(all.map((t) => t.id)).size, all.length);
  const own = [...inTests, ...inSets].flatMap((t) => t.lines.map(([, text]) => text)).filter((text) => text.split(' ').length > 3);
  assert.equal(new Set(own).size, own.length);
  const mocks = new Set(inMocks.flatMap((t) => t.lines.map(([, text]) => text)));
  assert.deepEqual(own.filter((text) => mocks.has(text)), []);
});

test('the timed tests have 47 questions on both routes', () => {
  for (const { listening: l } of LISTENING_TESTS) {
    assert.equal(items(l.router).length, 31);
    for (const route of ['upper', 'lower']) {
      assert.equal(items(l[route]).length, 16);
      const count = (task) => items([...l.router, ...l[route]]).filter((i) => i.task.task === task).length;
      assert.ok(count('respond') >= 15 && count('respond') <= 19 && count('conversation') === 10 && count('announcement') >= 6 && count('talk') >= 8);
    }
    for (const t of [...l.router, ...l.upper].filter((x) => x.task === 'talk')) assert.equal(kindOf(t, t.questions[0]), 'main', t.id);
  }
});

test('recordings are as long as the official ones', () => {
  const ranges = { respond: [3, 14], conversation: [35, 110], announcement: [45, 85], talk: [110, 235] };
  for (const t of [...inTests, ...inSets]) assert.ok(words(t) >= ranges[t.task][0] && words(t) <= ranges[t.task][1], `${t.id}: ${words(t)}`);
});

test('the right answer cannot be guessed from its length or place', () => {
  const all = items([...inTests, ...inSets]);
  for (const { question: q } of all) assert.ok(new Set(q.options.map((o) => o.toLowerCase())).size === 4 && q.why.length > 20, q.id);
  const longest = all.filter(({ question: q }) => q.options.slice(1).every((o) => o.length < q.options[0].length)).length;
  assert.ok(longest / all.length < 0.27, `${longest} of ${all.length}`);
  const places = [0, 0, 0, 0];
  for (const { question } of all) places[displayOrder(question).indexOf(0)] += 1;
  assert.ok(Math.min(...places) > all.length * 0.15, places.join());
});

test('each set trains the type in its title', () => {
  for (const s of REPLY_SETS) {
    assert.equal(s.listening.tasks.length, 8);
    if (s.id !== 'lr-indirect') assert.ok(items(s.listening.tasks).every((i) => `lr-${i.kind}` === s.id), s.id);
  }
  for (const s of LONGER_SETS.filter((x) => !x.id.startsWith('lt-'))) {
    for (const { task, kind, question } of items(s.listening.tasks)) assert.equal(setFor(task.task, kind), s.id, question.id);
  }
  for (const i of items([...inTests, ...inSets, ...inMocks])) {
    assert.ok(KIND_NAMES[i.kind]);
    const id = setFor(i.task.task, i.kind);
    assert.ok(id === null || findMock(id), id);
  }
});

test('a timed test runs through both stages and gets a score', () => {
  const [t] = LISTENING_TESTS;
  const { section } = startMock(t, ['listening'], 0);
  beginPart(section, 0);
  assert.equal(partOf(section), 'module1');
  section.responses = answers(t.listening.router);
  endPart(section, 1000, t);
  assert.equal(section.route, 'upper');
  beginPart(section, 2000);
  assert.deepEqual(listeningTaskIds(section, t), t.listening.upper.map((x) => x.id));
  const tasks = [...t.listening.router, ...t.listening.upper];
  const r = record(t, tasks, answers(tasks), 'upper');
  assert.equal(scoreMock(r, t)[0].points, 47);
  assert.equal(lastResult(t, [r]), '30 / 30');
});

test('a practice set is counted, and needs no examiner', () => {
  const [set] = REPLY_SETS;
  const { tasks } = set.listening;
  const r = record(set, tasks, answers(tasks, ({ task }) => task === tasks[0]));
  assert.equal(lastResult(set, [r]), '7 of 8 correct');
  assert.deepEqual(reviewsDue(r, set), []);
  assert.ok(scoreMock(r, set)[0].waiting);
});

test('Progress names the weakest type and links to its set', () => {
  const [t] = LISTENING_TESTS;
  const tasks = [...t.listening.router, ...t.listening.upper];
  const r = record(t, tasks, answers(tasks, ({ task, kind }) => (task.task === 'respond' && kind === 'offer') || (task.task === 'talk' && kind === 'why')), 'upper');
  const { focus } = progressOf([], [r]);
  const replies = focus.find((f) => f.key === 'respond');
  assert.match(replies.why, /Offers, requests and suggestions”: 0 of 2/);
  assert.equal(replies.to[0], '#/listening/lr-offer');
  assert.match(focus.find((f) => f.key === 'talk').why, /Why a speaker mentions something”: 0 of 4/);
});
