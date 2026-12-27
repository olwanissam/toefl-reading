// The current TOEFL iBT Reading format, and where each number comes from.
export const SOURCES = {
  specs: ['TOEFL iBT Test: 2026 Update, Test Blueprint and Specifications', 'https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-test-specifications-2026.pdf'],
  overview: ['Updated TOEFL iBT Test Overview', 'https://www.ets.org/pdfs/toefl/toefl-ibt-test-overview.pdf'],
  content: ['TOEFL iBT Test Content', 'https://www.ets.org/toefl/test-takers/ibt/about/content.html'],
  scores: ['Understanding Your TOEFL iBT Scores', 'https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html'],
};

const MINUTE = 60_000;

// ETS: 50 items, about 30 minutes, two adaptive stages. The router takes 18 to 21 minutes and the
// second module 9 minutes. 21 + 9 gives the 30 minutes that ETS publishes for the section.
export const MODULE_1_MS = 21 * MINUTE;
export const MODULE_2_MS = 9 * MINUTE;
export const WARNINGS_MS = [5 * MINUTE, 1 * MINUTE];

// Our choices, because ETS does not publish them.
export const BREAK_MS = 30_000; // directions between the modules, then module 2 starts by itself
export const UPPER_ROUTE_FROM = 0.6; // share correct in module 1 that leads to the harder module 2
