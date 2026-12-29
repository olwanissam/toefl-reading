// Hash router. Each view is a function (params) => ({ title, el, dispose?, focus? }).
import { h, link } from './lib/dom.js';
import { load, save } from './lib/store.js';
import { homeView } from './views/home.js';
import { timedView, timedIsRunning } from './views/timed.js';
import { mockIsRunning, mockView } from './views/mock.js';
import { reportView } from './views/report.js';
import { practiceRunView, practiceSetView, practiceView } from './views/practice.js';
import { resultsView } from './views/results.js';
import { listeningPracticeView, listeningView } from './views/listening-practice.js';
import { sentencePracticeView, writingView } from './views/writing-practice.js';
import { repeatPracticeView, speakingView } from './views/speaking-practice.js';
import { historyView } from './views/history.js';
import { guideView, guidesView, tipsView } from './views/guides.js';
import { spellingView } from './views/spelling.js';

const ROUTES = [
  [/^\/$/, homeView],
  [/^\/mock$/, mockView],
  [/^\/mock\/(\w+)$/, reportView],
  [/^\/test$/, timedView],
  [/^\/listening$/, listeningView],
  [/^\/listening\/([\w-]+)$/, listeningPracticeView],
  [/^\/writing$/, writingView],
  [/^\/writing\/([\w-]+)$/, sentencePracticeView],
  [/^\/speaking$/, speakingView],
  [/^\/speaking\/([\w-]+)$/, repeatPracticeView],
  [/^\/practice$/, practiceView],
  [/^\/practice\/run$/, practiceRunView],
  [/^\/practice\/([\w-]+)$/, practiceSetView],
  [/^\/results\/(\w+)$/, resultsView],
  [/^\/history$/, historyView],
  [/^\/guides$/, guidesView],
  [/^\/guides\/([\w-]+)$/, guideView],
  [/^\/tips$/, tipsView],
  [/^\/spelling$/, spellingView],
];
const NAV = [['/mock', 'Full mock'], ['/test', 'Reading'], ['/listening', 'Listening'], ['/writing', 'Writing'], ['/speaking', 'Speaking'], ['/practice', 'Practice'], ['/spelling', 'Spelling'], ['/guides', 'Guides'], ['/tips', 'Tips'], ['/history', 'Progress']];
const SIZES = [100, 112.5, 125, 143.75, 162.5];

const main = document.getElementById('main');
let current = null;

function setSize(step) {
  const index = Math.max(0, Math.min(SIZES.length - 1, step));
  document.documentElement.style.fontSize = `${SIZES[index]}%`;
  save('text-size', index);
}

function renderHeader(path) {
  const size = (delta, label, text) => h('button', {
    class: 'size', type: 'button', 'aria-label': label, title: label,
    onclick: () => setSize(load('text-size', 1) + delta),
  }, text);
  document.getElementById('site-header').replaceChildren(
    link('#/', 'TOEFL Practice', 'brand'),
    h('nav', { 'aria-label': 'Main' }, NAV.map(([to, text]) =>
      h('a', { href: `#${to}`, 'aria-current': path.startsWith(to) ? 'page' : null }, text))),
    h('div', { class: 'sizes', role: 'group', 'aria-label': 'Text size' },
      size(-1, 'Smaller text', 'A−'), size(1, 'Larger text', 'A+')),
  );
}

function render() {
  const path = location.hash.slice(1) || '/';
  if (!path.startsWith('/')) return; // an in-page link such as #main
  // The section cannot be left while the clock is running, as in the real test.
  if (path !== '/test' && timedIsRunning()) {
    location.replace('#/test');
    return;
  }
  if (path !== '/mock' && path !== '/test' && mockIsRunning()) {
    location.replace('#/mock');
    return;
  }
  const [pattern, view] = ROUTES.find(([p]) => p.test(path)) ?? ROUTES[0];
  current?.dispose?.();
  current = view(...(path.match(pattern)?.slice(1) ?? []));
  document.title = `${current.title} · TOEFL Practice`;
  document.body.classList.toggle('exam', Boolean(current.exam));
  renderHeader(path);
  main.replaceChildren(current.el);
  window.scrollTo(0, 0);
  if (current.focus) current.focus();
  else main.focus({ preventScroll: true });
}

setSize(load('text-size', 1));
window.addEventListener('hashchange', render);
render();
