import { h, link, percent } from '../lib/dom.js';
import { estimate } from '../lib/scoring.js';
import { SKILL_NAMES } from '../content/index.js';
import { overview } from './history.js';

export function homeView() {
  const { sessions, weak } = overview();
  const lastTimed = sessions.find((s) => s.record.mode === 'timed');
  const score = lastTimed && estimate(lastTimed.marks.filter((m) => m.correct).length, lastTimed.marks.length);
  const card = (href, title, text, action, cls = 'button quiet') =>
    h('section', { class: 'card' }, h('h2', {}, title), h('p', {}, text), link(href, action, cls));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Practice the Reading section of the TOEFL iBT'),
    h('p', { class: 'lead' }, 'Built for the format in use since January 2026: 50 questions, about 30 minutes, two adaptive modules.'),
    (lastTimed || weak) && h('div', { class: 'card focus' },
      lastTimed && h('p', {}, 'Last timed test: ', link(`#/results/${lastTimed.record.id}`, `${score.scaled} out of 30 (estimated)`), '.'),
      weak && h('p', {}, 'Weakest so far: ', link(`#/guides/${weak.key}`, SKILL_NAMES[weak.key]), `, ${percent(weak.correct, weak.total)}% correct.`)),
    h('div', { class: 'cards' },
      card('#/test', 'Timed test', 'The full section under test conditions. No pausing, and the module locks at zero.', 'See the timed tests', 'button'),
      card('#/practice', 'Untimed practice', 'Learn one text at a time, with an explanation after every answer.', 'Choose a set'),
      card('#/spelling', 'Spelling notebook', 'Complete the Words makes up 30 of the 50 questions. Practice the words you miss.', 'Practice spelling'),
      card('#/guides', 'Guides and tips', 'How to approach each question type, with common traps and worked examples.', 'Read the guides')),
    h('p', { class: 'note' }, 'Your progress is stored only in this browser. Clearing its data deletes it.'));
  return { title: 'Home', el };
}
