// The Progress page: what counts, what is weakest, and what it says about it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMS, itemsOf, PRACTICE } from '../js/content/index.js';
import { MOCKS } from '../js/content/mock/index.js';
import { progressOf, recentShare, TASKS } from '../js/lib/progress.js';

const DAY = 86_400_000;
const review = (score, level, corrections = []) => ({ score, reason: 'Because.', next: 'Add one real example.', corrections, criteria: [{ name: 'Development and examples', level, comment: '.' }, { name: 'Grammar and vocabulary', level: 'strong', comment: '.' }] });

/** A timed Reading test in which `wrong(item, index)` decides the answer. */
function reading(id, day, form, answer) {
  const tasks = [...form.module1, ...form.upper];
  const responses = {};
  tasks.flatMap(itemsOf).forEach((item, i) => { responses[item.id] = answer(item, i); });
  return { id, mode: 'timed', title: form.title, formId: form.id, taskIds: tasks.map((t) => t.id), responses, finishedAt: day * DAY, timeUsed: 1 };
}
const right = (item) => (item.kind === 'gap' ? item.gap.missing : item.question.correct);

function mockRecord(id, day, mock, { score, level = 'weak', corrections, listeningWrong = 0, repeat = (text) => text }) {
  const tasks = [...mock.listening.router, ...mock.listening.upper];
  const questions = tasks.flatMap((t) => t.questions);
  const clips = Object.fromEntries([
    ...mock.speaking.repeat.sentences.map(([text], i) => [`repeat${i + 1}`, { transcript: repeat(text, i) }]),
    ...[1, 2, 3, 4].map((n) => [`interview${n}`, { transcript: 'I think so.' }])]);
  const keys = ['email', 'discussion', 'interview1', 'interview2', 'interview3', 'interview4'];
  return {
    id, mockId: mock.id, title: mock.title, sections: ['listening', 'writing', 'speaking'], finishedAt: day * DAY,
    done: {
      listening: { taskIds: tasks.map((t) => t.id), responses: Object.fromEntries(questions.map((q, i) => [q.id, i < listeningWrong ? 1 : 0])) },
      writing: { build: Object.fromEntries(mock.writing.sentences.map((s, i) => [i, s.chips.map((_, k) => k)])), email: 'x', discussion: 'x' },
      speaking: { clips },
    },
    reviews: score ? Object.fromEntries(keys.map((k) => [k, review(score, level, corrections)])) : {},
  };
}

test('nothing saved, nothing claimed', () => {
  const p = progressOf([], []);
  assert.deepEqual([p.focus, p.tasks, p.totals, p.corrections], [[], [], [], []]);
});

test('newer results weigh more', () => {
  assert.equal(recentShare([{ points: 0, max: 10 }, { points: 10, max: 10 }]), 10 / 15);
});

test('the worth of the tasks adds up to each section', () => {
  for (const section of ['reading', 'listening', 'writing', 'speaking']) {
    assert.equal(Object.values(TASKS).filter((t) => t.section === section).reduce((sum, t) => sum + t.worth, 0), 30, section);
  }
});

test('missed words are explained by the kind of mistake', () => {
  const blanks = progressOf([reading('a', 1, FORMS[0], (item) => (item.kind === 'gap' ? '' : right(item)))], []);
  assert.equal(blanks.focus[0].key, 'words');
  assert.match(blanks.focus[0].why, /30 were left empty/);
  const slips = progressOf([reading('a', 1, FORMS[0], (item) => (item.kind === 'gap' && item.gap.missing.length > 3 ? `${item.gap.missing}s` : right(item)))], []);
  assert.match(slips.focus[0].why, /small spelling slips/);
  assert.equal(blanks.sections.reading[0].scaled, 12);
});

test('Reading questions name the weakest type', () => {
  const p = progressOf([reading('a', 1, FORMS[0], (item) => (item.skill === 'inference' ? 3 - item.question.correct : right(item)))], []);
  assert.equal(p.focus[0].key, 'questions');
  assert.match(p.focus[0].why, /Inference: 0 of/);
});

test('examined tasks report the weakest criterion and the examiner’s advice', () => {
  const fix = { original: 'attemps', corrected: 'attempts', why: 'Spelling' };
  const p = progressOf([], [mockRecord('b', 2, MOCKS[1], { score: 4, level: 'adequate', corrections: [fix] }), mockRecord('a', 1, MOCKS[0], { score: 3, corrections: [fix] })]);
  const interview = p.focus.find((f) => f.key === 'interview');
  assert.match(interview.why, /Development and examples”: weak 4 times in your last 8 answers/);
  assert.equal(interview.todo, 'Add one real example.');
  assert.deepEqual(p.sections.writing.map((s) => s.scaled), [24, 27]);
  assert.deepEqual(p.corrections.map((c) => [c.original, c.count]), [['attemps', 12]]);
  assert.equal(p.tasks.find((t) => t.key === 'email').results.at(-1).points, 4);
});

test('answers that are not marked yet are left out', () => {
  const p = progressOf([], [mockRecord('a', 1, MOCKS[0], {})]);
  assert.ok(!p.tasks.some((t) => ['email', 'discussion', 'interview'].includes(t.key)));
  assert.equal(p.sections.writing.length, 0);
});

test('long sentences are told apart from short ones, and a repeated test is marked', () => {
  const half = (text, i) => (i < 4 ? text : text.split(' ').slice(0, 5).join(' '));
  const p = progressOf([], [mockRecord('a', 1, MOCKS[0], { score: 5, level: 'strong', repeat: half }), mockRecord('b', 2, MOCKS[0], { score: 5, level: 'strong', repeat: half })]);
  assert.equal(p.focus[0].key, 'repeat');
  assert.match(p.focus[0].why, /long sentences are the problem/);
  assert.deepEqual(p.sections.speaking.map((s) => s.again), [false, true]);
});

test('untimed practice counts for tasks but not for scores', () => {
  const [task] = PRACTICE.words;
  const responses = Object.fromEntries(itemsOf(task).map((i) => [i.id, i.gap.missing]));
  const p = progressOf([{ id: 'p', mode: 'practice', title: task.title, taskIds: [task.id], responses, finishedAt: DAY, timeUsed: 1 }], []);
  assert.equal(p.tasks[0].results[0].points, 10);
  assert.equal(p.sections.reading.length, 0);
  assert.deepEqual(p.focus, []);
});
