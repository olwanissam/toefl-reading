/** Create an element: h('p', {class: 'x', onclick}, 'text', child, [more]). */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else if (key === 'value' || key === 'checked' || key === 'disabled') el[key] = value;
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

export const link = (href, text, cls) => h('a', { href, class: cls }, text);

export function clock(ms, round = Math.ceil) {
  const seconds = round(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export const percent = (part, total) => (total ? Math.round((part / total) * 100) : 0);
export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** A modal question. The dialog lives in `host`, so it disappears if the view is replaced. */
export function ask(host, { title, text, yes, no = 'Go back', danger }) {
  return new Promise((resolve) => {
    const dialog = h('dialog', { 'aria-labelledby': 'ask-title' },
      h('h2', { id: 'ask-title' }, title), h('p', {}, text),
      h('form', { method: 'dialog', class: 'row' },
        h('button', { value: 'no', class: 'button quiet' }, no),
        h('button', { value: 'yes', class: danger ? 'button danger' : 'button' }, yes)));
    dialog.addEventListener('close', () => {
      dialog.remove();
      resolve(dialog.returnValue === 'yes');
    });
    host.append(dialog);
    dialog.showModal();
  });
}
