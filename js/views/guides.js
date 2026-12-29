import { h, link } from '../lib/dom.js';
import { GUIDES, TIPS, guideFor } from '../content/guides.js';

export function guidesView() {
  const unique = (items) => [...new Set(items)];
  const links = (guides) => h('ul', { class: 'link-list' }, guides.map((g) => h('li', {}, link(`#/guides/${g.id}`, g.title), h('span', {}, g.summary))));
  return {
    title: 'Guides',
    el: h('div', { class: 'page' },
      h('h1', {}, 'Guides'),
      h('p', { class: 'lead' }, 'Start with the overview of a section, then read the guide for your weakest task.'),
      unique(GUIDES.map((g) => g.section)).map((section) => {
        const own = GUIDES.filter((g) => g.section === section);
        return h('section', {}, h('h2', {}, section),
          links(own.filter((g) => g.group === 'Overview')),
          unique(own.map((g) => g.group)).filter((group) => group !== 'Overview').map((group) => [h('h3', {}, group), links(own.filter((g) => g.group === group))]));
      }),
      h('p', {}, 'See also ', link('#/tips', 'tips on time, reading speed and vocabulary'), '.')),
  };
}

const list = (items, tag = 'ul') => h(tag, {}, items.map((i) => h('li', {}, i)));

const lines = (text) => text.split('\n').map((line) => h('p', {}, line));

function example({ text, question, options, answer, explanation }) {
  return h('div', { class: 'card example' },
    h('div', { class: 'passage' }, lines(text)),
    h('p', {}, h('b', {}, question)),
    options && list([...options].sort((a, b) => a.localeCompare(b))),
    h('details', {}, h('summary', {}, 'Show the answer'), h('p', {}, h('b', {}, answer)), h('p', {}, explanation)));
}

const samples = (guide) => [
  h('h2', {}, 'The same task at two levels'),
  h('p', {}, guide.task),
  guide.samples.map((s) => h('div', { class: 'card example' }, h('h3', {}, s.label), h('div', { class: 'passage' }, lines(s.text)), h('p', {}, h('b', {}, 'Why: '), s.note))),
  h('p', { class: 'note' }, 'We wrote both answers and judged their levels with the ETS scoring guides. They are not ETS samples.'),
];

export function guideView(id) {
  const guide = guideFor(id);
  if (!guide) return guidesView();
  const reading = guide.section === 'Reading' && guide.group !== 'Overview';
  const next = GUIDES[(GUIDES.indexOf(guide) + 1) % GUIDES.length];
  return {
    title: guide.title,
    el: h('article', { class: 'page' },
      h('p', {}, link('#/guides', 'All guides')),
      h('h1', {}, guide.title),
      h('p', { class: 'lead' }, guide.summary),
      h('p', { class: 'badge' }, guide.time),
      h('h2', {}, 'What it tests'), h('p', {}, guide.purpose),
      h('h2', {}, 'How to approach it'), list(guide.steps, 'ol'),
      h('h2', {}, 'Common traps'), list(guide.traps),
      guide.example && [h('h2', {}, 'Worked example'), example(guide.example)],
      guide.samples && samples(guide),
      guide.extra && [h('h2', {}, guide.extra.title), h('div', { class: 'scroll-x' }, h('table', {}, h('tbody', {},
        guide.extra.rows.map(([a, b]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', {}, b))))))],
      h('p', { class: 'row' },
        guide.id === 'words' ? link('#/spelling', 'Open the spelling notebook', 'button') : reading ? link(guide.group === 'Question types' ? `#/practice/type-${guide.id}` : guide.id === 'daily' ? '#/test' : '#/practice', 'Practice', 'button') : link('#/mock', `Take a ${guide.section} section`, 'button'),
        link(`#/guides/${next.id}`, `Next: ${next.title}`, 'button quiet'))),
  };
}

export function tipsView() {
  return {
    title: 'Tips',
    el: h('article', { class: 'page' },
      h('h1', {}, 'Tips'),
      TIPS.map((t) => h('section', {},
        h('h2', {}, t.title), h('p', {}, t.intro),
        t.table && h('div', { class: 'scroll-x' }, h('table', {},
          h('thead', {}, h('tr', {}, t.table.head.map((c) => h('th', { scope: 'col' }, c)))),
          h('tbody', {}, t.table.rows.map(([a, ...rest]) => h('tr', {}, h('th', { scope: 'row' }, a), rest.map((c) => h('td', {}, c))))))),
        list(t.points)))),
  };
}
