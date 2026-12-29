// Writing: ten Build a Sentence items, then an email, then a post in a class discussion.
import { ask, h, plural } from '../lib/dom.js';
import { countWords } from '../lib/examiner.js';
import { partOf } from '../lib/mock-session.js';
import { sentenceBoard } from './builder.js';

export function writingSection(context) {
  return partOf(context.session) === 'build' ? buildPart(context) : textPart(context);
}

function buildPart({ session, mock, commit, finishPart, host }) {
  const items = mock.writing.sentences;
  const root = h('section', { class: 'player' });
  session.build ??= {};

  function draw(focusOn) {
    const i = session.position;
    const item = items[i];
    const answer = session.build[i] ?? item.chips.map(() => null);
    const put = (slot, value, target) => {
      const changed = answer.map((v, k) => (k === slot ? value : v));
      if (commit(() => { session.build[i] = changed; })) draw(target);
    };
    const full = answer.every((v) => v !== null);
    const next = h('button', {
      type: 'button', class: 'button', onclick: async () => {
        if (!full && !await ask(host, { title: 'Leave this sentence?', text: 'It is not complete, so it will not count. You cannot return to it.', yes: 'Leave it' })) return;
        if (session.position !== i) return;
        if (i === items.length - 1) finishPart();
        else if (commit(() => { session.position += 1; })) draw();
      },
    }, i === items.length - 1 ? 'Finish the sentences' : 'Next');
    root.replaceChildren(
      h('div', { class: 'where' }, h('p', {}, h('b', {}, `Sentence ${i + 1}`), ` of ${items.length}`), h('p', { class: 'task-name' }, 'Build a Sentence')),
      h('div', { class: 'question-pane narrow' },
        sentenceBoard({ mock, index: i, answer, put }),
        h('div', { class: 'controls' },
          h('button', { type: 'button', class: 'button quiet', disabled: answer.every((v) => v === null), onclick: () => { if (commit(() => { delete session.build[i]; })) draw(); } }, 'Clear'),
          next)));
    (root.querySelector(focusOn ?? '.prompt') ?? root.querySelector('.prompt')).focus({ preventScroll: true });
  }
  draw();
  return { el: root, focus: () => root.querySelector('.prompt')?.focus({ preventScroll: true }), dispose: () => {} };
}

export function emailTask({ scenario, instruction, points }) {
  return [h('p', {}, scenario), h('p', {}, instruction), h('ul', {}, points.map((p) => h('li', {}, p))), h('p', {}, 'Write as much as you can and in complete sentences.')];
}
export function discussionTask({ course, professor, question, posts }) {
  return [
    h('p', {}, `Your professor is teaching a class on ${course}. Write a post responding to the professor’s question. Express and support your opinion, and make a contribution to the discussion in your own words. An effective response will contain at least 100 words.`),
    h('div', { class: 'post' }, h('b', {}, professor), h('p', {}, question)),
    posts.map(([name, text]) => h('div', { class: 'post' }, h('b', {}, name), h('p', {}, text))),
  ];
}

function textPart({ session, mock, commit, finishPart, host }) {
  const part = partOf(session);
  const email = part === 'email';
  const task = mock.writing[part];
  const count = h('p', { class: 'answered' });
  const showCount = () => { count.textContent = plural(countWords(session[part]), 'word'); };
  const box = h('textarea', {
    class: 'answer', 'aria-label': 'Your response', spellcheck: 'false', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off',
    value: session[part] ?? '', oninput: () => { if (commit(() => { session[part] = box.value; })) showCount(); },
  });
  showCount();
  const submit = async () => {
    const words = countWords(session[part]);
    const yes = await ask(host, {
      title: email ? 'Submit your email?' : 'Submit your post?',
      text: `${words ? `You have written ${plural(words, 'word')}.` : 'You have not written anything.'} You cannot change it afterward. Have you checked your spelling?`,
      yes: 'Submit',
    });
    if (yes && partOf(session) === part) finishPart();
  };
  const el = h('section', { class: 'player' },
    h('div', { class: 'where' }, h('p', {}, h('b', {}, email ? 'Write an Email' : 'Write for an Academic Discussion')), h('p', { class: 'task-name' }, email ? '7 minutes' : '10 minutes')),
    h('div', { class: 'split' },
      h('div', { class: 'text-pane brief', tabindex: '0', role: 'region', 'aria-label': 'Task' }, email ? emailTask(task) : discussionTask(task)),
      h('div', { class: 'question-pane' },
        email && h('p', { class: 'mail-head' }, h('b', {}, 'To: '), task.to, h('br'), h('b', {}, 'Subject: '), task.subject),
        box,
        h('div', { class: 'controls' }, count, h('button', { type: 'button', class: 'button', onclick: submit }, email ? 'Submit email' : 'Submit post')))));
  return { el, focus: () => box.focus({ preventScroll: true }), dispose: () => {} };
}
