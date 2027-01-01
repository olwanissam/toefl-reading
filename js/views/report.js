// The result of a mock. Opening it turns the recordings into text, then sends the two texts and
// the interview answers to the examiner. Anything that fails can be tried again from here.
import { clock, h, link, percent } from '../lib/dom.js';
import { SOURCES } from '../lib/format.js';
import { displayOrder } from '../lib/options.js';
import { markTasks } from '../lib/scoring.js';
import { audioFor, findMock, LISTENING_NAMES } from '../content/mock/index.js';
import { listeningMarks, SECTION_NAMES } from '../lib/mock-session.js';
import { cefr, EXAMINED, fullSentence, overall, repeatPoints, reviewsDue as due, scoreMock, sentenceCorrect, sentenceOf } from '../lib/mock-scoring.js';
import { scoreRepeat } from '../lib/repeat.js';
import { countWords, examine, examinerKey, pacePerMinute } from '../lib/examiner.js';
import { findMockRecord, updateMock } from '../lib/mock-store.js';
import { loadClip, transcribe } from '../lib/speech.js';
import { examinerCard } from './setup.js';
import { discussionTask, emailTask } from './writing.js';
import { homeOf } from './mock.js';
import { QUESTION_TYPES } from '../content/speaking/patterns.js';

/** What was said, with the differences marked. */
export const repeatSteps = (steps) => steps.flatMap((s) => [s.word === s.said ? s.word : [s.word && h('del', {}, s.word), s.word && s.said && ' ', s.said && h('ins', {}, s.said)], ' ']);

const show = (band) => band.toFixed(1).replace('.0', '');
const outside = ([name, url]) => h('a', { href: url, target: '_blank', rel: 'noopener' }, name);

export function mockSummary(record) {
  const total = overall(scoreMock(record, findMock(record.mockId)));
  return total ? `band ${show(total.band)}, ${total.total} out of 120 (estimated)` : 'not fully marked yet';
}

export function mockTable(records) {
  const names = ['reading', 'listening', 'writing', 'speaking'];
  return h('div', { class: 'scroll-x' }, h('table', {},
    h('thead', {}, h('tr', {}, ['Date', 'Test', ...names.map((n) => SECTION_NAMES[n]), 'Overall'].map((t) => h('th', { scope: 'col' }, t)))),
    h('tbody', {}, records.map((record) => {
      const scores = scoreMock(record, findMock(record.mockId));
      const total = overall(scores);
      return h('tr', {}, h('td', {}, new Date(record.finishedAt).toLocaleDateString()), h('td', {}, link(`#/mock/${record.id}`, record.title)),
        names.map((n) => { const s = scores.find((x) => x.section === n); return h('td', {}, !s ? '–' : s.waiting ? 'not marked' : `${s.scaled} / 30`); }),
        h('td', {}, total ? `${total.total} / 120` : '–'));
    }))));
}

const reviewsDue = (record) => due(record, findMock(record.mockId));
const spokenKeys = (record) => Object.keys(record.done.speaking?.clips ?? {});
const unheard = (record) => spokenKeys(record).filter((key) => record.done.speaking.clips[key].transcript === undefined);
const dataFor = (record, key) => (key.startsWith('interview') ? record.done.speaking : record.done.writing);

export function reportView(id) {
  const found = findMockRecord(id);
  if (!found) return { title: 'Result', el: h('div', { class: 'page' }, h('h1', {}, 'Result not found'), h('p', {}, 'It may have been deleted. ', link('#/history', 'See your history'), '.')) };
  let record = found;
  const mock = findMock(record.mockId);
  const urls = [];
  let gone = false;
  let busy = false;
  const problems = new Map();
  const status = h('div', { class: 'stack', role: 'status' });
  const top = h('div', { class: 'stack' });
  const blocks = new Map(); // key: { el, draw }

  const block = (key, draw) => {
    const el = h('div', { class: 'stack' });
    blocks.set(key, () => el.replaceChildren(...[draw()].flat(Infinity).filter(Boolean)));
    blocks.get(key)();
    return el;
  };
  function update(change, ...keys) {
    record = updateMock(id, change) ?? record;
    if (gone) return;
    drawTop();
    for (const key of keys) blocks.get(key)?.();
  }

  // Marking

  async function hear() {
    for (const key of unheard(record)) {
      if (gone) return;
      const total = spokenKeys(record).length;
      say(`Turning your recordings into text: ${total - unheard(record).length + 1} of ${total}. This happens on your computer and can take a few minutes.`);
      try {
        const blob = await loadClip(`${id}/${key}`);
        const result = !blob ? { transcript: '', lost: true } : await transcribe(blob, (share) => say(`Downloading the speech recognizer: ${Math.min(100, Math.round(share * 100))}%`));
        problems.delete('speech');
        update((r) => Object.assign(r.done.speaking.clips[key], result), key);
      } catch (error) {
        problems.set('speech', `Speech to text did not work. ${error.message}`);
        return;
      }
    }
  }

  async function mark() {
    const ready = reviewsDue(record).filter((key) => !key.startsWith('interview') || !record.done.speaking.clips?.[key] || record.done.speaking.clips[key].transcript !== undefined);
    if (!ready.length || !examinerKey()) return;
    say(`The examiner is marking ${ready.length === 1 ? 'one answer' : `${ready.length} answers`}. This takes up to a minute.`);
    problems.delete('examiner');
    await Promise.all(ready.map(async (key) => {
      try {
        const review = await examine(key, mock, dataFor(record, key));
        update((r) => { r.reviews[key] = review; }, key);
      } catch (error) {
        problems.set('examiner', error.message);
      }
    }));
  }

  async function process() {
    if (busy || gone) return;
    busy = true;
    try {
      // The two texts can be marked while the recordings are turned into text.
      await Promise.all([hear(), mark()]);
      await mark();
    } finally {
      busy = false;
      if (!gone) { drawTop(); say(); }
    }
  }

  function say(text) {
    if (gone) return;
    if (text) { status.replaceChildren(h('p', { class: 'card focus' }, text)); return; }
    const open = unheard(record).length || reviewsDue(record).length;
    status.replaceChildren(...[
      ...[...problems.values()].map((p) => h('p', { class: 'card problem' }, p)),
      open && !examinerKey() && reviewsDue(record).length && examinerCard(process),
      open && (examinerKey() || unheard(record).length) && h('button', { type: 'button', class: 'button', onclick: process }, 'Mark the remaining answers'),
    ].filter(Boolean));
  }

  // Overview

  function taskShares() {
    const rows = [];
    const add = (name, points, max, target, guide) => rows.push({ name, points, max, target, guide });
    const { reading, listening, writing, speaking } = record.done;
    if (reading) {
      const marks = markTasks(reading.taskIds, reading.responses);
      const words = marks.filter((m) => m.item.kind === 'gap');
      const rest = marks.filter((m) => m.item.kind !== 'gap');
      add('Complete the Words', words.filter((m) => m.correct).length, words.length, 'reading', 'words');
      add('Reading questions', rest.filter((m) => m.correct).length, rest.length, 'reading', 'reading');
    }
    if (listening) {
      const marks = listeningMarks(listening.taskIds, listening.responses);
      for (const [task, name] of Object.entries(LISTENING_NAMES)) {
        const own = marks.filter((m) => m.task.task === task);
        add(name, own.filter((m) => m.correct).length, own.length, 'listening', task);
      }
    }
    if (writing) {
      const { sentences } = mock.writing;
      if (sentences) add('Build a Sentence', sentences.filter((s, i) => sentenceCorrect(s, writing.build[i])).length, sentences.length, 'writing', 'build');
      if (record.reviews.email) add('Write an Email', record.reviews.email.score, 5, 'writing', 'email');
      if (record.reviews.discussion) add('Write for an Academic Discussion', record.reviews.discussion.score, 5, 'writing', 'discussion');
    }
    if (speaking && !speaking.skipped && !unheard(record).length && spokenKeys(record).length) {
      const { repeat, interview } = mock.speaking;
      if (repeat) add('Listen and Repeat', repeatPoints(record, mock), repeat.sentences.length * 5, 'speaking', 'repeat');
      const marks = EXAMINED.speaking.map((k) => record.reviews[k]?.score);
      if (interview && !marks.includes(undefined)) add('Take an Interview', marks.reduce((a, b) => a + b, 0), 20, 'speaking', 'interview');
    }
    return rows.sort((a, b) => a.points / a.max - b.points / b.max);
  }

  function drawTop() {
    if (gone) return;
    const scores = scoreMock(record, mock);
    const total = overall(scores);
    const rows = taskShares();
    top.replaceChildren(...[
      record.sections.length === 4 && h('dl', { class: 'scores' },
        h('div', {}, h('dt', {}, 'Estimated overall band'), h('dd', {}, total ? show(total.band) : '–', h('small', {}, ' / 6'))),
        h('div', {}, h('dt', {}, 'Estimated total'), h('dd', {}, total ? String(total.total) : '–', h('small', {}, ' / 120'))),
        h('div', {}, h('dt', {}, 'CEFR level'), h('dd', {}, total ? cefr(total.band) : '–'))),
      !mock.practice && h('div', { class: 'scroll-x' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Section', 'Band', '0–30', 'CEFR', 'Points', 'Time used'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, scores.map((s) => h('tr', {}, h('th', { scope: 'row' }, h('button', { type: 'button', class: 'text-button', onclick: () => goTo(s.section) }, SECTION_NAMES[s.section])),
          s.waiting ? h('td', { colspan: '4' }, s.waiting) : [show(s.band), s.scaled, cefr(s.band), `${s.points} / ${s.max}`].map((v) => h('td', {}, String(v))),
          h('td', {}, record.done[s.section]?.timeUsed ? clock(record.done[s.section].timeUsed, Math.round) : '–')))))),
      rows.length > 0 && h('h2', {}, mock.practice ? 'Result' : 'By task, weakest first'),
      h('ul', { class: 'skills' }, rows.map((r, i) => h('li', { class: !mock.practice && i === 0 && r.points < r.max ? 'weak' : '' },
        h('span', { class: 'skill-name' }, h('button', { type: 'button', class: 'text-button', onclick: () => goTo(r.target) }, r.name), !mock.practice && i === 0 && r.points < r.max && [h('span', { class: 'badge warn' }, 'Focus here'), ' ', link(`#/guides/${r.guide}`, 'Read the guide')]),
        h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${percent(r.points, r.max)}%` })),
        h('span', { class: 'share' }, `${r.points} of ${r.max}`)))),
      !mock.practice && h('details', {}, h('summary', {}, 'How the scores are estimated'),
        h('p', {}, 'Points are counted as ETS counts them: 1 for each Reading, Listening and sentence item, and 0 to 5 for each text and spoken answer. ETS does not publish how points become a score from 0 to 30, because that depends on how hard each test is. Here it is the share of points times 30. Bands come from the ETS table, and the overall band is the average of the four, rounded to the nearest half.'),
        h('p', {}, 'The examiner follows the ETS scoring guides, but it is not the ETS scoring engine, and a mark can be one point off. It reads a transcript of your speech, so it cannot judge pronunciation or intonation, which count in the real test. If the software often misunderstands you, treat that as a hint about clarity.'),
        h('p', {}, 'Source: ', outside(SOURCES.overview), ', tables 1 to 3.')),
    ].filter(Boolean));
  }

  // Details

  function reviewOf(key) {
    const review = record.reviews[key];
    if (!review) return h('p', { class: 'note' }, 'Not marked yet.');
    return [
      h('p', { class: 'mark-line' }, h('b', { class: 'mark' }, `${review.score} / 5`), ' ', review.reason),
      review.next && h('p', { class: 'next' }, h('b', {}, 'Next time: '), review.next),
      review.criteria.length > 0 && h('ul', { class: 'criteria' }, review.criteria.map((c) => h('li', {}, h('span', { class: `badge ${c.level}` }, c.level), h('span', {}, h('b', {}, `${c.name}: `), c.comment)))),
      review.corrections.length > 0 && h('div', { class: 'scroll-x' }, h('table', {}, h('thead', {}, h('tr', {}, ['You used', 'Better', 'Why'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, review.corrections.map((c) => h('tr', {}, h('td', {}, h('del', {}, c.original)), h('td', {}, h('ins', {}, c.corrected)), h('td', {}, c.why)))))),
      review.improved && h('details', {}, h('summary', {}, 'Your answer at level 5'), h('p', { class: 'note' }, 'Details in [square brackets] are invented. Replace them with your own.'), h('p', { class: 'text' }, review.improved)),
      examinerKey() && h('button', { type: 'button', class: 'text-button', onclick: () => { update((r) => { delete r.reviews[key]; }, key); process(); } }, 'Mark this again'),
    ];
  }

  const sound = (key) => {
    const host = h('div', {});
    const button = h('button', {
      type: 'button', class: 'button quiet', onclick: async () => {
        const blob = await loadClip(`${id}/${key}`).catch(() => null);
        if (!blob) { host.replaceChildren(h('p', { class: 'note' }, 'The recording is no longer in this browser.')); return; }
        const url = URL.createObjectURL(blob);
        urls.push(url);
        const player = h('audio', { controls: true, src: url });
        host.replaceChildren(player);
        player.play().catch(() => {});
      },
    }, 'Play your answer');
    host.append(button);
    return host;
  };

  const lostNote = (key) => record.done.speaking.clips[key].lost && !record.done.speaking.clips[key].transcript
    && h('p', { class: 'card problem' }, 'This recording has no sound in it, so it counts as 0. The microphone may have sent nothing, or the answer was ended at once. If you did answer, open “Write what I said” below.');
  function fixTranscript(key) {
    const box = h('textarea', { class: 'answer short', 'aria-label': 'What you said', value: record.done.speaking.clips[key].transcript, spellcheck: 'false' });
    return h('details', {}, h('summary', {}, record.done.speaking.clips[key].lost ? 'Write what I said' : 'The software misheard me'),
      h('p', { class: 'note' }, record.done.speaking.clips[key].lost ? 'Write exactly what you said, including any mistakes.' : 'Listen to your answer, then write exactly what you said, including any mistakes.'), box,
      h('button', { type: 'button', class: 'button quiet', onclick: () => { update((r) => { r.done.speaking.clips[key].transcript = box.value.trim(); delete r.reviews[key]; }, key); process(); } }, 'Use this text'));
  }

  function listeningDetail() {
    const { taskIds, responses, route } = record.done.listening;
    const marks = listeningMarks(taskIds, responses);
    const list = h('div', { class: 'stack' });
    const draw = (only) => {
      const tasks = [...new Set(marks.filter((m) => !only || !m.correct).map((m) => m.task))];
      list.replaceChildren(...(tasks.length ? tasks.map((task) => h('article', { class: 'review-task' },
        h('h4', {}, task.title ?? task.lines[0][1], h('span', { class: 'task-name' }, ` ${LISTENING_NAMES[task.task]}`)),
        h('audio', { controls: true, preload: 'none', src: audioFor.task(task.id) }),
        task.title && h('details', {}, h('summary', {}, 'Show the transcript'), task.lines.map(([, text]) => h('p', {}, text))),
        marks.filter((m) => m.task === task && (!only || !m.correct)).map((m) => h('div', { class: 'review-item' },
          h('p', {}, h('b', {}, m.question.stem), ' ', h('span', { class: `badge ${m.correct ? 'strong' : 'weak'}` }, m.correct ? 'Correct' : m.response === undefined ? 'No answer' : 'Wrong')),
          h('ul', { class: 'choices' }, displayOrder(m.question).map((o) => h('li', { class: o === m.question.correct ? 'right' : o === m.response ? 'wrong' : '' }, m.question.options[o],
            h('span', { class: 'task-name' }, o === m.question.correct ? ' (correct answer)' : o === m.response ? ' (your answer)' : '')))),
          h('p', { class: 'note' }, m.question.why))))) : [h('p', {}, 'No mistakes. Well done.')]));
    };
    draw(true);
    return [route && h('p', {}, `Stage 2 was the ${route === 'upper' ? 'harder' : 'easier'} one.${route === 'lower' ? ' In the real test, that usually limits how high the score can go, so read this estimate as optimistic.' : ''}`),
      h('label', {}, h('input', { type: 'checkbox', checked: true, onchange: (e) => draw(e.target.checked) }), ' Mistakes only'), list];
  }

  function writingDetail() {
    const { build, email, discussion } = record.done.writing;
    const { sentences } = mock.writing;
    return [
      sentences && [h('h3', {}, 'Build a Sentence'),
      h('ol', { class: 'built' }, sentences.map((s, i) => {
        const right = sentenceCorrect(s, build[i]);
        const full = (words) => fullSentence(s, words);
        const own = sentenceOf(s, (build[i] ?? []).filter((v) => v !== null));
        return h('li', {}, h('p', { class: 'task-name' }, s.context), h('p', {}, h('ins', {}, full(s.chips)), ' ', h('span', { class: `badge ${right ? 'strong' : 'weak'}` }, right ? 'Correct' : 'Wrong')),
          !right && h('p', {}, 'You built: ', own.length ? h('del', {}, full(own)) : 'nothing'), !right && h('p', { class: 'note' }, s.note, s.extra && ` The spare word was “${s.extra}”.`));
      }))],
      mock.writing.email && [h('h3', {}, 'Write an Email'),
      h('details', {}, h('summary', {}, 'Show the task'), emailTask(mock.writing.email)),
      h('p', { class: 'text own' }, email || 'You did not write anything.'), h('p', { class: 'task-name' }, `${countWords(email)} words`),
      block('email', () => reviewOf('email'))],
      mock.writing.discussion && [h('h3', {}, 'Write for an Academic Discussion'),
      h('details', {}, h('summary', {}, 'Show the task'), discussionTask(mock.writing.discussion)),
      h('p', { class: 'text own' }, discussion || 'You did not write anything.'), h('p', { class: 'task-name' }, `${countWords(discussion)} words`),
      block('discussion', () => reviewOf('discussion'))],
    ];
  }

  function speakingDetail() {
    if (record.done.speaking.skipped) return h('p', {}, 'You skipped this section.');
    const clip = (key) => record.done.speaking.clips[key];
    return [
      mock.speaking.repeat && [h('h3', {}, 'Listen and Repeat'),
      h('p', { class: 'note' }, 'Marked by comparing words. Missing or changed words are struck through, and added words are underlined.'),
      h('ol', { class: 'built' }, mock.speaking.repeat.sentences.map(([text], i) => {
        const key = `repeat${i + 1}`;
        return h('li', {}, block(key, () => {
          if (!clip(key)) return [h('p', {}, text), h('p', { class: 'note' }, 'No recording: 0 of 5.')];
          if (clip(key).transcript === undefined) return [h('p', {}, text), h('p', { class: 'note' }, 'Not marked yet.'), sound(key)];
          const { score, steps } = scoreRepeat(text, clip(key).transcript);
          return [h('p', {}, h('b', { class: 'mark' }, `${score} / 5`), ' ', text),
            lostNote(key) || (score < 5 && h('p', {}, 'You: ', repeatSteps(steps))),
            !clip(key).lost && sound(key), score < 5 && fixTranscript(key)];
        }));
      }))],
      mock.speaking.interview && [h('h3', {}, 'Take an Interview'),
      mock.speaking.interview.questions.map((question, i) => {
        const key = `interview${i + 1}`;
        return h('article', { class: 'review-task' }, h('h4', {}, `Question ${i + 1}`, h('span', { class: 'task-name' }, ` ${QUESTION_TYPES[mock.speaking.interview.types[i]]}`)), h('p', {}, question), block(key, () => {
          if (!clip(key)) return [h('p', { class: 'note' }, 'No recording.'), reviewOf(key)];
          const { transcript, pace } = clip(key);
          if (transcript === undefined) return [sound(key), h('p', { class: 'note' }, 'Not turned into text yet.')];
          return [!clip(key).lost && sound(key), lostNote(key) || h('p', { class: 'text own' }, transcript || 'No speech was heard.'),
            transcript && pace && h('p', { class: 'task-name' }, `${countWords(transcript)} words, ${pacePerMinute(transcript, pace)} a minute. You spoke for ${Math.round(pace.speech)} of 45 seconds, with ${pace.pauses} ${pace.pauses === 1 ? 'pause' : 'pauses'} of a second or more.`),
            fixTranscript(key), reviewOf(key)];
        }));
      })],
    ];
  }

  const DETAILS = {
    reading: () => h('p', {}, link(`#/results/${record.done.reading.recordId}`, 'See every Reading answer with explanations'), '.'),
    listening: listeningDetail, writing: writingDetail, speaking: speakingDetail,
  };
  const sections = new Map(record.sections.filter((s) => record.done[s]).map((s) => [s, h('details', { class: 'section', open: record.sections.length === 1 },
    h('summary', {}, h('h2', {}, SECTION_NAMES[s])), h('div', { class: 'stack' }, DETAILS[s]()))]));
  function goTo(name) {
    const target = sections.get(name);
    if (!target) return;
    target.open = true;
    target.scrollIntoView({ block: 'start' });
    target.querySelector('summary').focus({ preventScroll: true });
  }

  drawTop();
  say();
  const el = h('div', { class: 'page' },
    h('p', { class: 'task-name' }, `${mock.practice ? `${SECTION_NAMES[record.sections[0]]} practice` : record.sections.length === 4 ? 'Full mock' : `${record.sections.map((s) => SECTION_NAMES[s]).join(', ')} only`}, ${new Date(record.finishedAt).toLocaleString()}`),
    h('h1', {}, record.title), status, top, h('h2', {}, 'Answers and feedback'), [...sections.values()],
    h('p', { class: 'row' }, link('#/history', 'See your progress', 'button quiet'), link(homeOf(mock), { '#/mock': 'Back to the mock tests', '#/listening': 'Back to Listening', '#/writing': 'Back to Writing', '#/speaking': 'Back to Speaking' }[homeOf(mock)], 'button')));
  if (unheard(record).length || (reviewsDue(record).length && examinerKey())) process();
  return { title: 'Mock result', el, dispose: () => { gone = true; urls.forEach((u) => URL.revokeObjectURL(u)); } };
}
