import { h, link } from '../lib/dom.js';
import { GUIDES, TIPS, guideFor } from '../content/guides.js';

export function guidesView() {
  const groups = [...new Set(GUIDES.map((g) => g.group))];
  return {
    title: 'Guides',
    el: h('div', { class: 'page' },
      h('h1', {}, 'Guides'),
      h('p', { class: 'lead' }, 'The section has three kinds of task. The multiple-choice tasks use eight types of question.'),
      groups.map((group) => h('section', {}, h('h2', {}, group),
        h('ul', { class: 'link-list' }, GUIDES.filter((g) => g.group === group).map((g) =>
          h('li', {}, link(`#/guides/${g.id}`, g.title), h('span', {}, g.summary)))))),
      h('p', {}, 'See also ', link('#/tips', 'tips on time, reading speed and vocabulary'), '.')),
  };
}

const list = (items, tag = 'ul') => h(tag, {}, items.map((i) => h('li', {}, i)));

function example({ text, question, options, answer, explanation }) {
  return h('div', { class: 'card example' },
    h('p', { class: 'passage' }, text),
    h('p', {}, h('b', {}, question)),
    options && list([...options].sort((a, b) => a.localeCompare(b))),
    h('details', {}, h('summary', {}, 'Show the answer'), h('p', {}, h('b', {}, answer)), h('p', {}, explanation)));
}

export function guideView(id) {
  const guide = guideFor(id);
  if (!guide) return guidesView();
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
      h('h2', {}, 'Worked example'), example(guide.example),
      guide.extra && [h('h2', {}, guide.extra.title), h('div', { class: 'scroll-x' }, h('table', {}, h('tbody', {},
        guide.extra.rows.map(([a, b]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', {}, b))))))],
      h('p', { class: 'row' },
        link(guide.id === 'words' ? '#/spelling' : '#/practice', guide.id === 'words' ? 'Open the spelling notebook' : 'Practice', 'button'),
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
