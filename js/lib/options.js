// A fixed shuffle: the same question always shows its options in the same order.
function hash(text) {
  let n = 2166136261;
  for (const ch of text) n = Math.imul(n ^ ch.charCodeAt(0), 16777619);
  return n >>> 0;
}

/** Returns the original option indexes in the order they appear on screen. */
export function displayOrder(question) {
  const order = question.options.map((_, i) => i);
  if (question.fixedOrder) return order;
  let seed = hash(question.id);
  for (let i = order.length - 1; i > 0; i--) {
    seed = (Math.imul(seed ^ (seed >>> 15), 2246822519) + 0x9e3779b9) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
