// The top of the Progress page: what to work on next, scores over time, and tasks over time.
import { h, link, percent, plural } from '../lib/dom.js';
import { SECTION_NAMES } from '../lib/mock-session.js';
import { MOCKS } from '../content/mock/index.js';
import { scoreChart } from './chart.js';

const points = (n) => (n < 1.5 ? 'about 1 point' : `about ${Math.round(n)} points`);

export function focusList(focus) {
  return h('ol', { class: 'focus-list' }, focus.map((t) => h('li', {},
    h('h3', {}, t.name, h('span', { class: 'task-name' }, ` ${SECTION_NAMES[t.section]}`)),
    h('p', {}, `You get ${percent(t.share, 1)}% of the points here, so ${points(t.open)} of the 120 are still open. ${t.why}`),
    h('p', {}, h('b', {}, 'Do this: '), t.todo),
    h('p', { class: 'row' }, link(`#/guides/${t.guide}`, 'Read the guide'), t.to && t.to[0] !== `#/guides/${t.guide}` && link(...t.to)))));
}

function change(results) {
  const share = (r) => percent(r.points, r.max);
  const first = share(results[0]);
  const last = share(results.at(-1));
  if (results.length === 1) return ['–', `${last}%`, 'first result'];
  const diff = last - first;
  return [`${first}%`, `${last}%`, Math.abs(diff) < 5 ? 'about the same' : diff > 0 ? `↑ ${diff} up` : `↓ ${-diff} down`];
}

export function progressSections({ tasks, focus, sections, totals, corrections }, mockRecords) {
  const measured = Object.entries(sections).filter(([, scores]) => scores.length);
  const missing = Object.entries(sections).filter(([, scores]) => !scores.length).map(([key]) => SECTION_NAMES[key]);
  const waiting = mockRecords.find((r) => Object.keys(r.reviews ?? {}).length < 6 && ((r.done.writing && !(r.reviews?.email && r.reviews?.discussion))
    || (Object.keys(r.done.speaking?.clips ?? {}).length > 0 && ![1, 2, 3, 4].every((n) => r.reviews?.[`interview${n}`]))));
  const fresh = MOCKS.find((m) => !mockRecords.some((r) => r.mockId === m.id));
  const latest = totals.at(-1);
  return [
    h('h2', {}, 'What to work on next'),
    focus.length
      ? [h('p', {}, 'These are the tasks where you can still gain the most. Your newest results count the most.'), focusList(focus)]
      : h('p', {}, tasks.length ? 'There is no clear weak point in your results yet. Take another mock to find one.' : 'Take a mock or a practice set first.'),
    missing.length > 0 && h('p', { class: 'note' }, `Not measured yet: ${missing.join(', ')}. `, link('#/mock', 'Take a mock or a single section'), '.'),
    waiting && h('p', { class: 'note' }, 'Some of your answers have not been marked, so they are not counted here. ', link(`#/mock/${waiting.id}`, 'Open that result'), '.'),
    fresh && h('p', { class: 'note' }, `The next mock you have not touched is ${fresh.title}. A new test gives a truer score than one you remember.`),
    measured.length > 0 && [
      h('h2', {}, 'Scores over time'),
      latest && h('p', {}, 'Latest full mock: ', h('b', {}, `band ${latest.band}, ${latest.total} of 120`),
        totals.length > 1 ? `. Your first was band ${totals[0].band}, ${totals[0].total} of 120.` : '. (Estimated)'),
      h('div', { class: 'cards' }, measured.map(([key, scores]) => scoreChart(SECTION_NAMES[key], scores))),
      h('p', { class: 'note' }, 'Timed tests only, all estimated. A change of one or two points can be chance.',
        Object.values(sections).flat().some((p) => p.again) ? ' You have taken some tests more than once. Those scores are usually too high, because you remember answers.' : ''),
    ],
    tasks.length > 0 && [
      h('h2', {}, 'Tasks over time'),
      h('div', { class: 'scroll-x' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Task', 'First', 'Latest', 'Change', 'Results'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, tasks.map((t) => h('tr', {}, h('th', { scope: 'row' }, link(`#/guides/${t.guide}`, t.name)), change(t.results).map((v) => h('td', {}, v)), h('td', {}, String(t.results.length))))))),
      h('p', { class: 'note' }, 'The share of points you got. Untimed practice is included.'),
    ],
    corrections.length > 0 && h('details', {}, h('summary', {}, `Your language mistakes so far (${plural(corrections.length, 'correction')})`),
      h('p', { class: 'note' }, 'Collected from everything the examiner has marked. Read this list before you write or speak.'),
      h('div', { class: 'scroll-x' }, h('table', {},
        h('thead', {}, h('tr', {}, ['You used', 'Better', 'Why'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, corrections.map((c) => h('tr', {}, h('td', {}, h('del', {}, c.original), c.count > 1 && ` (${c.count} times)`), h('td', {}, h('ins', {}, c.corrected)), h('td', {}, c.why))))))),
  ];
}
