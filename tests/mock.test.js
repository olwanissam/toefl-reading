// The full mock: content rules, the section clock, scoring and what the examiner is sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { FORMS } from '../js/content/index.js';
import { MOCKS, recordings } from '../js/content/mock/index.js';
import { displayOrder } from '../js/lib/options.js';
import { advanceSection, beginPart, chooseSection, closeSection, endPart, otherSections, SECTIONS, startMock, stopHere } from '../js/lib/mock-session.js';
import { bandOf, overall, scoreMock, sentenceCorrect } from '../js/lib/mock-scoring.js';
import { scoreRepeat } from '../js/lib/repeat.js';
import { measure } from '../js/lib/speech.js';
import { messageFor, readReview, requestFor } from '../js/lib/examiner.js';
import { chipOrder } from '../js/views/builder.js';

const MINUTE = 60_000;
const [mock] = MOCKS;
const count = (text) => text.split(/\s+/).length;
const items = (tasks) => tasks.flatMap((t) => t.questions);
const allListening = MOCKS.flatMap((m) => Object.values(m.listening).flat());

test('both Listening routes have 47 questions inside the ETS ranges', () => {
  const ranges = { respond: [15, 19], conversation: [10, 10], announcement: [6, 10], talk: [8, 16] };
  for (const m of MOCKS) {
    assert.ok(FORMS.some((f) => f.id === m.readingForm));
    for (const route of ['upper', 'lower']) {
      const tasks = [...m.listening.router, ...m.listening[route]];
      assert.equal(items(tasks).length, 47);
      for (const [task, [low, high]] of Object.entries(ranges)) {
        const n = items(tasks.filter((t) => t.task === task)).length;
        assert.ok(n >= low && n <= high, `${m.id} ${route} ${task}: ${n}`);
      }
    }
  }
});

test('recordings have the length ETS describes', () => {
  for (const t of allListening) {
    const n = t.lines.reduce((sum, [, text]) => sum + count(text), 0);
    const [low, high] = { respond: [3, 20], conversation: [35, 120], announcement: [40, 100], talk: [100, 250] }[t.task];
    assert.ok(n >= low && n <= high, `${t.id}: ${n} words`);
  }
});

test('Listening questions are complete, and the right answer does not stand out by length', () => {
  const questions = items(allListening);
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  let longest = 0;
  for (const q of questions) {
    assert.equal(new Set(q.options.map((o) => o.toLowerCase())).size, 4, q.id);
    assert.ok(q.why.length > 20, q.id);
    if (q.options.slice(1).every((o) => o.length < q.options[0].length)) longest += 1;
  }
  assert.ok(longest / questions.length < 0.3, `${longest} of ${questions.length}`);
  const places = [0, 0, 0, 0];
  for (const q of questions) places[displayOrder(q).indexOf(0)] += 1;
  assert.ok(Math.min(...places) > questions.length * 0.15, places.join());
});

test('every recording exists', () => {
  const index = JSON.parse(readFileSync(new URL('../audio/index.json', import.meta.url)));
  for (const { file } of recordings()) {
    assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), file);
    assert.ok(index[file].seconds > 1, file);
  }
});

test('Writing and Speaking have the official number of tasks', () => {
  for (const m of MOCKS) {
    assert.equal(m.writing.sentences.length, 10);
    assert.equal(m.writing.email.points.length, 3);
    assert.equal(m.speaking.repeat.sentences.length, 7);
    assert.ok(m.speaking.repeat.sentences.every(([, s]) => s >= 8 && s <= 12));
    assert.equal(m.speaking.interview.questions.length, 4);
    m.writing.sentences.forEach((s, i) => {
      assert.ok(!s.chips.includes(s.extra) && s.chips.length >= 4, `${m.id} sentence ${i + 1}`);
      const shown = chipOrder(m, i).filter((c) => c < s.chips.length);
      assert.notDeepEqual(shown, s.chips.map((_, k) => k), `${m.id} sentence ${i + 1} is shown already in order`);
    });
  }
});

test('Listening runs on a deadline and chooses the route', () => {
  const state = startMock(mock, ['listening'], 0);
  const s = state.section;
  beginPart(s, 0);
  assert.equal(advanceSection(s, 18 * MINUTE - 1, mock), false);
  advanceSection(s, 18 * MINUTE, mock);
  assert.equal(s.status, 'break');
  assert.equal(s.route, 'lower');
  advanceSection(s, 60 * MINUTE, mock);
  assert.equal(s.status, 'done');
  assert.deepEqual(s.used, { module1: 18 * MINUTE, module2: 7 * MINUTE });

  const good = startMock(mock, ['listening'], 0).section;
  beginPart(good, 0);
  for (const q of items(mock.listening.router).slice(0, 19)) good.responses[q.id] = 0;
  endPart(good, MINUTE, mock);
  assert.equal(good.route, 'upper');
  beginPart(good, MINUTE);
  assert.equal(good.limit, 11 * MINUTE);
});

test('Writing goes through 6, 7 and 10 minutes, and Speaking waits for you', () => {
  const writing = startMock(mock, ['writing'], 0).section;
  beginPart(writing, 0);
  advanceSection(writing, 100 * MINUTE, mock);
  assert.deepEqual(writing.used, { build: 6 * MINUTE, email: 7 * MINUTE, discussion: 10 * MINUTE });
  const speaking = startMock(mock, ['speaking'], 0).section;
  beginPart(speaking, 0);
  assert.equal(advanceSection(speaking, 100 * MINUTE, mock), false);
  endPart(speaking, MINUTE, mock);
  assert.equal(advanceSection(speaking, 100 * MINUTE, mock), false);
  assert.equal(speaking.status, 'break');
});

test('sections follow each other', () => {
  const state = startMock(mock, SECTIONS, 0);
  assert.equal(closeSection(state, {}), true);
  assert.equal(state.section.name, 'listening');
  closeSection(state, {}); closeSection(state, {});
  assert.equal(closeSection(state, {}), false);
  assert.deepEqual(Object.keys(state.done), SECTIONS);
});

test('bands follow the ETS table', () => {
  assert.equal(bandOf('listening', 26), 5.5);
  assert.equal(bandOf('writing', 23), 4.5);
  assert.equal(bandOf('speaking', 26), 5);
  assert.equal(bandOf('reading', 23), 4.5);
  for (const s of SECTIONS) { assert.equal(bandOf(s, 0), 1); assert.equal(bandOf(s, 30), 6); }
});

const review = (score) => ({ score });
function sample(sentences, texts, interview) {
  const clips = Object.fromEntries([
    ...mock.speaking.repeat.sentences.map(([text], i) => [`repeat${i + 1}`, { transcript: text }]),
    ...interview.map((_, i) => [`interview${i + 1}`, { transcript: 'words' }])]);
  return {
    sections: ['writing', 'speaking'],
    done: { writing: { build: Object.fromEntries(mock.writing.sentences.slice(0, sentences).map((s, i) => [i, s.chips.map((_, k) => k)])), email: 'x', discussion: 'y' }, speaking: { clips } },
    reviews: { email: review(texts[0]), discussion: review(texts[1]), ...Object.fromEntries(interview.map((n, i) => [`interview${i + 1}`, review(n)])) },
  };
}

test('points become the same Writing score as in a published mock: 9 + 3 + 3 gives 23, band 4.5', () => {
  const [writing, speaking] = scoreMock(sample(9, [3, 3], [4, 3, 3, 3]), mock);
  assert.deepEqual([writing.points, writing.scaled, writing.band], [15, 23, 4.5]);
  assert.deepEqual([speaking.points, speaking.max, speaking.scaled], [48, 55, 26]);
});

test('no score is shown while an answer is not marked, and a missing recording counts as 0', () => {
  const record = sample(10, [5, 5], [5, 5, 5, 5]);
  delete record.reviews.email;
  assert.ok(scoreMock(record, mock)[0].waiting);
  delete record.done.speaking.clips.repeat1.transcript;
  assert.ok(scoreMock(record, mock)[1].waiting);
  delete record.done.speaking.clips.repeat1;
  assert.equal(scoreMock(record, mock)[1].points, 50);
});

test('the overall band is the average rounded to the nearest half', () => {
  const s = (band, scaled) => ({ band, scaled });
  assert.deepEqual(overall([s(4.5, 23), s(5.5, 26), s(4.5, 23), s(5, 26)]), { band: 5, total: 98 });
  assert.equal(overall([s(5, 25), { waiting: 'x' }, s(5, 25), s(5, 25)]), null);
});

test('a sentence counts only when complete, in order and without the extra word', () => {
  const item = mock.writing.sentences[0];
  const right = item.chips.map((_, i) => i);
  assert.equal(sentenceCorrect(item, right), true);
  assert.equal(sentenceCorrect(item, [...right].reverse()), false);
  assert.equal(sentenceCorrect(item, right.with(3, item.chips.length)), false);
  assert.equal(sentenceCorrect(item, right.with(0, null)), false);
  assert.equal(sentenceCorrect(item, undefined), false);
});

test('Listen and Repeat follows the scoring guide', () => {
  const score = (a, b) => scoreRepeat(a, b).score;
  const long = 'Printers are available on every floor, but color printing costs a little extra.';
  assert.equal(score(long, 'printers are available on every floor but colour printing costs a little extra'), 5);
  assert.equal(score("The museum opens at nine o'clock.", 'The museum opens at 9:00.'), 5);
  assert.equal(score('You can borrow up to ten books.', 'Um, you can borrow up to 10 books.'), 5);
  assert.equal(score(long, 'Printers are available on every floor, but color printing cost little extra.'), 4);
  assert.equal(score(long, 'Printers are available in every floor and the printing costs extra.'), 3);
  assert.equal(score(long, 'Printers are available on.'), 2);
  assert.equal(score(long, 'printers'), 1);
  assert.equal(score(long, ''), 0);
  assert.equal(score(long, 'I do not know'), 0);
});

test('pauses are measured from loudness', () => {
  const rate = 16000;
  const sound = (seconds, level) => Array.from({ length: seconds * rate }, (_, i) => level * Math.sin(i / 5));
  const pace = measure(Float32Array.from([...sound(1, 0.001), ...sound(3, 0.2), ...sound(2, 0.001), ...sound(4, 0.2)]), rate);
  assert.ok(Math.abs(pace.wait - 1) < 0.1 && Math.abs(pace.speech - 9) < 0.15 && pace.pauses === 1 && Math.abs(pace.longest - 2) < 0.15, JSON.stringify(pace));
  assert.equal(measure(Float32Array.from(sound(5, 0.001)), rate).speech, 0);
});

test('the examiner gets the task, the answer and the guide', () => {
  const { prompt, text } = messageFor('email', mock, { email: 'Dear Ms. Alvarez' });
  assert.equal(text, 'Dear Ms. Alvarez');
  for (const part of [mock.writing.email.scenario, ...mock.writing.email.points, 'Write an Email', '<response>\nDear Ms. Alvarez']) assert.ok(prompt.includes(part));
  const talk = messageFor('interview2', mock, { clips: { interview2: { transcript: 'I learn best alone', pace: { speech: 30, wait: 1, pauses: 2, longest: 1.5 } } } });
  assert.ok(talk.prompt.includes(mock.speaking.interview.questions[1]) && talk.prompt.includes('2 pauses'));
  const body = requestFor(prompt);
  assert.equal(body.model, 'claude-haiku-5-5');
  assert.equal(body.temperature, undefined);
});

test('the examiner’s answer is checked before it counts', () => {
  const answer = (value, stop = 'end_turn') => ({ stop_reason: stop, content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: JSON.stringify(value) }] });
  const good = { score: 4, reason: 'Clear.', criteria: [], corrections: [{ original: 'two attemps', corrected: 'two attempts', why: 'Spelling' }, { original: 'not there', corrected: 'x', why: 'y' }], improved: '', next: '' };
  const read = readReview(answer(good), 'I made two  attemps.');
  assert.equal(read.score, 4);
  assert.equal(read.corrections.length, 1);
  assert.throws(() => readReview(answer({ ...good, score: 7 }), ''));
  assert.throws(() => readReview(answer(good, 'max_tokens'), ''));
  assert.throws(() => readReview(answer(good, 'refusal'), ''));
});

test('every section and every task has a complete guide', async () => {
  const { GUIDES, guideFor } = await import('../js/content/guides.js');
  assert.equal(new Set(GUIDES.map((g) => g.id)).size, GUIDES.length);
  for (const id of ['reading', 'listening', 'writing', 'speaking', 'words', 'daily', 'academic', 'respond', 'conversation', 'announcement', 'talk', 'build', 'email', 'discussion', 'repeat', 'interview']) assert.ok(guideFor(id), id);
  for (const g of GUIDES) {
    assert.ok(g.section && g.group && g.title && g.summary && g.time && g.purpose && g.steps.length >= 3 && g.traps.length >= 3, g.id);
    assert.ok(g.example || g.samples || g.group === 'Overview', g.id);
    if (g.example?.options) assert.ok(g.example.options.includes(g.example.answer), g.id);
  }
});

test('sections can be taken in any order, and a mock can end early', () => {
  const state = startMock(mock, SECTIONS, 0);
  chooseSection(state, 'writing');
  assert.deepEqual([state.section.name, state.section.status], ['writing', 'intro']);
  assert.deepEqual(otherSections(state), ['reading', 'listening', 'speaking']);
  closeSection(state, { build: {} });
  assert.equal(state.section.name, 'reading');
  chooseSection(state, 'writing'); // finished, so it cannot come again
  assert.equal(state.section.name, 'reading');
  chooseSection(state, 'speaking');
  closeSection(state, { skipped: true });
  stopHere(state);
  assert.deepEqual([state.sections, state.section], [['writing', 'speaking'], null]);
  assert.deepEqual(SECTIONS, ['reading', 'listening', 'writing', 'speaking']);
});
