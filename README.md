# TOEFL iBT Reading practice

A free static website for practising the Reading section of the TOEFL iBT in the format used since
21 January 2026. Plain HTML, CSS and JavaScript modules: no build step, no dependencies, no
accounts, no backend. Progress is saved in the browser's `localStorage`.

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
| Timed tests | 2 full sections, 50 questions and 30 minutes each, with a harder and an easier module 2 |
| Untimed practice | 8 Complete the Words paragraphs, 3 daily life texts, 2 academic passages, 5 extended passages of 600 to 800 words |
| Spelling notebook | The words you miss, plus 42 academic words that are often misspelled |
| Guides and tips | 3 task types, 8 question types, time management, reading speed, vocabulary |
| Results | Raw score, estimated scores, time, full review, history, weakest question type |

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

ETS does not publish these, so they are our choices:

- 35 questions in module 1 and 15 in module 2, and 21 minutes from the range of 18 to 21.
- 60% correct in module 1 leads to the harder module 2.
- 30 seconds between the modules.
- Estimated score = share of correct answers x 30, then the ETS table for the band. The real
  conversion depends on the difficulty of each test, so treat it as a guide.
- All 50 questions count here. In the real test some do not, and you are not told which.

The extended passages are longer than anything in the current test. They are for untimed practice
only.

## Code

    index.html            page shell
    css/                  base.css (site), player.css (questions and marked answers)
    js/main.js            hash router, header, text size
    js/lib/               format (all timing constants), gaps, scoring, session, spelling, store
    js/content/           texts, questions, guides, starter words
    js/views/             one file per page; player.js is shared by timed and untimed modes
    tests/                engine tests and content checks

To add a text, write it in `js/content/practice.js` with the helpers in `build.js`. Put the correct
option first; the site shuffles options by itself. Gaps are cut automatically, so a new Complete
the Words text needs only the paragraph and 10 notes, one per gap. Then run `npm test`, which checks
lengths, gap counts, missing explanations and whether the quotations in explanations match the text.
