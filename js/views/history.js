import { ask, clock, h, link, percent } from '../lib/dom.js';
import { history, remove } from '../lib/store.js';
import { bySkill, estimate, markTasks, weakest, weakestOf } from '../lib/scoring.js';
import { SKILL_NAMES } from '../content/index.js';
import { skillTable } from './results.js';

export function overview() {
  const sessions = history().map((record) => ({ record, marks: markTasks(record.taskIds, record.responses) }));
  const groups = bySkill(sessions.flatMap((s) => s.marks));
  return { sessions, groups, weak: weakest(groups) };
}

export function historyView() {
  const { sessions, groups, weak } = overview();
  const el = h('div', { class: 'page' });
  if (!sessions.length) {
    el.append(h('h1', {}, 'History'), h('p', { class: 'lead' }, 'Your results will appear here after your first session.'),
      h('p', { class: 'row' }, link('#/test', 'Go to the timed test', 'button'), link('#/practice', 'Practice untimed', 'button quiet')));
    return { title: 'History', el };
  }

  const clear = async () => {
    const yes = await ask(el, {
      title: 'Delete your history?', text: 'All results on this device will be removed. The spelling notebook is kept.', yes: 'Delete history', danger: true,
    });
    if (!yes) return;
    remove('history');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  el.append(
    h('h1', {}, 'History'),
    weak
      ? h('div', { class: 'card focus' },
        h('p', {}, 'Your weakest question type is ', h('b', {}, SKILL_NAMES[weak.key]), `: ${percent(weak.correct, weak.total)}% correct over ${weak.total} answers.`),
        h('p', { class: 'row' }, link(`#/guides/${weak.key}`, 'Read the guide', 'button'), link(weak.key === 'words' ? '#/spelling' : '#/practice', 'Practice', 'button quiet')))
      : h('p', {}, 'A weakest type is shown once you have at least five answers of one type and a mistake among them.'),
    h('h2', {}, 'All question types'),
    skillTable(groups, weak),
    h('h2', {}, 'Sessions'),
    h('div', { class: 'scroll-x' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Date', 'Session', 'Mode', 'Raw score', 'Estimate', 'Time', 'Weakest'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, sessions.map(({ record, marks }) => {
        const correct = marks.filter((m) => m.correct).length;
        const low = weakestOf(record, marks);
        return h('tr', {},
          h('td', {}, new Date(record.finishedAt).toLocaleDateString()),
          h('td', {}, link(`#/results/${record.id}`, record.title)),
          h('td', {}, record.mode === 'timed' ? 'Timed' : 'Untimed'),
          h('td', {}, `${correct} / ${marks.length}`),
          h('td', {}, `${estimate(correct, marks.length).scaled} / 30`),
          h('td', {}, clock(record.timeUsed, Math.round)),
          h('td', {}, low ? SKILL_NAMES[low.key] : '–'));
      })))),
    h('p', {}, h('button', { type: 'button', class: 'text-button', onclick: clear }, 'Delete history')));
  return { title: 'History', el };
}
