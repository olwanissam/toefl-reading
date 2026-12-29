// Speaking tests and practice sets: content, short sessions, marking, and the advice on Progress.
import test from 'node:test';
import assert from 'node:assert/strict';
import { findMock, MOCKS } from '../js/content/mock/index.js';
import { INTERVIEW_SETS, OFFICIAL, QUESTION_TYPES, REPEAT_SETS } from '../js/content/speaking/patterns.js';
import { SPEAKING_TESTS } from '../js/content/speaking/tests.js';
import { advanceSection, beginPart, endPart, partOf, startMock } from '../js/lib/mock-session.js';
import { lastResult, reviewsDue, scoreMock } from '../js/lib/mock-scoring.js';
import { scoreRepeat } from '../js/lib/repeat.js';
import { messageFor } from '../js/lib/examiner.js';
import { progressOf } from '../js/lib/progress.js';

const all = [...SPEAKING_TESTS, ...REPEAT_SETS, ...INTERVIEW_SETS];
const length = (text) => text.split(' ').length;
const said = (mock, change = (t) => t) => Object.fromEntries(mock.speaking.repeat.sentences.map(([t], i) => [`repeat${i + 1}`, { transcript: change(t) }]));
const review = (score) => ({ score, reason: '', criteria: [], corrections: [], next: '' });
const record = (mock, clips, reviews = {}, id = 'a') => ({ id, mockId: mock.id, title: mock.id, sections: ['speaking'], finishedAt: 1, done: { speaking: { clips } }, reviews, ...(mock.practice && { practice: true }) });

test('every set can be found, and nothing is used twice', () => {
  for (const m of all) assert.equal(findMock(m.id), m);
  const texts = [...all, ...MOCKS].flatMap(({ speaking: s }) => [...(s.repeat?.sentences.map(([t]) => t) ?? []), ...(s.interview?.questions ?? [])]);
  assert.equal(new Set(texts).size, texts.length);
});

test('the timed tests follow the official lengths and types', () => {
  const [low, high] = OFFICIAL.words;
  for (const { id, speaking: { repeat, interview } } of SPEAKING_TESTS) {
    assert.equal(repeat.sentences.length, 7);
    assert.ok(repeat.sentences.every(([t, s]) => length(t) >= low && length(t) <= high && s >= 8 && s <= 12), id);
    assert.equal(length(repeat.sentences.at(-1)[0]), Math.max(...repeat.sentences.map(([t]) => length(t))));
    assert.deepEqual(interview.types.slice(0, 3), ['experience', 'preference', 'agree']);
  }
  for (const { speaking: { interview } } of [...SPEAKING_TESTS, ...INTERVIEW_SETS, ...MOCKS]) {
    assert.equal(interview.questions.length, 4);
    assert.ok(interview.types.length === 4 && interview.types.every((t) => QUESTION_TYPES[t]));
  }
});

test('an exact repetition always gets 5, also with accents', () => {
  for (const { speaking: { repeat } } of [...SPEAKING_TESTS, ...REPEAT_SETS]) for (const [t] of repeat.sentences) assert.equal(scoreRepeat(t, t.replace('é', 'e')).score, 5, t);
  assert.equal(scoreRepeat('The health center opens at eight.', 'The health center opens at 8:00.').score, 5);
  for (const heard of ['The elevator stops at 11 p.m.', 'The elevator stops at 11:00 PM.', 'The elevator stops at 11.']) assert.equal(scoreRepeat('The elevator stops at eleven.', heard).score, 5, heard);
  assert.equal(scoreRepeat('We are open every day.', "We're open everyday.").score, 5);
  assert.equal(scoreRepeat('The first aid kit is there.', 'The 1st aid kit is there.').score, 5);
});

test('an interview set is one part with four marks', () => {
  const [set] = INTERVIEW_SETS;
  const { section } = startMock(set, ['speaking'], 0);
  beginPart(section, 0);
  assert.equal(partOf(section), 'interview');
  assert.equal(advanceSection(section, 1e9, set), false);
  endPart(section, 10, set);
  assert.equal(section.status, 'done');
  const r = record(set, { interview1: { transcript: 'I like the park.' } });
  assert.equal(reviewsDue(r, set).length, 4);
  assert.equal(lastResult(set, [r]), 'done, not marked yet');
  assert.ok(messageFor('interview2', set, r.done.speaking).prompt.includes(set.speaking.interview.questions[1]));
  for (const n of [1, 2, 3, 4]) r.reviews[`interview${n}`] = review(4);
  assert.equal(lastResult(set, [r]), '16 / 20');
  assert.ok(scoreMock(r, set)[0].waiting);
});

test('a sentence set needs no examiner', () => {
  const [set] = REPEAT_SETS;
  const r = record(set, said(set));
  assert.deepEqual(reviewsDue(r, set), []);
  assert.equal(lastResult(set, [r]), '40 of 40 points');
});

test('a Speaking test is scored like the section of a mock', () => {
  const [t] = SPEAKING_TESTS;
  const reviews = Object.fromEntries([1, 2, 3, 4].map((n) => [`interview${n}`, review(4)]));
  const [score] = scoreMock(record(t, { ...said(t), interview1: { transcript: 'x' } }, reviews), t);
  assert.deepEqual([score.points, score.max], [51, 55]);
});

test('Progress names small slips and the weakest type of question', () => {
  const [t] = SPEAKING_TESTS;
  const clips = { ...said(t, (text) => text.replace(/\b(the|a|to|of|are|is) /, '')), interview1: { transcript: 'x' } };
  const reviews = { interview1: review(4), interview2: review(4), interview3: review(4), interview4: review(2) };
  const p = progressOf([], [record(t, clips, reviews)]);
  assert.match(p.focus.find((f) => f.key === 'interview').why, /Suggest ideas or predict effects”: 2\.0 of 5/);
  const repeat = p.focus.find((f) => f.key === 'repeat');
  assert.match(repeat.why, /small words or endings/);
  assert.equal(p.sections.speaking.length, 1);
});
