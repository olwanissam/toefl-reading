import test1 from './test1.js';
import test2 from './test2.js';
import test3 from './test3.js';
import test4 from './test4.js';
import { LISTENING_SETS } from '../listening/patterns.js';
import { LISTENING_TESTS } from '../listening/tests.js';
import { WRITING_TESTS } from '../writing/tests.js';
import { SPEAKING_TESTS } from '../speaking/tests.js';
import { INTERVIEW_SETS, REPEAT_SETS } from '../speaking/patterns.js';
import { DISCUSSION_SETS, EMAIL_SETS, SENTENCE_SETS } from '../writing/patterns.js';

// The grammar pattern of each sentence in the mocks (see writing/patterns.js).
const PATTERNS = {
  m1: 'relative indirect other other other other indirect other relative other',
  m2: 'relative reported other other other other reported other reported other',
  m3: 'relative reported other other other relative other other other reported',
  m4: 'relative other indirect other other other other other other other',
};
for (const m of [test1, test2, test3, test4]) PATTERNS[m.id].split(' ').forEach((pattern, i) => { m.writing.sentences[i].pattern = pattern; });

// The type of each interview question in the mocks (see speaking/patterns.js).
const TYPES = {
  m1: 'experience preference agree policy', m2: 'experience experience agree policy',
  m3: 'experience experience preference policy', m4: 'experience experience agree policy',
};

export const MOCKS = [test1, test2, test3, test4];
for (const m of MOCKS) m.speaking.interview.types = TYPES[m.id].split(' ');

const SPOKEN = [...SPEAKING_TESTS, ...REPEAT_SETS, ...INTERVIEW_SETS];

/** Single Listening, Writing and Speaking tests and practice sets have the same shape as a mock, with fewer parts. */
const known = new Map([...MOCKS, ...LISTENING_TESTS, ...LISTENING_SETS, ...WRITING_TESTS, ...SENTENCE_SETS, ...EMAIL_SETS, ...DISCUSSION_SETS, ...SPOKEN].map((m) => [m.id, m]));
export const findMock = (id) => known.get(id);

const listeningTasks = [
  ...[...MOCKS, ...LISTENING_TESTS].flatMap(({ listening: l }) => [...l.router, ...l.upper, ...l.lower]),
  ...LISTENING_SETS.flatMap((set) => set.listening.tasks),
];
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
    ...[...MOCKS, ...SPOKEN].flatMap((m) => {
      const { repeat, interview } = m.speaking;
      return [
        ...(repeat ? [{ file: audioFor.repeatIntro(m), lines: [[NARRATOR, repeat.intro]] },
          ...repeat.sentences.map(([text], i) => ({ file: audioFor.repeat(m, i), lines: [[repeat.voice, text]] }))] : []),
        ...(interview ? [{ file: audioFor.interviewIntro(m), lines: [[NARRATOR, interview.intro]] },
          ...interview.questions.map((text, i) => ({ file: audioFor.interview(m, i), lines: [[interview.voice, text]] }))] : []),
      ];
    }),
  ];
}
