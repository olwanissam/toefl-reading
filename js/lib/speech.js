// The microphone: record an answer, measure its pace and pauses, keep the sound in this browser,
// and turn it into text with Whisper, which runs on this computer.

let stream = null;
export async function openMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('This browser cannot record sound. Use a current version of Chrome, Edge, Firefox or Safari.');
  if (!stream?.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  return stream;
}
export function closeMicrophone() {
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
}

/** Starts recording. Returns { stop, result }: result resolves with the recorded Blob. */
export async function record(seconds) {
  const recorder = new MediaRecorder(await openMicrophone());
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  let timer;
  const result = new Promise((resolve) => {
    recorder.onstop = () => { clearTimeout(timer); resolve(new Blob(chunks, { type: recorder.mimeType })); };
  });
  recorder.start();
  const stop = () => { if (recorder.state !== 'inactive') recorder.stop(); };
  timer = setTimeout(stop, seconds * 1000);
  return { stop, result };
}

const RATE = 16000;
export async function samplesOf(blob) {
  const context = new AudioContext();
  try {
    const decoded = await context.decodeAudioData(await blob.arrayBuffer());
    const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * RATE)), RATE);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    return (await offline.startRendering()).getChannelData(0);
  } finally {
    context.close();
  }
}

/** The samples of a recording, or null if it holds no sound that the browser can read. A recording is
 *  empty when the microphone sent nothing, or when it was stopped at once. */
export async function readable(blob) {
  try {
    return await samplesOf(blob);
  } catch (error) {
    if (error.name === 'EncodingError') return null;
    throw error;
  }
}
export const NO_SOUND = 'The microphone sent no sound, so this answer was not recorded. Check that it is connected and not muted, then try again.';

/** Finds speech by loudness, in steps of 50 ms. Times are in seconds. */
export function measure(samples, rate = RATE) {
  const size = Math.round(rate * 0.05);
  const levels = [];
  for (let i = 0; i + size <= samples.length; i += size) {
    let sum = 0;
    for (let k = i; k < i + size; k++) sum += samples[k] ** 2;
    levels.push(Math.sqrt(sum / size));
  }
  const total = samples.length / rate;
  const sorted = [...levels].sort((a, b) => a - b);
  const loud = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
  const quiet = sorted[Math.floor(sorted.length * 0.1)] ?? 0;
  if (loud < 0.004) return { total, speech: 0, wait: total, pauses: 0, longest: 0 };
  const limit = Math.max(0.002, Math.min(quiet * 3, loud * 0.35), loud * 0.08);
  const talking = levels.map((l) => l > limit);
  const first = talking.indexOf(true);
  const last = talking.lastIndexOf(true);
  let pauses = 0;
  let longest = 0;
  let run = 0;
  for (let i = first; i <= last; i++) {
    if (talking[i]) {
      if (run * 0.05 >= 1) pauses += 1;
      longest = Math.max(longest, run * 0.05);
      run = 0;
    } else run += 1;
  }
  return { total, speech: (last - first + 1) * 0.05, wait: first * 0.05, pauses, longest };
}

// Recordings are too big for localStorage, so they go to IndexedDB.
const open = () => new Promise((resolve, reject) => {
  const request = indexedDB.open('toefl-practice', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('clips');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
async function clips(mode, act) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('clips', mode);
      const request = act(transaction.objectStore('clips'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}
export const saveClip = (key, blob) => clips('readwrite', (store) => store.put(blob, key));
export const loadClip = (key) => clips('readonly', (store) => store.get(key));
export const deleteClips = (sessionId) =>
  clips('readwrite', (store) => store.delete(IDBKeyRange.bound(`${sessionId}/`, `${sessionId}/\uffff`)));
export const deleteAllClips = () => clips('readwrite', (store) => store.clear());

// Whisper runs in a worker: the page stays responsive, and the library, which comes from another
// site, has no access to localStorage, where the examiner key is kept.
let worker = null;
let nextId = 0;
const waiting = new Map();
function whisper(message, transfer = [], onProgress) {
  if (!worker) {
    worker = new Worker(new URL('../workers/whisper.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      const job = waiting.get(data.id);
      if (!job) return;
      if (data.progress !== undefined) { job.onProgress?.(data.progress); return; }
      waiting.delete(data.id);
      if (data.error) job.reject(new Error(data.error));
      else job.resolve(data.text);
    };
    worker.onerror = () => {
      for (const job of waiting.values()) job.reject(new Error('The speech recognizer could not be loaded. Check your connection.'));
      waiting.clear();
      worker.terminate();
      worker = null;
    };
  }
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    waiting.set(id, { resolve, reject, onProgress });
    worker.postMessage({ id, ...message }, transfer);
  });
}

/** { transcript, pace } for one recording, or { transcript: '', lost: true } if it cannot be read. Silence is never sent to Whisper, which invents words for it. */
export async function transcribe(blob, onProgress) {
  const samples = await readable(blob);
  if (!samples) return { transcript: '', lost: true };
  const pace = measure(samples);
  if (pace.speech < 0.3) return { transcript: '', pace };
  const text = await whisper({ samples }, [samples.buffer], onProgress);
  return { transcript: text.replace(/\[[^\]]*\]|\([^)]*\)/g, '').trim(), pace };
}
