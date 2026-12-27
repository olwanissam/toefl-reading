// Session state is a plain object, so it can be saved after every answer. The timed test runs on
// deadlines, not on a ticking counter: closing or reloading the page never stops the clock.
import { BREAK_MS, MODULE_1_MS, MODULE_2_MS, UPPER_ROUTE_FROM } from './format.js';
import { markTasks } from './scoring.js';

const newId = (now) => `${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const ids = (tasks) => tasks.map((t) => t.id);

export function startTimed(form, now) {
  return {
    id: newId(now), mode: 'timed', title: form.title, formId: form.id, phase: 'module1',
    startedAt: now, responses: {}, position: 0, warned: [],
    module1: { taskIds: ids(form.module1), startedAt: now, limit: MODULE_1_MS },
    routes: { upper: ids(form.upper), lower: ids(form.lower) },
  };
}

export function startPractice(title, tasks, now) {
  return {
    id: newId(now), mode: 'practice', title, phase: 'practice', startedAt: now, finishedAt: null,
    responses: {}, checked: {}, position: 0, taskIds: ids(tasks),
  };
}

export const activeModule = (s) => (s.phase === 'module1' || s.phase === 'module2' ? s[s.phase] : null);

export function remaining(s, now) {
  if (s.phase === 'break') return Math.max(0, s.breakEndsAt - now);
  const module = activeModule(s);
  return module ? Math.max(0, module.startedAt + module.limit - now) : 0;
}

/** Close the current module at the given time and move on. */
export function endModule(s, at) {
  const module = activeModule(s);
  if (!module) return;
  module.endedAt = Math.min(at, module.startedAt + module.limit);
  s.position = 0;
  s.warned = [];
  if (s.phase === 'module1') {
    const marks = markTasks(module.taskIds, s.responses);
    s.route = marks.filter((m) => m.correct).length / marks.length >= UPPER_ROUTE_FROM ? 'upper' : 'lower';
    s.phase = 'break';
    s.breakEndsAt = module.endedAt + BREAK_MS;
  } else {
    s.phase = 'done';
    s.finishedAt = module.endedAt;
  }
}

export function startModule2(s, at) {
  if (s.phase !== 'break') return;
  s.module2 = { taskIds: s.routes[s.route], startedAt: Math.min(at, s.breakEndsAt), limit: MODULE_2_MS };
  s.phase = 'module2';
}

/** Apply everything the clock has caused up to now. Returns true if the phase changed. */
export function advance(s, now) {
  const before = s.phase;
  for (;;) {
    const module = activeModule(s);
    if (module && now >= module.startedAt + module.limit) endModule(s, now);
    else if (s.phase === 'break' && now >= s.breakEndsAt) startModule2(s, now);
    else return s.phase !== before;
  }
}

export function timeUsed(s) {
  if (s.mode === 'practice') return s.finishedAt - s.startedAt;
  return [s.module1, s.module2].reduce((sum, m) => sum + (m?.endedAt ? m.endedAt - m.startedAt : 0), 0);
}

/** The compact record that is kept in the history. */
export function toRecord(s) {
  const taskIds = s.mode === 'timed' ? [...s.module1.taskIds, ...s.module2.taskIds] : s.taskIds;
  return {
    id: s.id, mode: s.mode, title: s.title, formId: s.formId, route: s.route, taskIds,
    responses: s.responses, finishedAt: s.finishedAt, timeUsed: timeUsed(s),
  };
}
