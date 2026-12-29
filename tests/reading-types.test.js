// Reading practice by question type and by kind of text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMS, PRACTICE, SKILL_NAMES, getTask, itemsOf } from '../js/content/index.js';
import { OFFICIAL_READING, READING_SETS, TEXT_SETS, TYPE_SETS } from '../js/content/reading-types.js';
import { GUIDES } from '../js/content/guides.js';

const share = (set) => Number(set.official.split(' of ')[0]);

test('every question type has a set, and its questions are of that type', () => {
  const types = Object.keys(SKILL_NAMES).filter((s) => s !== 'words');
  assert.deepEqual(TYPE_SETS.map((s) => s.id.replace('type-', '')).sort(), [...types].sort());
  for (const set of TYPE_SETS) {
    const type = set.id.replace('type-', '');
    for (const item of set.tasks.flatMap(itemsOf)) {
      // A daily text asks for its main purpose, which the site files under “purpose”.
      const same = item.skill === type || (type === 'main-idea' && item.task.task === 'daily' && item.skill === 'purpose');
      assert.ok(same, `${set.id}: ${item.id} is ${item.skill}`);
    }
    assert.ok(set.tasks.flatMap(itemsOf).length >= 5, set.id);
  }
});

test('the official counts add up', () => {
  assert.equal(TYPE_SETS.reduce((n, s) => n + share(s), 0), OFFICIAL_READING.questions);
  assert.equal(TEXT_SETS.reduce((n, s) => n + share(s), 0), OFFICIAL_READING.dailyTexts);
});

test('the texts are new, and the guides exist', () => {
  const old = new Set([...FORMS.flatMap((f) => [...f.module1, ...f.upper, ...f.lower]), ...Object.values(PRACTICE).flat()].map((t) => t.id));
  for (const set of READING_SETS) {
    assert.ok(GUIDES.some((g) => g.id === set.guide), set.guide);
    for (const task of set.tasks) {
      assert.ok(!old.has(task.id), task.id);
      assert.equal(getTask(task.id), task);
    }
  }
});

test('the place of an inserted sentence varies', () => {
  const places = TYPE_SETS.find((s) => s.id === 'type-insert').tasks.map((t) => t.questions[0].correct);
  assert.equal(new Set(places).size, 4);
});

test('timed tests 5 and 6 ask one vocabulary question for each passage, as the official tests do', () => {
  for (const form of FORMS.slice(4)) {
    for (const t of [...form.module1, ...form.upper].filter((x) => x.task === 'academic')) {
      assert.equal(t.questions.filter((q) => q.skill === 'vocabulary').length, 1, t.id);
    }
  }
});
