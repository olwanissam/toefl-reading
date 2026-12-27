// Everything is saved in localStorage under one prefix. If storage is blocked, the site still
// works for the current visit.
const PREFIX = 'toefl-reading:';
const memory = new Map();

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? memory.get(key) ?? fallback : JSON.parse(raw);
  } catch {
    return memory.get(key) ?? fallback;
  }
}

export function save(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Blocked or full: the in-memory copy above keeps this visit working.
  }
}

export function remove(key) {
  memory.delete(key);
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // Nothing to remove when storage is blocked.
  }
}

export const history = () => load('history', []);

export function addToHistory(record) {
  const records = history();
  if (!records.some((r) => r.id === record.id)) save('history', [record, ...records]);
}

export const findRecord = (id) => history().find((r) => r.id === id);
