// Two cards used before a mock: a check of sound and microphone, and the examiner's key.
import { h } from '../lib/dom.js';
import { audioFor } from '../content/mock/index.js';
import { play } from '../lib/audio.js';
import { closeMicrophone, record, transcribe } from '../lib/speech.js';
import { examinerKey, saveKey, testKey } from '../lib/examiner.js';

export function soundCheck({ microphone = true } = {}) {
  const out = h('div', { class: 'stack', 'aria-live': 'polite' });
  const say = (...content) => out.replaceChildren(...content.map((c) => (typeof c === 'string' ? h('p', {}, c) : c)));
  const listen = h('button', {
    type: 'button', class: 'button quiet', onclick: async () => {
      listen.disabled = true;
      await play(audioFor.check).done.catch((e) => say(e.message));
      listen.disabled = false;
    },
  }, 'Play a sentence');
  const speak = h('button', {
    type: 'button', class: 'button quiet', onclick: async () => {
      speak.disabled = true;
      try {
        const recording = await record(5);
        say('Recording for five seconds. Say: “I am ready to start my speaking test.”');
        const blob = await recording.result;
        const sound = h('audio', { controls: true, src: URL.createObjectURL(blob) });
        say(sound, 'Turning it into text. The first time, this downloads the speech recognizer (about 80 MB).');
        const { transcript } = await transcribe(blob, (share) => say(sound, `Downloading the speech recognizer: ${Math.min(100, Math.round(share * 100))}%`));
        say(sound, transcript ? `Understood: “${transcript}”` : 'No speech was heard. Check which microphone your computer is using, and speak closer to it.');
      } catch (error) {
        say(error.name === 'NotAllowedError' ? 'The microphone is blocked for this site. Allow it in the address bar, then try again.' : error.message);
      } finally {
        closeMicrophone();
        speak.disabled = false;
      }
    },
  }, 'Test the microphone');
  return h('div', { class: 'card' }, h('h3', {}, microphone ? 'Sound and microphone' : 'Sound'),
    h('p', {}, `Use headphones and a quiet room.${microphone ? ' Do this once before your first mock, so that everything is downloaded.' : ''}`),
    h('div', { class: 'row' }, listen, microphone && speak), out);
}

export function examinerCard(onReady) {
  const card = h('div', { class: 'card' });
  const draw = (message) => {
    const status = h('p', { role: 'status' }, message ?? '');
    if (examinerKey()) {
      card.replaceChildren(h('h3', {}, 'Examiner'),
        h('p', {}, 'Your key is saved in this browser. Claude Haiku will mark your Writing and Speaking after each test.'), status,
        h('button', { type: 'button', class: 'text-button', onclick: () => { saveKey(''); draw('The key was removed.'); } }, 'Remove the key from this browser'));
      return;
    }
    const input = h('input', { id: 'examiner-key', type: 'password', class: 'word-input', autocomplete: 'off', spellcheck: 'false', placeholder: 'sk-ant-…' });
    const button = h('button', { class: 'button' }, 'Save and test');
    const submit = async (e) => {
      e.preventDefault();
      const key = input.value.trim();
      if (!key) return;
      button.disabled = true;
      status.textContent = 'Testing the key…';
      saveKey(key);
      try {
        await testKey();
        draw('The key works.');
        onReady?.();
      } catch (error) {
        saveKey('');
        button.disabled = false;
        status.textContent = `${error.message} The key was not saved.`;
      }
    };
    card.replaceChildren(h('h3', {}, 'Examiner'),
      h('p', {}, 'Claude Haiku marks your emails, posts and interview answers with the ETS scoring guides. It needs your own Claude API key. One mock costs about one or two US cents.'),
      h('form', { onsubmit: submit }, h('label', { for: 'examiner-key' }, 'Claude API key'), input, button), status,
      h('details', {}, h('summary', {}, 'How to get a key, and how it is kept'),
        h('ol', {},
          h('li', {}, 'Sign in to the ', h('a', { href: 'https://platform.claude.com/', target: '_blank', rel: 'noopener' }, 'Claude Console'), '. This account is separate from a claude.ai plan.'),
          h('li', {}, 'Add a small amount of credit under Billing, and set a low monthly spend limit.'),
          h('li', {}, 'Create a key under API keys, and paste it here.')),
        h('p', {}, 'The key is stored only in this browser and sent only to Anthropic. Do not enter it on a shared computer. You can delete it in the Console at any time. Without a key, everything works except the marks for the two texts and the interview.')));
  };
  draw();
  return card;
}
