import test1 from './test1.js';
import test2 from './test2.js';
import test3 from './test3.js';
import test4 from './test4.js';
import { WRITING_TESTS } from '../writing/tests.js';
import { DISCUSSION_SETS, EMAIL_SETS, SENTENCE_SETS } from '../writing/patterns.js';

// The grammar pattern of each sentence in the mocks (see writing/patterns.js).
const PATTERNS = {
  m1: 'relative indirect other other other other indirect other relative other',
  m2: 'relative reported other other other other reported other reported other',
  m3: 'relative reported other other other relative other other other reported',
  m4: 'relative other indirect other other other other other other other',
};
for (const m of [test1, test2, test3, test4]) PATTERNS[m.id].split(' ').forEach((pattern, i) => { m.writing.sentences[i].pattern = pattern; });

export const MOCKS = [test1, test2, test3, test4];
/** Single Writing tests and practice sets have the same shape as a mock, with fewer parts. */
const known = new Map([...MOCKS, ...WRITING_TESTS, ...SENTENCE_SETS, ...EMAIL_SETS, ...DISCUSSION_SETS].map((m) => [m.id, m]));
export const findMock = (id) => known.get(id);

const listeningTasks = MOCKS.flatMap(({ listening: l }) => [...l.router, ...l.upper, ...l.lower]);
const byId = new Map(listeningTasks.map((t) => [t.id, t]));
export const listeningTask = (id) => byId.get(id);

export const LISTENING_NAMES = {
  respond: 'Listen and Choose a Response',
  conversation: 'Listen to a Conversation',
  announcement: 'Listen to an Announcement',
  talk: 'Listen to an Academic Talk',
};

/** Where the recordings are. The files are made by tools/make-audio.py from the same content. */
export const audioFor = {
  check: 'audio/check.mp3',
  task: (id) => `audio/${id}.mp3`,
  repeatIntro: (mock) => `audio/${mock.id}-repeat.mp3`,
  repeat: (mock, i) => `audio/${mock.id}-repeat${i + 1}.mp3`,
  interviewIntro: (mock) => `audio/${mock.id}-interview.mp3`,
  interview: (mock, i) => `audio/${mock.id}-interview${i + 1}.mp3`,
};

/** Everything that has to be recorded: { file, lines: [[voice, text]] }. */
export function recordings() {
  const NARRATOR = 'usf';
  return [
    { file: audioFor.check, lines: [['ukf', 'If you can hear this sentence clearly, your sound is ready for the test.']] },
    ...listeningTasks.map((t) => ({
      file: audioFor.task(t.id), lines: t.intro ? [[NARRATOR, t.intro], ...t.lines] : t.lines, intro: Boolean(t.intro),
    })),
    ...MOCKS.flatMap((m) => {
      const { repeat, interview } = m.speaking;
      return [
        { file: audioFor.repeatIntro(m), lines: [[NARRATOR, repeat.intro]] },
        ...repeat.sentences.map(([text], i) => ({ file: audioFor.repeat(m, i), lines: [[repeat.voice, text]] })),
        { file: audioFor.interviewIntro(m), lines: [[NARRATOR, interview.intro]] },
        ...interview.questions.map((text, i) => ({ file: audioFor.interview(m, i), lines: [[interview.voice, text]] })),
      ];
    }),
  ];
}
