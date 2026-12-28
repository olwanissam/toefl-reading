// Finished mocks. The recordings are kept separately (see speech.js).
import { load, save } from './store.js';

export const mocks = () => load('mocks', []);
export const findMockRecord = (id) => mocks().find((r) => r.id === id);
export const addMock = (record) => { if (!findMockRecord(record.id)) save('mocks', [record, ...mocks()]); };
/** Changes one record in place. Reads it again first, so that two results arriving together both count. */
export function updateMock(id, change) {
  const records = mocks();
  const record = records.find((r) => r.id === id);
  if (!record) return null;
  change(record);
  save('mocks', records);
  return record;
}
