import { clock, h, link, percent } from '../lib/dom.js';
import { findRecord } from '../lib/store.js';
import { MODULE_1_MS, MODULE_2_MS, SOURCES } from '../lib/format.js';
import { bySkill, estimate, markTasks, weakestOf } from '../lib/scoring.js';
import { SKILL_NAMES, TASK_NAMES, tasksOf } from '../content/index.js';
import { READING_SETS } from '../content/reading-types.js';
import { gapReview, optionList } from './feedback.js';
import { passageBody } from './document.js';

const GUIDE_FOR = (skill) => `#/guides/${skill}`;

export function skillTable(groups, weak) {
  const sorted = [...groups].sort((a, b) => a.correct / a.total - b.correct / b.total);
  return h('ul', { class: 'skills' }, sorted.map((g) => {
    const share = percent(g.correct, g.total);
    return h('li', { class: g.key === weak?.key ? 'weak' : '' },
      h('span', { class: 'skill-name' }, link(GUIDE_FOR(g.key), SKILL_NAMES[g.key]), g.key === weak?.key && h('span', { class: 'badge warn' }, 'Focus here')),
      h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${share}%` })),
      h('span', { class: 'share' }, `${g.correct} of ${g.total}`));
  }));
}

function review(record, marks, onlyMistakes) {
  let number = 0;
  return tasksOf(record.taskIds).map((task) => {
    const own = marks.filter((m) => m.item.task === task).map((m) => ({ ...m, number: ++number }));
    const shown = own.filter((m) => !onlyMistakes || !m.correct);
    if (!shown.length) return null;
    return h('section', { class: 'review-task' },
      h('h3', {}, task.title, h('span', { class: 'task-name' }, TASK_NAMES[task.task])),
      task.task === 'words'
        ? gapReview(task, own, onlyMistakes)
        : [h('details', {}, h('summary', {}, 'Show the text'), passageBody(task, task.questions.find((q) => q.skill === 'insert'))),
          shown.map((m) => h('article', { class: 'review-item' },
            h('p', { class: 'task-name' }, `Question ${m.number}, ${SKILL_NAMES[m.item.skill]}`),
            h('h4', {}, m.item.question.stem),
            m.item.question.sentence && h('blockquote', {}, m.item.question.sentence),
            optionList(m.item.question, m.response)))]);
  });
}

export function resultsView(id) {
  const record = findRecord(id);
  if (!record) {
    return { title: 'Result', el: h('div', { class: 'page' }, h('h1', {}, 'Result not found'), h('p', {}, 'It may have been deleted. ', link('#/history', 'See your history'), '.')) };
  }
  const marks = markTasks(record.taskIds, record.responses);
  const correct = marks.filter((m) => m.correct).length;
  const { scaled, band } = estimate(correct, marks.length);
  const groups = bySkill(marks);
  const weak = weakestOf(record, marks);
  const slips = marks.filter((m) => m.result === 'spelling').length;
  const gaps = marks.filter((m) => m.item.kind === 'gap');
  const missed = gaps.filter((m) => !m.correct).length;
  const timed = record.mode === 'timed';
  const toReading = timed || READING_SETS.some((set) => set.tasks[0].id === record.taskIds[0]);

  const list = h('div', {});
  const showList = (only) => {
    const items = review(record, marks, only).filter(Boolean);
    list.replaceChildren(...(items.length ? items : [h('p', {}, 'No mistakes. Well done.')]));
  };
  showList(false);

  const el = h('div', { class: 'page' },
    h('p', { class: 'task-name' }, `${timed ? 'Timed test' : 'Untimed practice'}, ${new Date(record.finishedAt).toLocaleString()}`),
    h('h1', {}, record.title),
    h('dl', { class: 'scores' },
      h('div', {}, h('dt', {}, 'Raw score'), h('dd', {}, `${correct}`, h('small', {}, ` / ${marks.length}`))),
      h('div', {}, h('dt', {}, 'Estimated Reading score'), h('dd', {}, `${scaled}`, h('small', {}, ' / 30'))),
      h('div', {}, h('dt', {}, 'Estimated band'), h('dd', {}, band.toFixed(1).replace('.0', ''), h('small', {}, ' / 6'))),
      h('div', {}, h('dt', {}, 'Time used'), h('dd', {}, clock(record.timeUsed, Math.round), timed && h('small', {}, ` / ${clock(MODULE_1_MS + MODULE_2_MS)}`)))),
    marks.length < 20 && h('p', { class: 'note' }, `This set has only ${marks.length} questions, so the estimated score can change a great deal from one set to the next.`),
    timed && h('p', { class: 'note' }, record.route === 'upper'
      ? 'You were given the harder module 2.'
      : 'You were given the easier module 2. In the real test, that usually limits how high the score can go, so read this estimate as optimistic.'),
    h('details', {}, h('summary', {}, 'How the score is estimated'),
      h('p', {}, 'ETS publishes a table that links the 1 to 6 bands to the older 0 to 30 Reading scale, and this page uses it. ETS does not publish how raw answers become a scaled score, because that depends on how hard each test is. Here the share of correct answers is multiplied by 30. Treat the result as a guide, not a prediction. Source: ',
        h('a', { href: SOURCES.overview[1], target: '_blank', rel: 'noopener' }, SOURCES.overview[0]), ', table 3.')),
    h('h2', {}, 'By question type'),
    skillTable(groups, weak),
    missed > 0 && h('div', { class: 'card' },
      h('p', {}, h('b', {}, `${missed} of ${gaps.length} words missed`), slips ? `, ${slips} of them by a small spelling slip.` : '.', ' They are now in your spelling notebook.'),
      link('#/spelling', 'Practice them', 'button')),
    h('div', { class: 'review-head' }, h('h2', {}, 'Review'),
      h('label', {}, h('input', { type: 'checkbox', onchange: (e) => showList(e.target.checked) }), ' Mistakes only')),
    list,
    h('p', { class: 'row' }, link('#/history', 'See your history', 'button quiet'), link(toReading ? '#/test' : '#/practice', timed ? 'Back to timed tests' : 'Choose another set', 'button')));
  return { title: 'Result', el };
}
