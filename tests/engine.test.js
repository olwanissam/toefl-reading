import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGaps, classifyGap, isGapCorrect } from '../js/lib/gaps.js';
import { BREAK_MS, MODULE_1_MS, MODULE_2_MS } from '../js/lib/format.js';
import { bandFor, estimate, markTasks, weakest } from '../js/lib/scoring.js';
import { advance, endModule, remaining, startModule2, startTimed, timeUsed, toRecord } from '../js/lib/session.js';
import { compareLetters } from '../js/lib/spelling.js';
import { FORMS, itemsOf, tasksOf } from '../js/content/index.js';

const T0 = 1_800_000_000_000;
const gap = (word) => { const cut = Math.floor(word.length / 2); return { word, shown: word.slice(0, cut), missing: word.slice(cut) }; };
const perfect = (taskIds) => Object.fromEntries(tasksOf(taskIds).flatMap(itemsOf)
  .map((i) => [i.id, i.kind === 'gap' ? i.gap.missing : i.question.correct]));

test('gaps follow the published rule: every second word, second half removed', () => {
  const parts = buildGaps('Birds can fly very far. They might stop, however, in a forest to rest and eat.');
  assert.deepEqual(parts.filter((p) => p.word).map((p) => p.shown + '_' + p.missing),
    ['mi_ght', 'how_ever', 'for_est', 're_st', 'e_at']);
});

test('marking is exact, but ignores capitals and spaces', () => {
  assert.ok(isGapCorrect(gap('might'), ' GHT '));
  assert.ok(!isGapCorrect(gap('might'), 'gth'));
});

test('spelling slips are told apart from different words', () => {
  assert.equal(classifyGap(gap('separate'), 'rate'), 'correct');
  assert.equal(classifyGap(gap('receive'), 'ieve'), 'spelling');
  assert.equal(classifyGap(gap('that'), 'is'), 'word');
  assert.equal(classifyGap(gap('that'), ''), 'blank');
});

test('concordance matches the ETS table', () => {
  assert.deepEqual([30, 29, 28, 26, 24, 23, 21, 18, 17, 12, 11, 5, 3, 2, 0].map(bandFor),
    [6, 6, 5.5, 5, 5, 4.5, 4, 4, 3.5, 3.5, 3, 2.5, 2, 1.5, 1]);
  assert.deepEqual(estimate(40, 50), { scaled: 24, band: 5 });
});

test('a full run: early finish, harder route, record', () => {
  const s = startTimed(FORMS[0], T0);
  Object.assign(s.responses, perfect(s.module1.taskIds));
  endModule(s, T0 + 10 * 60_000);
  assert.equal(s.route, 'upper');
  startModule2(s, T0 + 10 * 60_000 + 5_000);
  Object.assign(s.responses, perfect(s.module2.taskIds));
  endModule(s, T0 + 15 * 60_000 + 5_000);
  assert.equal(s.phase, 'done');
  assert.equal(timeUsed(s), 15 * 60_000);
  const record = toRecord(s);
  const marks = markTasks(record.taskIds, record.responses);
  assert.equal(marks.length, 50);
  assert.ok(marks.every((m) => m.correct));
});

test('module 1 locks at its deadline', () => {
  const s = startTimed(FORMS[0], T0);
  assert.equal(advance(s, T0 + MODULE_1_MS - 1), false);
  assert.equal(remaining(s, T0 + MODULE_1_MS - 1), 1);
  assert.equal(advance(s, T0 + MODULE_1_MS), true);
  assert.equal(s.phase, 'break');
  assert.equal(s.route, 'lower');
});

test('leaving the page does not stop the clock', () => {
  const s = startTimed(FORMS[0], T0);
  advance(s, T0 + MODULE_1_MS + BREAK_MS + 60_000);
  assert.equal(s.phase, 'module2');
  assert.equal(remaining(s, T0 + MODULE_1_MS + BREAK_MS + 60_000), MODULE_2_MS - 60_000);
  advance(s, T0 + 86_400_000);
  assert.equal(s.phase, 'done');
  assert.equal(timeUsed(s), MODULE_1_MS + MODULE_2_MS);
});

test('weakest needs enough answers and ignores perfect scores', () => {
  assert.equal(weakest([{ key: 'a', correct: 0, total: 2 }, { key: 'b', correct: 5, total: 5 }]), null);
  assert.equal(weakest([{ key: 'a', correct: 3, total: 6 }, { key: 'b', correct: 4, total: 6 }]).key, 'a');
});

test('letter comparison points at the missed letters', () => {
  const missed = (typed, word) => compareLetters(typed, word).filter((l) => !l.ok).map((l) => l.letter).join('');
  assert.equal(missed('goverment', 'government'), 'n');
  assert.equal(missed('government', 'government'), '');
});
