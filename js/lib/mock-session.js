// A full mock is a list of sections, and a section is a list of parts. A part with a time limit
// runs on a deadline, so closing or reloading the page never stops the clock. Reading has its own
// session (session.js); the mock only remembers its id.
import { BREAK_MS, UPPER_ROUTE_FROM } from './format.js';
import { listeningTask } from '../content/mock/index.js';

const MINUTE = 60_000;
export const SECTIONS = ['reading', 'listening', 'writing', 'speaking'];
export const SECTION_NAMES = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking' };

// Listening: ETS gives 18 minutes for stage 1, then 7 (lower) or 11 (upper).
// Writing: ETS gives 7 and 10 minutes for the two texts and about 23 in all, which leaves 6.
// Speaking has no section clock. Each answer has its own.
export const PARTS = {
  listening: ['module1', 'module2'],
  writing: ['build', 'email', 'discussion'],
  speaking: ['repeat', 'interview'],
};
export function limitOf(part, route) {
  return {
    module1: 18 * MINUTE, module2: (route === 'lower' ? 7 : 11) * MINUTE,
    build: 6 * MINUTE, email: 7 * MINUTE, discussion: 10 * MINUTE,
  }[part] ?? null;
}
export const INTERVIEW_SECONDS = 45;

export function startMock(mock, sections, now) {
  return {
    id: `${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    mockId: mock.id, title: mock.title, sections, at: 0, startedAt: now, done: {},
    section: sections[0] === 'reading' ? { name: 'reading' } : { ...newSection(sections[0]), ...(mock.practice && { parts: practiceParts(mock) }) },
  };
}

const newSection = (name) => ({ name, status: 'intro', index: 0, position: 0, responses: {}, used: {}, warned: [] });
/** A practice set has only some of the parts of its section. */
const practiceParts = ({ writing, speaking }) => (speaking ? PARTS.speaking.filter((part) => speaking[part])
  : PARTS.writing.filter((part) => (part === 'build' ? writing.sentences : writing[part])));
const partsOf = (s) => s.parts ?? PARTS[s.name];
export const partOf = (s) => partsOf(s)[s.index];

export function beginPart(s, now) {
  s.status = 'running';
  s.startedAt = now;
  s.limit = limitOf(partOf(s), s.route);
  s.position = 0;
  s.warned = [];
}

export const listeningMarks = (taskIds, responses) => taskIds.map(listeningTask).filter(Boolean).flatMap((task) =>
  task.questions.map((question) => ({ task, question, response: responses[question.id], correct: responses[question.id] === question.correct })));

export function endPart(s, at, mock) {
  if (s.status !== 'running') return;
  const part = partOf(s);
  const end = s.limit ? Math.min(at, s.startedAt + s.limit) : at;
  s.used[part] = end - s.startedAt;
  if (part === 'module1') {
    const marks = listeningMarks(mock.listening.router.map((t) => t.id), s.responses);
    s.route = marks.filter((m) => m.correct).length / marks.length >= UPPER_ROUTE_FROM ? 'upper' : 'lower';
  }
  if (s.index === partsOf(s).length - 1) {
    s.status = 'done';
    return;
  }
  s.index += 1;
  s.status = 'break';
  s.breakEndsAt = end + BREAK_MS;
}

export const partLeft = (s, now) => (s.limit ? Math.max(0, s.startedAt + s.limit - now) : null);

/** Apply everything the clock has caused up to now. Returns true if anything changed. */
export function advanceSection(s, now, mock) {
  let changed = false;
  for (;;) {
    if (s.status === 'running' && s.limit && now >= s.startedAt + s.limit) endPart(s, now, mock);
    // Speaking waits for you between its two tasks, because the microphone has to be ready.
    else if (s.status === 'break' && s.name !== 'speaking' && now >= s.breakEndsAt) beginPart(s, s.breakEndsAt);
    else return changed;
    changed = true;
  }
}

/** Store the finished section and open the next one. Returns false when the mock is complete. */
export function closeSection(state, data) {
  state.done[state.section.name] = data;
  state.at += 1;
  const next = state.sections[state.at];
  state.section = next ? newSection(next) : null;
  return Boolean(next);
}

/** Sections of the test that are still to do, without the one that comes next. */
export const otherSections = (state) => state.sections.slice(state.at + 1);

/** Puts another section next. Only between sections: a section that has begun must be finished. */
export function chooseSection(state, name) {
  if (!otherSections(state).includes(name)) return;
  state.sections = [...state.sections.slice(0, state.at), name, ...state.sections.slice(state.at).filter((s) => s !== name)];
  state.section = newSection(name);
}

/** Ends the test with the sections that are finished. */
export function stopHere(state) {
  state.sections = state.sections.slice(0, state.at);
  state.section = null;
}

export const listeningTaskIds = (s, mock) =>
  (partOf(s) === 'module1' ? mock.listening.router : mock.listening[s.route]).map((t) => t.id);
