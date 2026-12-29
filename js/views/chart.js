// A small line chart of one section: 0 to 30 on the side, one step for each result.
import { h, link } from '../lib/dom.js';

const NS = 'http://www.w3.org/2000/svg';
const s = (tag, props, ...children) => {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(props)) el.setAttribute(key, value);
  el.append(...children);
  return el;
};
const W = 320;
const H = 150;
const BOX = { left: 26, right: 292, top: 12, bottom: 122 };
const day = (at) => new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

export function scoreChart(name, scores) {
  const last = scores.at(-1);
  const change = last.scaled - scores[0].scaled;
  const x = (i) => (scores.length === 1 ? (BOX.left + BOX.right) / 2 : BOX.left + 8 + (i * (BOX.right - BOX.left - 16)) / (scores.length - 1));
  const y = (v) => BOX.bottom - (v / 30) * (BOX.bottom - BOX.top);
  const detail = h('p', { class: 'chart-detail', 'aria-live': 'polite' });
  const describe = (p) => `${day(p.at)}, ${p.title}: ${p.scaled} of 30, band ${p.band}${p.again ? ' (test taken before)' : ''}`;
  const rest = () => {
    detail.textContent = scores.length === 1 ? 'One result so far. A second one will show a trend.'
      : `${change > 0 ? `Up ${change}` : change < 0 ? `Down ${-change}` : 'No change'} since the first result, over ${scores.length} results.`;
  };
  rest();
  const dots = scores.map((p, i) => s('circle', { class: 'dot', cx: x(i), cy: y(p.scaled), r: 4.5 }));
  const step = scores.length === 1 ? BOX.right - BOX.left : (BOX.right - BOX.left - 16) / (scores.length - 1);
  const areas = scores.map((p, i) => {
    const area = s('rect', { class: 'hit', x: x(i) - step / 2, y: 0, width: step, height: H, tabindex: 0, role: 'img', 'aria-label': describe(p) });
    const show = () => { dots.forEach((d, k) => d.classList.toggle('on', k === i)); detail.textContent = describe(p); };
    const hide = () => { dots[i].classList.remove('on'); rest(); };
    for (const type of ['pointerenter', 'focus', 'click']) area.addEventListener(type, show);
    for (const type of ['pointerleave', 'blur']) area.addEventListener(type, hide);
    return area;
  });
  const text = (props, value) => s('text', props, value);
  return h('figure', { class: 'card chart' },
    h('figcaption', {}, h('b', {}, name), h('span', { class: 'chart-now' }, String(last.scaled), h('small', {}, ' / 30'))),
    s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'group', 'aria-label': `${name} scores over time` },
      ...[0, 10, 20, 30].flatMap((v) => [
        s('line', { class: 'grid', x1: BOX.left, x2: BOX.right, y1: y(v), y2: y(v) }),
        text({ x: BOX.left - 6, y: y(v) + 4, 'text-anchor': 'end' }, String(v)),
      ]),
      ...(scores.length > 1 ? [s('polyline', { class: 'line', points: scores.map((p, i) => `${x(i)},${y(p.scaled)}`).join(' ') })] : []),
      ...dots,
      text({ x: x(0), y: H - 8, 'text-anchor': scores.length === 1 ? 'middle' : 'start' }, day(scores[0].at)),
      ...(scores.length > 1 ? [text({ x: x(scores.length - 1), y: H - 8, 'text-anchor': 'end' }, day(last.at))] : []),
      ...areas),
    detail, link(last.href, 'Open the latest result'));
}
