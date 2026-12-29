// Reads the saved results and works out what to practise next and how each task is developing.
// Nothing is stored here: everything is computed again from the history and the finished mocks.
import { SKILL_NAMES } from '../content/index.js';
import { findMock, LISTENING_NAMES } from '../content/mock/index.js';
import { bySkill, estimate, markTasks, weakest } from './scoring.js';
import { listeningMarks } from './mock-session.js';
import { kindOf, setFor } from './listening-types.js';
import { KIND_NAMES } from '../content/listening/patterns.js';
import { EXAMINED, overall, repeatPoints, scoreMock, sentenceCorrect } from './mock-scoring.js';
import { isSlip, scoreRepeat, wordsOf } from './repeat.js';
import { QUESTION_TYPES } from '../content/speaking/patterns.js';
import { PATTERN_NAMES } from '../content/writing/patterns.js';

// What each task is worth on the 0-30 scale of its section, from the number of points it supplies.
// Listening varies with the route, so it uses the middle of the ETS ranges.
export const TASKS = {
  words: { section: 'reading', name: SKILL_NAMES.words, guide: 'words', worth: 18 },
  questions: { section: 'reading', name: 'Reading questions', guide: 'reading', worth: 12 },
  respond: { section: 'listening', name: LISTENING_NAMES.respond, guide: 'respond', worth: 11 },
  conversation: { section: 'listening', name: LISTENING_NAMES.conversation, guide: 'conversation', worth: 6 },
  announcement: { section: 'listening', name: LISTENING_NAMES.announcement, guide: 'announcement', worth: 5 },
  talk: { section: 'listening', name: LISTENING_NAMES.talk, guide: 'talk', worth: 8 },
  build: { section: 'writing', name: 'Build a Sentence', guide: 'build', worth: 15 },
  email: { section: 'writing', name: 'Write an Email', guide: 'email', worth: 7.5 },
  discussion: { section: 'writing', name: 'Write for an Academic Discussion', guide: 'discussion', worth: 7.5 },
  repeat: { section: 'speaking', name: 'Listen and Repeat', guide: 'repeat', worth: 19 },
  interview: { section: 'speaking', name: 'Take an Interview', guide: 'interview', worth: 11 },
};
const MIN_POINTS = 5; // fewer possible points than this say too little
const correct = (marks) => marks.filter((m) => m.correct).length;
const oldestFirst = (records) => [...records].sort((a, b) => a.finishedAt - b.finishedAt);

/** Every result for every task, oldest first: { task: [{ at, title, points, max, ... }] }. */
function collect(history, mocks) {
  const tasks = Object.fromEntries(Object.keys(TASKS).map((key) => [key, []]));
  const add = (key, record, points, max, more) => { if (max) tasks[key].push({ at: record.finishedAt, title: record.title, points, max, ...more }); };

  // A Reading section taken inside a mock is in the history too, so it is counted only from there.
  for (const record of oldestFirst(history)) {
    const marks = markTasks(record.taskIds, record.responses);
    const words = marks.filter((m) => m.item.kind === 'gap');
    const questions = marks.filter((m) => m.item.kind !== 'gap');
    add('words', record, correct(words), words.length, { marks: words });
    add('questions', record, correct(questions), questions.length, { marks: questions });
  }
  for (const record of oldestFirst(mocks)) {
    const mock = findMock(record.mockId);
    const { listening, writing, speaking } = record.done;
    if (!mock) continue;
    if (listening) {
      const marks = listeningMarks(listening.taskIds, listening.responses);
      for (const key of Object.keys(LISTENING_NAMES)) {
        const own = marks.filter((m) => m.task.task === key);
        add(key, record, correct(own), own.length, { marks: own });
      }
    }
    if (writing) {
      const marks = (mock.writing.sentences ?? []).map((s, i) => ({ pattern: s.pattern, correct: sentenceCorrect(s, writing.build?.[i]) }));
      add('build', record, marks.filter((m) => m.correct).length, marks.length, { marks });
      for (const key of EXAMINED.writing) if (record.reviews?.[key]) add(key, record, record.reviews[key].score, 5, { reviews: [record.reviews[key]] });
    }
    if (speaking && !speaking.skipped && Object.keys(speaking.clips ?? {}).length) {
      const { repeat, interview } = mock.speaking;
      const points = repeat && repeatPoints(record, mock);
      if (repeat && points !== null) {
        const said = repeat.sentences.map(([text], i) => ({ text, ...scoreRepeat(text, speaking.clips[`repeat${i + 1}`]?.transcript ?? '') }));
        add('repeat', record, points, said.length * 5, { said });
      }
      const reviews = EXAMINED.speaking.map((key) => record.reviews?.[key]);
      if (interview && reviews.every(Boolean)) add('interview', record, reviews.reduce((sum, r) => sum + r.score, 0), 20, { reviews, types: interview.types });
    }
  }
  return tasks;
}

/** Share of the points, in which each older result counts half as much as the one after it. */
export function recentShare(results) {
  let points = 0;
  let max = 0;
  [...results].reverse().forEach((r, age) => { points += r.points * 0.5 ** age; max += r.max * 0.5 ** age; });
  return max ? points / max : 0;
}

const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
const recent = (results, n = 3) => results.slice(-n);

/** What the results show about one task: { why, todo, extra link }. */
const FINDINGS = {
  words(results) {
    const missed = recent(results, 5).flatMap((r) => r.marks).filter((m) => !m.correct);
    const count = (kind) => missed.filter((m) => m.result === kind).length;
    const [spelling, blank, word] = ['spelling', 'blank', 'word'].map(count);
    const all = `Of your last ${missed.length} missed words`;
    if (spelling >= blank && spelling >= word) return { why: `${all}, ${spelling} were small spelling slips.`, todo: 'Practice 10 words a day in the spelling notebook, and keep 20 seconds for each paragraph to check the letters.', to: ['#/spelling', 'Spelling notebook'] };
    if (blank > word) return { why: `${all}, ${blank} were left empty.`, todo: 'Fill in the short grammar words first, move on after 3 minutes, and never leave a gap empty.', to: ['#/practice', 'Practice'] };
    return { why: `${all}, ${word} were a different word.`, todo: 'Read the whole sentence before you type, and decide first if you need a noun, a verb or an adjective.', to: ['#/practice', 'Practice'] };
  },
  questions(results) {
    const groups = bySkill(recent(results, 5).flatMap((r) => r.marks));
    const low = weakest(groups, 4) ?? weakest(groups, 1);
    return { why: `Your weakest type is ${SKILL_NAMES[low.key]}: ${low.correct} of ${low.total} correct.`, todo: 'Read its guide, then do one practice passage and find the sentence that proves each answer.', to: [`#/guides/${low.key}`, SKILL_NAMES[low.key]] };
  },
  respond: heard('respond', { why: 'You often chose a reply that does not fit the line you heard.', todo: 'Go back to your last report and play each mistake again. Say what the speaker wants before you look at the replies.' }),
  conversation: heard('conversation', { why: 'You missed what the speakers mean or decide.', todo: 'Play your mistakes again without the transcript, and write down the problem and the final decision.' }),
  announcement: heard('announcement', { why: 'You missed purposes or practical details.', todo: 'Play your mistakes again and note only three things: what changed, when, and what to do.' }),
  talk: heard('talk', { why: 'You missed ideas or examples in the talks.', todo: 'Play a talk again and make two columns, idea and example. Then answer its questions from your notes.' }),
  build(results) {
    const patterns = new Map();
    for (const { pattern, correct: right } of recent(results, 6).flatMap((r) => r.marks)) {
      const entry = patterns.get(pattern) ?? { pattern, right: 0, total: 0 };
      entry.total += 1;
      if (right) entry.right += 1;
      patterns.set(pattern, entry);
    }
    const low = [...patterns.values()].filter((p) => p.right < p.total).sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total)[0];
    const set = low.pattern !== 'other';
    return {
      why: `Your weakest pattern is “${PATTERN_NAMES[low.pattern]}”: ${low.right} of ${low.total} correct.`,
      todo: set ? 'Do the practice set for this pattern, and read the note after each sentence.' : 'Read the note under each wrong sentence in your report, and learn the patterns in the guide.',
      to: set ? [`#/writing/wb-${low.pattern}`, 'Practice this pattern'] : ['#/writing', 'Practice sentences'],
    };
  },
  repeat(results) {
    const said = recent(results).flatMap((r) => r.said);
    const mean = (list) => (list.length ? list.reduce((sum, x) => sum + x.score, 0) / list.length : null);
    const long = mean(said.filter((x) => x.text.split(' ').length >= 10));
    const short = mean(said.filter((x) => x.text.split(' ').length < 10));
    if (long !== null && short !== null && short - long >= 0.7) {
      return { why: `The long sentences are the problem: ${long.toFixed(1)} of 5 on average, and ${short.toFixed(1)} for the short ones.`, todo: 'Repeat sentences of 10 to 16 words every day, in groups of three to five words.', to: ['#/speaking/sr-long', 'Practice long sentences'] };
    }
    const wrong = said.flatMap((x) => x.steps.filter((s) => s.word !== s.said).map((s) => isSlip(s, wordsOf(x.text))));
    const slips = wrong.filter(Boolean).length;
    return slips * 2 >= wrong.length
      ? { why: `${slips} of your last ${wrong.length} differences were small words or endings, such as the, of, -s or -ed.`, todo: 'Repeat short sentences and aim for a perfect copy. Check every small word.', to: ['#/speaking/sr-facts', 'Practice short sentences'] }
      : { why: 'You lose whole words in short and long sentences alike.', todo: 'Listen for the meaning, see the scene, and repeat at once in groups of words.', to: ['#/speaking', 'Practice sentences'] };
  },
  email: (results) => ({ ...examined(results), to: ['#/writing', 'Practice emails'] }),
  discussion: (results) => ({ ...examined(results), to: ['#/writing', 'Practice posts'] }),
  interview(results) {
    const types = new Map();
    for (const { reviews, types: names } of recent(results)) reviews.forEach((r, i) => types.set(names[i], [...types.get(names[i]) ?? [], r.score]));
    const means = [...types].map(([type, scores]) => [type, scores.reduce((a, b) => a + b, 0) / scores.length]).sort((a, b) => a[1] - b[1]);
    const [low, best] = [means[0], means.at(-1)];
    const found = examined(results);
    return {
      ...found, to: ['#/speaking', 'Practice by type of question'],
      why: best[1] - low[1] >= 0.5 ? `Your lowest type of question is “${QUESTION_TYPES[low[0]]}”: ${low[1].toFixed(1)} of 5 on average. ${found.why}` : found.why,
    };
  },
};

/** Names the weakest type of question in a Listening task, once there are at least two of that type. */
function heard(task, fallback) {
  return (results) => {
    const kinds = new Map();
    for (const { task: from, question, correct: right } of recent(results, 5).flatMap((r) => r.marks)) {
      const kind = kindOf(from, question);
      const entry = kinds.get(kind) ?? { kind, right: 0, total: 0 };
      entry.total += 1;
      if (right) entry.right += 1;
      kinds.set(kind, entry);
    }
    const low = [...kinds.values()].filter((k) => k.right < k.total && k.total > 1).sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total)[0];
    if (!low) return { ...fallback, to: ['#/listening', 'Practice listening'] };
    const set = setFor(task, low.kind);
    return {
      ...fallback, why: `Your weakest type is “${KIND_NAMES[low.kind]}”: ${low.right} of ${low.total} correct.`,
      to: set ? [`#/listening/${set}`, 'Practice this type'] : ['#/listening', 'Practice with short talks'],
    };
  };
}

function examined(results) {
  const reviews = recent(results).flatMap((r) => r.reviews);
  const levels = new Map();
  for (const { name, level } of reviews.flatMap((r) => r.criteria)) {
    const entry = levels.get(name) ?? { name, weak: 0, adequate: 0 };
    if (level === 'weak') entry.weak += 1;
    if (level === 'adequate') entry.adequate += 1;
    levels.set(name, entry);
  }
  const [low] = [...levels.values()].sort((a, b) => b.weak * 2 + b.adequate - (a.weak * 2 + a.adequate));
  const lowest = [...results.at(-1).reviews].sort((a, b) => a.score - b.score)[0];
  const often = low && (low.weak || low.adequate);
  return {
    why: often ? `The examiner’s main concern is “${low.name}”: ${low.weak ? `weak ${times(low.weak)}` : `only adequate ${times(low.adequate)}`} in your last ${reviews.length === 1 ? 'answer' : `${reviews.length} answers`}.` : lowest.reason,
    todo: lowest.next || 'Read the guide and compare the two sample answers.',
  };
}

/** The tasks where most points of the 120 are still open, with a reason and a next step. */
function focusOn(tasks, limit = 3) {
  return Object.entries(tasks)
    .filter(([, results]) => results.reduce((sum, r) => sum + r.max, 0) >= MIN_POINTS)
    .map(([key, results]) => ({ key, ...TASKS[key], results, share: recentShare(results), open: TASKS[key].worth * (1 - recentShare(results)) }))
    .filter((t) => t.open >= 0.75)
    .sort((a, b) => b.open - a.open)
    .slice(0, limit)
    .map((t) => ({ ...t, ...FINDINGS[t.key](t.results) }));
}

/** Scores from 0 to 30 for each section, oldest first. Untimed practice is not a score. */
function sectionScores(history, mocks) {
  const sections = { reading: [], listening: [], writing: [], speaking: [] };
  const seen = new Set();
  const add = (section, record, form, scaled, band, href) => {
    const key = `${section}/${form}`;
    sections[section].push({ at: record.finishedAt, title: record.title, scaled, band, href, again: seen.has(key) });
    seen.add(key);
  };
  for (const record of oldestFirst(history).filter((r) => r.mode === 'timed')) {
    const marks = markTasks(record.taskIds, record.responses);
    const { scaled, band } = estimate(correct(marks), marks.length);
    add('reading', record, record.formId, scaled, band, `#/results/${record.id}`);
  }
  for (const record of oldestFirst(mocks).filter((r) => findMock(r.mockId))) {
    for (const score of scoreMock(record, findMock(record.mockId))) {
      if (!score.waiting && score.section !== 'reading') add(score.section, record, record.mockId, score.scaled, score.band, `#/mock/${record.id}`);
    }
  }
  return sections;
}

/** The examiner's corrections, newest first, each one once with the number of times it came up. */
function corrections(mocks) {
  const found = new Map();
  for (const record of oldestFirst(mocks).reverse()) {
    for (const review of Object.values(record.reviews ?? {})) {
      for (const c of review.corrections ?? []) {
        const key = `${c.original}>${c.corrected}`.toLowerCase();
        if (found.has(key)) found.get(key).count += 1;
        else found.set(key, { ...c, count: 1 });
      }
    }
  }
  return [...found.values()].sort((a, b) => b.count - a.count);
}

export function progressOf(history, mocks) {
  const tasks = collect(history, mocks);
  const totals = oldestFirst(mocks).filter((r) => findMock(r.mockId))
    .map((r) => ({ at: r.finishedAt, id: r.id, ...overall(scoreMock(r, findMock(r.mockId))) })).filter((t) => t.total !== undefined);
  return {
    tasks: Object.entries(tasks).filter(([, results]) => results.length).map(([key, results]) => ({ key, ...TASKS[key], results })),
    focus: focusOn(tasks), sections: sectionScores(history, mocks), totals, corrections: corrections(mocks),
  };
}
