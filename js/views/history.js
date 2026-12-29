import { ask, clock, h, link } from '../lib/dom.js';
import { history, remove } from '../lib/store.js';
import { bySkill, estimate, markTasks, weakest, weakestOf } from '../lib/scoring.js';
import { SKILL_NAMES } from '../content/index.js';
import { skillTable } from './results.js';
import { mocks } from '../lib/mock-store.js';
import { deleteAllClips } from '../lib/speech.js';
import { mockTable } from './report.js';
import { findMock } from '../content/mock/index.js';
import { lastResult } from '../lib/mock-scoring.js';
import { progressOf } from '../lib/progress.js';
import { progressSections } from './progress.js';

export function overview() {
  const sessions = history().map((record) => ({ record, marks: markTasks(record.taskIds, record.responses) }));
  const groups = bySkill(sessions.flatMap((s) => s.marks));
  return { sessions, groups, weak: weakest(groups), progress: progressOf(history(), mocks()) };
}

export function historyView() {
  const { sessions, groups, weak, progress } = overview();
  const el = h('div', { class: 'page' });
  const mockRecords = mocks();
  const tests = mockRecords.filter((r) => !r.practice);
  const practice = mockRecords.filter((r) => r.practice);
  if (!sessions.length && !mockRecords.length) {
    el.append(h('h1', {}, 'Progress'), h('p', { class: 'lead' }, 'After your first session, this page shows your results, how they develop, and what to work on next.'),
      h('p', { class: 'row' }, link('#/mock', 'Go to the full mock', 'button'), link('#/practice', 'Practice untimed', 'button quiet')));
    return { title: 'Progress', el };
  }

  const clear = async () => {
    const yes = await ask(el, {
      title: 'Delete your history?', text: 'All results and recordings on this device will be removed. The spelling notebook is kept.', yes: 'Delete history', danger: true,
    });
    if (!yes) return;
    remove('history');
    remove('mocks');
    deleteAllClips().catch(() => {});
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  el.append(...[
    h('h1', {}, 'Progress'),
    ...progressSections(progress, mockRecords),
    tests.length > 0 && h('h2', {}, 'Full mocks and single sections'),
    tests.length > 0 && mockTable(tests),
    practice.length > 0 && h('h2', {}, 'Writing and Speaking practice'),
    practice.length > 0 && h('div', { class: 'scroll-x' }, h('table', {},
      h('thead', {}, h('tr', {}, ['Date', 'Set', 'Result'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, practice.map((r) => h('tr', {}, h('td', {}, new Date(r.finishedAt).toLocaleDateString()), h('td', {}, link(`#/mock/${r.id}`, r.title)), h('td', {}, lastResult(findMock(r.mockId), [r]))))))),
    sessions.length > 0 && h('h2', {}, 'Reading in detail'),
    ...(!sessions.length ? [] : [
    h('h3', {}, 'All question types'),
    skillTable(groups, weak),
    h('h3', {}, 'Sessions'),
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
      }))))]),
    h('p', {}, h('button', { type: 'button', class: 'text-button', onclick: clear }, 'Delete history'))].flat(Infinity).filter(Boolean));
  return { title: 'Progress', el };
}
