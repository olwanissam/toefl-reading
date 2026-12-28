// Speech to text on this computer. The library and the model (about 80 MB) are downloaded once and
// then kept in the browser's cache. The recordings are never uploaded.
const LIBRARY = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
const MODEL = 'onnx-community/whisper-base.en';

let ready = null;
function load(onProgress) {
  ready ??= import(LIBRARY).then(({ pipeline }) => {
    const files = new Map();
    return pipeline('automatic-speech-recognition', MODEL, {
      dtype: 'q8', device: 'wasm',
      progress_callback: (p) => {
        if (p.status !== 'progress' || !p.total) return;
        files.set(p.file, [p.loaded, p.total]);
        const all = [...files.values()];
        onProgress(all.reduce((s, f) => s + f[0], 0) / Math.max(80e6, all.reduce((s, f) => s + f[1], 0)));
      },
    });
  }).catch((error) => { ready = null; throw error; });
  return ready;
}

let queue = Promise.resolve();
self.onmessage = ({ data: { id, samples } }) => {
  queue = queue.then(async () => {
    try {
      const recognize = await load((progress) => self.postMessage({ id, progress }));
      const { text } = await recognize(samples, samples.length > 29 * 16000 ? { chunk_length_s: 30, stride_length_s: 5 } : {});
      self.postMessage({ id, text });
    } catch (error) {
      self.postMessage({ id, error: String(error?.message ?? error) });
    }
  });
};
