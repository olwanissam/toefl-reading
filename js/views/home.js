import { h, link } from '../lib/dom.js';
import { estimate } from '../lib/scoring.js';
import { overview } from './history.js';
import { openMock } from './mock.js';
import { mocks } from '../lib/mock-store.js';
import { mockSummary } from './report.js';

export function homeView() {
  const { sessions, progress } = overview();
  const [focus] = progress.focus;
  const lastTimed = sessions.find((s) => s.record.mode === 'timed');
  const score = lastTimed && estimate(lastTimed.marks.filter((m) => m.correct).length, lastTimed.marks.length);
  const lastMock = mocks().find((r) => r.sections.length === 4);
  const card = (href, title, text, action, cls = 'button quiet') =>
    h('section', { class: 'card' }, h('h2', {}, title), h('p', {}, text), link(href, action, cls));
  const el = h('div', { class: 'page' },
    h('h1', {}, 'Practice for the TOEFL iBT'),
    h('p', { class: 'lead' }, 'Built for the format in use since January 2026: full mock tests with an examiner, and extra practice for each section.'),
    (lastMock || lastTimed || focus) && h('div', { class: 'card focus' },
      lastMock && h('p', {}, 'Last full mock: ', link(`#/mock/${lastMock.id}`, mockSummary(lastMock)), '.'),
      lastTimed && h('p', {}, 'Last Reading test: ', link(`#/results/${lastTimed.record.id}`, `${score.scaled} out of 30 (estimated)`), '.'),
      focus && h('p', {}, h('b', {}, `Work on this next: ${focus.name}. `), focus.why, ' ', link('#/history', 'See your progress and next steps'))),
    h('div', { class: 'cards' },
      card('#/mock', 'Full mock test', 'Reading, Listening, Writing and Speaking in about 90 minutes, or one section at a time. The examiner marks what you write and say.', openMock() ? 'Continue your mock' : 'See the mock tests', 'button'),
      card('#/test', 'Reading', 'Timed Reading tests, and practice for each type of question and each kind of everyday text.', 'Practice reading'),
      card('#/listening', 'Listening', 'Timed Listening tests, short replies by type, and conversations, announcements and talks with an explanation after each answer.', 'Practice listening'),
      card('#/writing', 'Writing', 'Timed Writing tests, and practice for each type of sentence, email and discussion question.', 'Practice writing'),
      card('#/speaking', 'Speaking', 'Timed Speaking tests, sentences to repeat with feedback after each one, and interview questions by type.', 'Practice speaking'),
      card('#/practice', 'Untimed Reading texts', 'Word paragraphs and whole passages, one at a time, with an explanation after every answer.', 'Choose a set'),
      card('#/spelling', 'Spelling notebook', 'Complete the Words makes up 30 of the 50 Reading questions. Practice the words you miss.', 'Practice spelling'),
      card('#/guides', 'Guides and tips', 'All four sections: how to approach each task, common traps, worked examples and sample answers.', 'Read the guides')),
    h('p', { class: 'note' }, 'Your progress and recordings are stored only in this browser. Clearing its data deletes them. If you use the examiner, the texts and transcripts it marks are sent to Anthropic.'));
  return { title: 'Home', el };
}
