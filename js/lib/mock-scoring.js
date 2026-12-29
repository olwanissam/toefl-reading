// Scores for all four sections. The tables are ETS's (Updated TOEFL iBT Test Overview, tables 1 and 3).
// Raw points: Reading and Listening 0-30, Writing 0-20 (10 sentences, two texts of 5),
// Speaking 0-55 (11 answers of 5). ETS does not publish the step from raw points to the 0-30 scale,
// so this uses the share of the points. That is an estimate.
import { listeningMarks } from './mock-session.js';
import { bandFor as readingBand, estimate, markTasks } from './scoring.js';
import { scoreRepeat } from './repeat.js';

// Lowest 0-30 score in each band.
const LOWEST = {
  listening: [[6, 28], [5.5, 26], [5, 22], [4.5, 20], [4, 17], [3.5, 13], [3, 9], [2.5, 6], [2, 4], [1.5, 2], [1, 0]],
  writing: [[6, 29], [5.5, 27], [5, 24], [4.5, 21], [4, 17], [3.5, 15], [3, 13], [2.5, 11], [2, 7], [1.5, 3], [1, 0]],
  speaking: [[6, 28], [5.5, 27], [5, 25], [4.5, 23], [4, 20], [3.5, 18], [3, 16], [2.5, 13], [2, 10], [1.5, 5], [1, 0]],
};
export const bandOf = (section, scaled) =>
  (section === 'reading' ? readingBand(scaled) : LOWEST[section].find(([, low]) => scaled >= low)[0]);
export const cefr = (band) => (band >= 6 ? 'C2' : band >= 5 ? 'C1' : band >= 4 ? 'B2' : band >= 3 ? 'B1' : band >= 2 ? 'A2' : 'A1');

const result = (section, points, max) => {
  const scaled = Math.round((points / max) * 30);
  return { section, points, max, scaled, band: bandOf(section, scaled) };
};

export const sentenceOf = (item, answer) => (answer ?? []).map((i) => (i === item.chips.length ? item.extra : item.chips[i]));
/** All or nothing, as ETS marks it: every slot filled, in the right order. */
export const sentenceCorrect = (item, answer) => sentenceOf(item, answer).join(' ') === item.chips.join(' ');

/** The answers that the examiner has to mark. */
export const EXAMINED = {
  writing: ['email', 'discussion'],
  speaking: ['interview1', 'interview2', 'interview3', 'interview4'],
};

/** The answers of a record that still have no mark. */
export const reviewsDue = (record, mock) => record.sections
  .flatMap((s) => (record.done[s] && !record.done[s].skipped ? EXAMINED[s] ?? [] : []))
  .filter((key) => !record.reviews?.[key] && (key.startsWith('interview') ? mock.speaking.interview : mock.writing[key]));

/** A whole sentence as text, with a capital letter and correct spacing. */
export function fullSentence({ before, after }, words) {
  const text = [before, ...words].filter(Boolean).join(' ') + (/^\w/.test(after) ? ' ' : '') + after;
  return text[0].toUpperCase() + text.slice(1);
}

const spoken = (clip) => clip?.transcript !== undefined;

/** One entry per section taken: a result, or { section, waiting } when something is not marked yet. */
export function scoreMock(record, mock) {
  if (mock.practice) return [{ section: record.sections[0], waiting: 'Practice' }];
  return record.sections.map((section) => {
    const data = record.done[section];
    if (!data) return { section, waiting: 'Not taken' };
    if (section === 'reading') {
      const marks = markTasks(data.taskIds, data.responses);
      const correct = marks.filter((m) => m.correct).length;
      const { scaled, band } = estimate(correct, marks.length);
      return { section, points: correct, max: marks.length, scaled, band };
    }
    if (section === 'listening') {
      const marks = listeningMarks(data.taskIds, data.responses);
      return result(section, marks.filter((m) => m.correct).length, marks.length);
    }
    const reviews = EXAMINED[section].map((key) => record.reviews?.[key]);
    if (section === 'speaking' && (data.skipped || !Object.keys(data.clips ?? {}).length)) return { section, waiting: 'No recordings' };
    if (reviews.some((r) => !r)) return { section, waiting: 'Waiting for the examiner' };
    const examined = reviews.reduce((sum, r) => sum + r.score, 0);
    if (section === 'writing') {
      const built = mock.writing.sentences.filter((item, i) => sentenceCorrect(item, data.build?.[i])).length;
      return result(section, built + examined, 20);
    }
    const repeats = mock.speaking.repeat.sentences.map(([text], i) => {
      const clip = data.clips[`repeat${i + 1}`];
      return clip && !spoken(clip) ? null : scoreRepeat(text, clip?.transcript ?? '').score;
    });
    if (repeats.includes(null)) return { section, waiting: 'Waiting for the transcripts' };
    return result(section, repeats.reduce((a, b) => a + b, 0) + examined, 55);
  });
}

/** Overall band and 0-120 total. Only given when all four sections have a score. */
export function overall(scores) {
  if (scores.length < 4 || scores.some((s) => s.waiting)) return null;
  const mean = scores.reduce((sum, s) => sum + s.band, 0) / 4;
  return { band: Math.round(mean * 2) / 2, total: scores.reduce((sum, s) => sum + s.scaled, 0) };
}

/** The points for the sentences to repeat, or null while a recording is not text yet. */
export function repeatPoints(record, mock) {
  const clips = mock.speaking.repeat.sentences.map((_, i) => record.done.speaking.clips?.[`repeat${i + 1}`]);
  if (clips.some((clip) => clip && !spoken(clip))) return null;
  return mock.speaking.repeat.sentences.reduce((sum, [text], i) => sum + scoreRepeat(text, clips[i]?.transcript ?? '').score, 0);
}

/** The latest result of a single test or practice set in a few words, or null. */
export function lastResult(mock, records) {
  const record = records.find((r) => r.mockId === mock.id);
  if (!record) return null;
  if (!mock.practice) {
    const [score] = scoreMock(record, mock);
    return score.waiting ? 'done, not marked yet' : `${score.scaled} / 30`;
  }
  const { listening, writing, speaking } = mock;
  if (listening) {
    const marks = listeningMarks(record.done.listening.taskIds, record.done.listening.responses);
    return `${marks.filter((m) => m.correct).length} of ${marks.length} correct`;
  }
  if (writing?.sentences) return `${writing.sentences.filter((s, i) => sentenceCorrect(s, record.done.writing.build[i])).length} of ${writing.sentences.length} correct`;
  if (speaking?.repeat) return `${repeatPoints(record, mock) ?? '–'} of ${speaking.repeat.sentences.length * 5} points`;
  if (record.done.speaking?.skipped) return 'skipped';
  if (reviewsDue(record, mock).length) return 'done, not marked yet';
  const scores = Object.values(record.reviews).map((r) => r.score);
  return `${scores.reduce((a, b) => a + b, 0)} / ${scores.length * 5}`;
}
