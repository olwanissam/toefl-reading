// The type of a Listening question, worked out from its words. See KIND_NAMES in content/listening/patterns.js.
const OFFER = /^(would you (like|mind)|could (you|I|we)|can (you|I|we)|will you|shall (we|I)|why don't (you|we)|how about|let's|do you (want|mind)|please|I'd like to|I can give|any chance)/i;
const WH = /^(who|whose|what|when|where|which|why|how)\b/i;

function lineKind(line) {
  if (OFFER.test(line)) return 'offer';
  if (WH.test(line)) return 'wh';
  return line.trim().endsWith('?') ? 'yesno' : 'statement';
}

function stemKind(stem) {
  if (/\b(discuss|do|talk about) next\?$/.test(stem) && /speaker|professor|class/.test(stem)) return 'next';
  if (/\b(main|mainly)\b|purpose of|what question does the talk/i.test(stem)) return 'main';
  if (/^why (does|did|do) .*(mention|say (“|that)|describe|compare)/i.test(stem)) return 'why';
  if (/\b(imply|implies|inferred|opinion|mean|suggest about)\b/.test(stem)) return 'implied';
  if (/\b(offer|suggest|advised?|advice|ask(ed)?|recommend|invite)\b|\bshould\b.*\b(do|bring)\b|\b(decide|want|agree) .*\bdo\b|\b(will|must|can) .*\b(do|probably)\b/.test(stem) && !/^(why|how)/i.test(stem)) return 'plan';
  return 'detail';
}

export const kindOf = (task, question) => (task.task === 'respond' ? lineKind(task.lines[0][1]) : stemKind(question.stem));

/** The practice set that trains a type best. */
export function setFor(task, kind) {
  if (task === 'respond') return `lr-${kind}`;
  if (task === 'conversation') return kind === 'plan' ? 'lc-plans' : ['why', 'implied'].includes(kind) ? 'lc-meaning' : 'lc-problem';
  if (task === 'announcement') return ['main', 'plan'].includes(kind) ? 'la-purpose' : 'la-details';
  return null;
}
