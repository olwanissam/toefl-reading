# TOEFL iBT practice

A free static website with full mock tests for the TOEFL iBT in the format used since 21 January
2026, plus extra Reading practice. Plain HTML, CSS and JavaScript modules: no build step, no
accounts, no backend. Progress stays in the browser.

This is independent practice material. It is not made, endorsed or approved by ETS. All texts and
questions are original.

## Run it locally

The site uses JavaScript modules, which browsers do not load from `file://`, so it needs a small
local server. From this folder, run one of these:

    python3 -m http.server 8000      # or: npm start
    npx serve -l 8000                # if you prefer Node

Then open <http://localhost:8000>. Stop the server with Ctrl+C.

Run the tests (Node 20 or later, nothing to install):

    npm test

## Deploy it

### GitHub Pages

1. Create an empty repository on GitHub, for example `toefl-reading`. On a free account it must be
   public for Pages to work.
2. In this folder:

       git init -b main
       git add .
       git commit -m "TOEFL reading practice site"
       git remote add origin git@github.com:YOUR-NAME/toefl-reading.git
       git push -u origin main

3. On GitHub, open **Settings > Pages**. Under "Build and deployment", choose **Deploy from a
   branch**, then branch **main** and folder **/ (root)**, and save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/toefl-reading/`.

To update it, commit and push again.

### Netlify

Drag this folder onto <https://app.netlify.com/drop>. Or connect the repository, leave the build
command empty and set the publish directory to `.`.

Results belong to one browser and one address: `localhost` and the deployed site have separate
histories, and so do a laptop and a phone.

## What is in it

| Part | Content |
| --- | --- |
| Full mocks | 4 tests with Reading, Listening, Writing and Speaking in the official order, 120 questions each. Every section can also be taken alone, the sections of an open mock can be taken in any order, and a mock can be ended early with the results so far |
| Reading | 6 timed Reading tests, 50 questions and 30 minutes each, with a harder and an easier module 2. Tests 1 to 4 are also the Reading sections of the mocks; tests 5 and 6 appear nowhere else. 11 practice sets: 8 by question type and 3 by kind of everyday text, with the frequency of each in the official ETS practice sets |
| Writing | 3 timed Writing tests, 48 sentences sorted by 6 patterns, 7 emails by purpose, 8 discussion questions by type. The mix follows the official ETS practice sets |
| Listening | 2 timed Listening tests with two stages, and 12 practice sets sorted by what the lines and questions ask: 40 short replies, 9 conversations, 6 announcements and 4 talks. Types and lengths follow the official ETS practice sets |
| Speaking | 3 timed Speaking tests, 40 sentences to repeat in 5 sets with feedback after each one, 20 interview questions sorted by 5 types. Lengths and types follow the official ETS practice sets |
| Untimed Reading practice | 18 Complete the Words paragraphs, 3 daily life texts, 2 academic passages, 5 extended passages of 600 to 800 words |
| Spelling notebook | The words you miss, plus 42 academic words that are often misspelled |
| Guides and tips | An overview of each section, a guide for each of the 12 tasks and 8 Reading question types, sample answers at two levels, time management, reading speed, vocabulary |
| Progress | What to work on next and why, scores over time for each section, first and latest result for each task, all corrections by the examiner, every past result |

## The examiner

Reading, Listening, Build a Sentence and Listen and Repeat are marked by the site itself. The email,
the discussion post and the four interview answers are marked by Claude Haiku 5.5 against the level
descriptions in the ETS scoring guides. The report shows a level from 0 to 5 with the reason,
corrections, the same answer rewritten at level 5, and one habit to work on.

- It needs your own Claude API key with some credit, from <https://platform.claude.com>. A mock makes
  six short requests, estimated at one or two US cents. Use a separate key with a low spending limit.
- The key is kept in this browser's `localStorage` and sent only to `api.anthropic.com`. It is not in
  the repository. Do not save it on a shared computer.
- What is sent: the task, your text, and for the interview the transcript with its timing. Audio is
  never sent.
- Without a key everything else works, and saved answers can be marked later.

Speech becomes text on your own computer, with Whisper base.en. The first use downloads the library
from jsDelivr and the model from Hugging Face (about 80 MB), and later uses take them from the browser's
cache. Recordings stay in the browser's IndexedDB.

Limits: the examiner reads a transcript, so it cannot judge pronunciation or intonation, which ETS
does score. The software can also mishear you. Compare the transcript with your recording before you
trust a low mark. AI marks can differ by a level from one run to the next.

## Format: official facts and our choices

From ETS ([blueprint](https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-test-specifications-2026.pdf),
[overview](https://www.ets.org/pdfs/toefl/toefl-ibt-test-overview.pdf),
[practice test](https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf)):

- 50 items in about 30 minutes, in two adaptive stages: 18 to 21 minutes, then 9 minutes.
- 30 Complete the Words items, 5 to 15 daily life items, 5 to 15 academic items.
- Complete the Words: 70 to 100 words, intact first sentence, second half of every second word
  removed, 10 words per text.
- Daily life texts of 15 to 150 words with 2 or 3 questions. Academic passages of about 200 words
  with 5 questions.
- You can move within a module but not back to module 1.
- The table linking bands 1 to 6 with the 0 to 30 Reading scale.

- Listening: 47 items, 18 minutes and then 7 or 11 minutes. Recordings play once.
- Writing: 10 sentences, an email in 7 minutes, a discussion post in 10 minutes, 23 minutes in all.
- Speaking: 7 sentences to repeat, and 4 interview questions with 45 seconds each and no preparation.

ETS does not publish these, so they are our choices:

- 6 minutes for the 10 sentences, and 60% as the limit for the harder Listening stage.

- 35 questions in module 1 and 15 in module 2, and 21 minutes from the range of 18 to 21.
- 60% correct in module 1 leads to the harder module 2.
- 30 seconds between the modules.
- Estimated score of each section = share of points x 30, then the ETS table for the band. The real
  conversion depends on the difficulty of each test, so treat it as a guide.
- All 50 questions count here. In the real test some do not, and you are not told which.

The extended passages are longer than anything in the current test. They are for untimed practice
only.

## Code

    index.html            page shell
    css/                  base.css (site), player.css (questions and marked answers)
    js/main.js            hash router, header, text size
    js/lib/               Reading engine: format (all timing constants), gaps, scoring, session, store
                          mock engine: mock-session, mock-scoring, mock-store, repeat, speech, examiner
    js/workers/           speech recognition, in a worker that cannot read the stored key
    audio/                Listening and Speaking recordings, made by tools/make-audio.py
    js/content/           texts, questions, guides, starter words
    js/views/             one file per page; player.js is shared by timed and untimed modes
    tests/                engine tests and content checks

To add a text, write it in `js/content/practice.js` with the helpers in `build.js`. Put the correct
option first; the site shuffles options by itself. Gaps are cut automatically, so a new Complete
the Words text needs only the paragraph and 10 notes, one per gap. Then run `npm test`, which checks
lengths, gap counts, missing explanations and whether the quotations in explanations match the text.

## Recordings

The recordings are synthetic, made with [Piper](https://github.com/OHF-Voice/piper1-gpl). After
changing a script in `js/content/mock/`, run `tools/make-audio.py` again (its header says what it
needs).

Voices: `kristin` and `john` are trained on public domain LibriVox recordings. `cori` uses the
Hi-Fi TTS dataset and `vctk` the CSTR VCTK Corpus, both under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
