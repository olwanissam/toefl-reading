// Renders the texts that questions are about.
import { h } from '../lib/dom.js';

const KIND_NAMES = { email: 'Email', notice: 'Notice', post: 'Post', chat: 'Text messages', menu: 'Menu' };

function dailyDocument(doc) {
  return h('div', { class: `doc doc-${doc.kind}` },
    h('p', { class: 'doc-kind' }, KIND_NAMES[doc.kind]),
    doc.fields && h('dl', { class: 'doc-fields' }, doc.fields.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
    doc.author && h('p', { class: 'doc-heading' }, doc.author),
    doc.heading && h('p', { class: 'doc-heading' }, doc.heading),
    doc.rows && h('table', {}, h('tbody', {}, doc.rows.map(([a, b]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', {}, b))))),
    doc.body?.map((p) => h('p', {}, p)),
    doc.messages && h('ol', { class: 'chat' }, doc.messages.map(([who, when, text]) =>
      h('li', { class: who === doc.messages[0][0] ? 'first' : 'second' }, h('span', { class: 'who' }, `${who}, ${when}`), h('p', {}, text)))));
}

/** Paragraph text with location markers shown or removed, and the word asked about highlighted. */
function paragraph(text, { markers, word }) {
  const source = markers ? text : text.replace(/ ?\[[A-D]\]/g, '');
  const pattern = word ? new RegExp(`(\\[[A-D]\\]|\\b${word}\\b)`) : /(\[[A-D]\])/;
  return h('p', {}, source.split(pattern).map((piece) => {
    if (/^\[[A-D]\]$/.test(piece)) return h('b', { class: 'marker', 'aria-label': `Location ${piece[1]}` }, piece[1]);
    return piece === word ? h('mark', {}, piece) : piece;
  }));
}

export function passageBody(task, question) {
  if (task.task === 'daily') return dailyDocument(task.doc);
  const asked = question?.skill === 'vocabulary' ? question.stem.match(/“(.+?)” in paragraph (\d)/) : null;
  return h('div', { class: 'passage' },
    h('h2', {}, task.title),
    task.paragraphs.map((text, i) => paragraph(text, {
      markers: question?.skill === 'insert',
      word: asked && Number(asked[2]) === i + 1 ? asked[1] : null,
    })));
}
