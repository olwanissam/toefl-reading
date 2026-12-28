import { h, link, percent } from '../lib/dom.js';
import { estimate } from '../lib/scoring.js';
import { SKILL_NAMES } from '../content/index.js';
import { overview } from './history.js';
import { openMock } from './mock.js';
import { mocks } from '../lib/mock-store.js';
import { mockSummary } from './report.js';

export function homeView() {
  const { sessions, weak } = overview();
  const lastTimed = sessions.find((s) => s.record.mode === 'timed');
  const score = lastTimed && estimate(lastTimed.marks.filter((m) => m.correct).length, lastTimed.marks.length);
  const lastMock = mocks().find((r) => r.sections.length === 4);
  const card = (href, title, text, action, cls = 'button quiet') =>
    h('section', { class: 'card' }, h('h2', {}, title), h('p', {}, text), link(href, action, cls));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Practice for the TOEFL iBT'),
    h('p', { class: 'lead' }, 'Built for the format in use since January 2026: full mock tests with an examiner, and extra practice for Reading.'),
    (lastMock || lastTimed || weak) && h('div', { class: 'card focus' },
      lastMock && h('p', {}, 'Last full mock: ', link(`#/mock/${lastMock.id}`, mockSummary(lastMock)), '.'),
      lastTimed && h('p', {}, 'Last Reading test: ', link(`#/results/${lastTimed.record.id}`, `${score.scaled} out of 30 (estimated)`), '.'),
      weak && h('p', {}, 'Weakest Reading question type so far: ', link(`#/guides/${weak.key}`, SKILL_NAMES[weak.key]), `, ${percent(weak.correct, weak.total)}% correct.`)),
    h('div', { class: 'cards' },
      card('#/mock', 'Full mock test', 'Reading, Listening, Writing and Speaking in about 90 minutes, or one section at a time. The examiner marks what you write and say.', openMock() ? 'Continue your mock' : 'See the mock tests', 'button'),
      card('#/test', 'Reading test', 'The full Reading section under test conditions. No pausing, and the module locks at zero.', 'See the timed tests'),
      card('#/practice', 'Untimed practice', 'Learn one text at a time, with an explanation after every answer.', 'Choose a set'),
      card('#/spelling', 'Spelling notebook', 'Complete the Words makes up 30 of the 50 Reading questions. Practice the words you miss.', 'Practice spelling'),
      card('#/guides', 'Guides and tips', 'All four sections: how to approach each task, common traps, worked examples and sample answers.', 'Read the guides')),
    h('p', { class: 'note' }, 'Your progress and recordings are stored only in this browser. Clearing its data deletes them. If you use the examiner, the texts and transcripts it marks are sent to Anthropic.'));
  return { title: 'Home', el };
}
