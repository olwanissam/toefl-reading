// Plays the recordings. Each file is fetched ahead of time, so a slow connection does not eat into
// the clock once a task has started.
const cache = new Map();

export function preload(url) {
  if (!cache.has(url)) {
    cache.set(url, fetch(url).then((r) => {
      if (!r.ok) throw new Error(`Recording not found: ${url}`);
      return r.blob();
    }).then((blob) => URL.createObjectURL(blob)).catch((error) => { cache.delete(url); throw error; }));
  }
  return cache.get(url);
}

/**
 * Plays one recording to the end. Returns { done, stop }. done resolves with true when it was heard,
 * or false when it was stopped. onStart runs when the sound begins. onBlocked(resume) is called if the browser wants a click first,
 * which happens after a page reload.
 */
export function play(url, { onStart, onBlocked } = {}) {
  const audio = new Audio();
  let finish;
  const done = new Promise((resolve, reject) => {
    finish = resolve;
    audio.onended = () => resolve(true);
    audio.onplaying = () => { onStart?.(); onStart = null; };
    preload(url).then((src) => {
      audio.onerror = () => reject(new Error('The recording could not be played.'));
      audio.src = src;
      return audio.play().catch((error) => {
        if (error.name !== 'NotAllowedError') throw error;
        onBlocked?.(() => audio.play().catch(reject));
      });
    }).catch((error) => { if (error.name !== 'AbortError') reject(error); });
  });
  return { done, stop: () => { audio.pause(); finish(false); } };
}

/** A short tone that means: speak now. */
export function beep() {
  const context = new AudioContext();
  const tone = context.createOscillator();
  const volume = context.createGain();
  tone.frequency.value = 880;
  volume.gain.setValueAtTime(0.15, context.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.2);
  tone.connect(volume).connect(context.destination);
  tone.start();
  tone.stop(context.currentTime + 0.2);
  return new Promise((resolve) => {
    tone.onended = () => { context.close(); resolve(); };
    setTimeout(resolve, 400);
  });
}
