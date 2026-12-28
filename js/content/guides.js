// One guide per question type. Times are our own suggestions; ETS sets a limit only per module.
import { SECTION_GUIDES } from './section-guides.js';

const READING_GUIDES = [
  {
    id: 'words', group: 'Task types', title: 'Complete the Words', time: 'About 3 minutes for a paragraph of 10 words',
    summary: 'A short academic paragraph in which 10 words have lost their second half.',
    purpose: 'It tests vocabulary, grammar and spelling together. This task supplies 30 of the 50 questions, so it is the largest single part of the section. Each word is worth one point, and one wrong letter loses it.',
    steps: [
      'Read the first sentence carefully. It is always complete and tells you the topic.',
      'Read the whole paragraph once before you type. Later sentences often contain a word you need.',
      'Fill in the short grammar words first (the, that, of, with, is). They are quick points and make the longer words easier.',
      'For each longer word, decide what kind of word is needed: noun, verb, adjective or adverb. That usually gives you the ending.',
      'Count the missing letters. The number equals the letters shown, or is one more: “mi___” is a five-letter word, so “might” fits and “mind” does not.',
      'Use the last 20 seconds to read every completed word letter by letter, not as a whole.',
    ],
    traps: [
      'Agreement: a singular subject needs a verb in -s, and “these” or “many” needs a plural noun.',
      'Tense: check the other verbs in the sentence. If they are past, yours probably is too.',
      'Look-alikes: than/then, though/through, its/it’s, angle/angel, form/from.',
      'Leaving a blank. No points are taken away for wrong answers in this section, so always type something.',
      'Spending two minutes on one word. It is worth the same as “the”.',
    ],
    example: {
      text: 'Deserts are not always hot. In so__ of th__, temperatures fa__ below zero at night because dry air cannot hold heat.',
      question: 'What are the three words?',
      answer: 'some, them, fall',
      explanation: '“In ... of” needs a quantity word: some. “Of” is followed by an object that refers back to “Deserts”: them. “Temperatures” is plural and the paragraph is in the present, so the verb is “fall”, with a double l.',
    },
    extra: {
      title: 'Spelling patterns worth ten minutes a day',
      rows: [
        ['Double the final consonant after a short stressed vowel', 'occur → occurred, transfer → transferred, begin → beginning'],
        ['Do not double when the stress is earlier', 'benefit → benefited, develop → developed, travel → traveled (American)'],
        ['Drop the silent e before a vowel', 'use → using, include → including, shape → shaping'],
        ['Keep the e before a consonant', 'complete → completely, move → movement (but true → truly, argue → argument)'],
        ['y changes to i after a consonant', 'carry → carries, early → earlier, rely → relied'],
        ['Adjective + ly keeps every letter', 'usual → usually, gradual → gradually, final → finally'],
        ['Adjectives in -le lose the e', 'simple → simply, possible → possibly, probable → probably'],
        ['i before e, except after c (with exceptions)', 'believe, field, piece; receive, ceiling; but species, foreign, height'],
        ['-ance or -ence', 'importance, distance, resistance; evidence, difference, existence'],
        ['-ible or -able', 'possible, visible, responsible; available, suitable, valuable'],
        ['Silent letters', 'through, though, straight, build, island, column, rhythm'],
        ['American spelling is the safe choice', 'color, behavior, center, analyze, traveled'],
      ],
    },
  },
  {
    id: 'daily', group: 'Task types', title: 'Read in Daily Life', time: 'About 1½ minutes for 2 questions, 2½ for 3',
    summary: 'Notices, emails, messages, menus and posts of 15 to 150 words, with 2 or 3 questions.',
    purpose: 'It tests whether you can find practical information quickly and understand what informal writers mean but do not say.',
    steps: [
      'Look at the layout first: who wrote it, to whom, and about what. The subject line or heading often answers the purpose question.',
      'Read the first question, then scan for the name, time or place in it.',
      'Read the whole sentence around the detail, and the one after it. Conditions such as “except”, “only” and “until” hide there.',
      'For a question about purpose, ask what the writer wants the reader to do next.',
    ],
    traps: [
      'Numbers and times that are in the text but answer a different question.',
      'Options that mix up who does what, for example the sender and the receiver.',
      'Taking an idiom literally. Work out its meaning from the situation.',
      'Rushing because the text looks easy. These points count as much as the academic ones.',
    ],
    example: {
      text: 'Laundry room: Please remove clothes promptly. Items left for more than an hour will be placed on the table. Machine 4 is out of order until Thursday.',
      question: 'What will happen to clothes that are left in a machine all morning?',
      options: ['They will be moved to the table.', 'They will be kept until Thursday.', 'They will be washed again.', 'They will be taken to the office.'],
      answer: 'They will be moved to the table.',
      explanation: 'A whole morning is more than an hour, so the second sentence applies. “Thursday” is a trap: it belongs to the broken machine.',
    },
  },
  {
    id: 'academic', group: 'Task types', title: 'Read an Academic Passage', time: 'About 5 minutes: 2 to read, 35 seconds for each question',
    summary: 'A passage of about 200 words on a university subject, with 5 questions.',
    purpose: 'It tests how well you follow the content and organization of academic writing. You do not need to know the subject beforehand. The five questions are a mixture of the types described below.',
    steps: [
      'Read the whole passage once at a steady speed. At 200 words this takes under two minutes, and it saves time later.',
      'After each paragraph, say its job to yourself in three or four words: “old view”, “new evidence”, “practical use”.',
      'Notice the turning words: however, yet, by contrast, therefore, although. Questions gather around them.',
      'For each question, go back to the paragraph and find the sentence that proves your answer.',
      'Remove options that are too strong, off the topic or true but not an answer to the question.',
    ],
    traps: [
      'Answering from your own knowledge instead of the passage.',
      'Choosing an option because it repeats words from the text. Correct answers usually paraphrase.',
      'Words such as all, never, only and always, unless the passage is just as strong.',
    ],
    example: {
      text: 'Early maps of the Pacific often showed islands that do not exist. Some were errors of navigation. Others, however, were clouds on the horizon, reported by tired sailors.',
      question: 'According to the passage, why did some nonexistent islands appear on maps?',
      options: ['Sailors mistook clouds for land.', 'Mapmakers wanted to sell more maps.', 'The islands had sunk into the sea.', 'Sailors never recorded their position.'],
      answer: 'Sailors mistook clouds for land.',
      explanation: 'The sentence after “however” gives this cause. The motives of mapmakers and sinking islands are not mentioned, and “never” is much stronger than “errors of navigation”.',
    },
  },
  {
    id: 'main-idea', group: 'Question types', title: 'Main idea', time: 'About 35 seconds',
    summary: '“What is the passage mainly about?”',
    purpose: 'It checks that you can see what holds the entire passage together.',
    steps: [
      'Answer in your own words before you look at the options.',
      'Combine the jobs of the paragraphs. The right option must cover all of them.',
      'Test each option: which paragraph would be unnecessary if this were the main idea?',
    ],
    traps: [
      'Too narrow: a true detail from one paragraph.',
      'Too broad: a subject far larger than the passage.',
      'The view that the author mentions only in order to reject it.',
    ],
    example: {
      text: 'Bamboo grows quickly and is strong for its weight, so it has long been used in building. Untreated, it is soon eaten by insects. New treatments now protect it, and engineers are testing it for larger structures.',
      question: 'What is the passage mainly about?',
      options: ['The changing possibilities of bamboo as a building material', 'The damage that insects do to buildings', 'The speed at which bamboo grows', 'The history of engineering'],
      answer: 'The changing possibilities of bamboo as a building material',
      explanation: 'It covers the strengths, the problem and the solution. Insects and speed are single details, and the history of engineering is far too broad.',
    },
  },
  {
    id: 'detail', group: 'Question types', title: 'Factual detail', time: 'About 30 seconds',
    summary: '“According to paragraph 2, why ...?”',
    purpose: 'It checks that you can find and understand information that is stated directly.',
    steps: [
      'Underline the key word of the question in your mind and find it, or a synonym, in the paragraph.',
      'Read one sentence before and one after it.',
      'Choose the option that says the same thing in different words.',
    ],
    traps: [
      'A true statement from the passage that answers a different question.',
      'Cause and effect in the wrong order.',
      'One changed word that makes a familiar sentence false.',
    ],
    example: {
      text: 'The town moved uphill in 1740, not because of floods, which were rare, but because the old wells had turned salty.',
      question: 'Why did the town move?',
      options: ['Its water was no longer good to drink.', 'It was often flooded.', 'It had grown too large.', 'It wanted to be easier to defend.'],
      answer: 'Its water was no longer good to drink.',
      explanation: '“Wells had turned salty” is paraphrased as bad water. Floods are mentioned but rejected as the cause: “not because of floods”.',
    },
  },
  {
    id: 'negative', group: 'Question types', title: 'Negative fact (EXCEPT)', time: 'About 45 seconds',
    summary: '“All of the following are mentioned EXCEPT ...”',
    purpose: 'It checks that you can confirm several details and find the one that is missing or false.',
    steps: [
      'Turn the question around: three options are true, and you want the other one.',
      'Look for each option in the text and mark it “found” when you see it.',
      'The option you cannot find, or that contradicts the text, is the answer.',
    ],
    traps: [
      'Forgetting the word EXCEPT and choosing the first true statement.',
      'An answer that sounds reasonable but is never stated.',
      'Relying on memory. This type deserves a second look at the text.',
    ],
    example: {
      text: 'Salt was used to preserve fish, to pay some taxes and to tan leather.',
      question: 'The passage mentions all of the following uses of salt EXCEPT',
      options: ['making glass', 'keeping food from spoiling', 'preparing leather', 'making payments'],
      answer: 'making glass',
      explanation: 'The other three are found: preserving fish, tanning leather and paying taxes. Glass is not mentioned.',
    },
  },
  {
    id: 'vocabulary', group: 'Question types', title: 'Vocabulary in context', time: 'About 20 seconds',
    summary: '“The word ‘X’ is closest in meaning to ...”',
    purpose: 'It checks the meaning a word has in this sentence, not its most common meaning.',
    steps: [
      'Read the full sentence and replace the word with your own.',
      'Choose the option nearest to your word.',
      'Put the option into the sentence and check that the meaning stays the same.',
    ],
    traps: [
      'The usual meaning of the word when the passage uses another one.',
      'An option that looks or sounds like the word.',
      'An option that fits the grammar but changes the meaning.',
    ],
    example: {
      text: 'The committee entertained the proposal for several months before rejecting it.',
      question: 'The word “entertained” is closest in meaning to',
      options: ['considered', 'amused', 'hosted', 'accepted'],
      answer: 'considered',
      explanation: 'A proposal cannot be amused or hosted, and it was rejected, so it was not accepted. The committee thought about it.',
    },
  },
  {
    id: 'inference', group: 'Question types', title: 'Inference', time: 'About 45 seconds',
    summary: '“What can be inferred about ...?”',
    purpose: 'It checks that you can take one small, safe step beyond the words of the text.',
    steps: [
      'Find the sentences on the topic of the question.',
      'Ask what must be true if they are true.',
      'Choose the most cautious option that the text supports, and point to the words that support it.',
    ],
    traps: [
      'A big jump: possible in real life, but without support in the text.',
      'An option that states the opposite of what is implied.',
      'Strong words such as all, never and only.',
    ],
    example: {
      text: 'Unlike her later novels, Reyes’s first book was read only by her friends.',
      question: 'What can be inferred about Reyes’s later novels?',
      options: ['They reached more readers.', 'They were better written.', 'They were about her friends.', 'They sold more copies than any others of the time.'],
      answer: 'They reached more readers.',
      explanation: '“Unlike” tells us that the later books were read by more than her friends. Nothing is said about quality, and the last option goes much too far.',
    },
  },
  {
    id: 'purpose', group: 'Question types', title: 'Author’s purpose', time: 'About 35 seconds',
    summary: '“Why does the author mention ...?”',
    purpose: 'It asks about the job that a detail does in the argument, not about the detail itself.',
    steps: [
      'Find the detail and read the sentence just before it. That is usually the point being supported.',
      'Name the job: example, evidence, contrast, cause, warning.',
      'Check the first word of each option (to explain, to contrast, to criticize), then the rest.',
    ],
    traps: [
      'An option that describes the detail correctly but gives the wrong reason for it.',
      'The right verb with the wrong object, or the reverse.',
      'Assuming criticism where the author is only reporting.',
    ],
    example: {
      text: 'Tiny animals can move large amounts of soil. In one field, ants brought several tons of earth to the surface in a year.',
      question: 'Why does the author mention ants?',
      options: ['To support a claim about small animals', 'To explain how ants build nests', 'To warn farmers about a pest', 'To compare two kinds of soil'],
      answer: 'To support a claim about small animals',
      explanation: 'The first sentence makes the claim, and the ants are the example that supports it.',
    },
  },
  {
    id: 'relationship', group: 'Question types', title: 'Relationship between ideas', time: 'About 40 seconds',
    summary: '“What is the relationship between paragraphs 2 and 3?” or “How does X lead to Y?”',
    purpose: 'It checks that you can follow how sentences and paragraphs connect: cause, contrast, example, sequence.',
    steps: [
      'Describe each paragraph, or each idea, in a few words.',
      'Look at the first sentence of the second paragraph. It usually shows the link.',
      'Choose the option in which both halves are correct.',
    ],
    traps: [
      'An option whose first half is right and second half is wrong.',
      'Cause and effect exchanged.',
      '“Contradicts” or “questions” when the second paragraph only adds or continues.',
    ],
    example: {
      text: '(1) For decades, the lake was too polluted for fish. (2) A new treatment plant opened in 1985, and trout returned within ten years.',
      question: 'What is the relationship between parts 1 and 2?',
      options: ['Part 2 describes the solution to the problem in part 1.', 'Part 2 gives an example of the problem in part 1.', 'Part 2 questions the claim in part 1.', 'Part 2 explains the cause of the problem in part 1.'],
      answer: 'Part 2 describes the solution to the problem in part 1.',
      explanation: 'Part 1 is the problem and part 2 is how it was solved. The cause of the pollution is never given.',
    },
  },
  {
    id: 'insert', group: 'Question types', title: 'Insert a sentence', time: 'About 60 seconds',
    summary: 'Four places are marked in the passage. Where does the new sentence fit?',
    purpose: 'It checks that you understand how sentences refer to each other. It appears in official ETS practice material, though not in every test.',
    steps: [
      'Study the new sentence first. Look for words that point back: this, these, such, they, however, therefore, for example.',
      'Decide what must come just before it.',
      'Try the place that fits, then read the sentence after it to check that the passage still flows.',
    ],
    traps: [
      'Choosing a place because it shares a topic word, although “this” or “they” has nothing to refer to.',
      'Breaking up two sentences that belong together.',
      'Checking only the sentence before and not the one after.',
    ],
    example: {
      text: '[A] Owls hunt at night. [B] Their large eyes collect the little light there is. [C] Their ears are placed at different heights on the head. [D]',
      question: 'Where does this sentence fit: “This lets them judge exactly where a sound comes from.”?',
      options: ['Location A', 'Location B', 'Location C', 'Location D'],
      answer: 'Location D',
      explanation: '“This” must refer to a feature connected with sound: the position of the ears, which is described just before D.',
    },
  },
];

const of = (section) => SECTION_GUIDES.filter((g) => g.section === section);
export const GUIDES = [...of('Reading'), ...READING_GUIDES.map((g) => ({ section: 'Reading', ...g })), ...of('Listening'), ...of('Writing'), ...of('Speaking')];

export const guideFor = (id) => GUIDES.find((g) => g.id === id);

export const TIPS = [
  {
    title: 'Managing time across the section',
    intro: 'ETS gives about 30 minutes for up to 50 questions, in two modules. You can go back within a module, but never from module 2 to module 1.',
    table: {
      head: ['Module 1 (35 questions, 21 minutes)', 'Suggested', 'Clock shows'],
      rows: [
        ['Complete the Words, first paragraph', '3:00', '18:00'],
        ['Daily Life, 2 questions', '1:30', '16:30'],
        ['Academic Passage, 5 questions', '5:00', '11:30'],
        ['Complete the Words, second paragraph', '3:00', '8:30'],
        ['Daily Life, 3 questions', '2:00', '6:30'],
        ['Academic Passage, 5 questions', '5:00', '1:30'],
        ['Check spelling and blanks', '1:30', '0:00'],
      ],
    },
    points: [
      'In module 2 you have 9 minutes: 3 for the words, 5 for the reading questions and 1 to check.',
      'Every question is worth one point. If one takes more than a minute, choose your best answer and come back to it.',
      'Never leave a blank. A wrong answer costs nothing.',
      'Module 1 decides whether module 2 is harder or easier, so concentrate from the first paragraph.',
      'When the five-minute warning appears, answer everything that is still open first. Check afterward.',
      'The times are our suggestions. Adjust them after two or three timed tests.',
    ],
  },
  {
    title: 'Skimming or reading closely?',
    intro: 'Passages in the current test are short, so the choice is different from older advice about 700-word texts.',
    points: [
      'Academic passages of 200 words: read everything once at normal speed. Skimming saves little on so short a text, and you often lose the time again searching.',
      'Daily Life texts: skim for the layout and purpose, then scan for the detail in the question.',
      'Read closely at three places: the first sentence of a paragraph, a sentence with a turning word (however, yet, although), and the sentence that a question points to.',
      'Move quickly through lists, names and dates. Remember where they are, not what they say.',
      'The extended passages on this site are longer than the real ones on purpose. If you can stay focused for 700 words, 200 will feel short.',
    ],
  },
  {
    title: 'Vocabulary in context',
    intro: 'Vocabulary matters twice: in the questions that ask about a word, and in all 30 gaps of Complete the Words.',
    points: [
      'Look for a definition nearby: a comma, a dash, “or”, “known as” or “that is” often introduces one.',
      'Use contrast. After “but”, “unlike” or “rather than”, expect the opposite of the word you know.',
      'Use word parts: under + mine, re + cede, in + active. The ending tells you the part of speech.',
      'Learn word families together, with their spelling: assume, assumption; maintain, maintenance; occur, occurrence.',
      'Keep a record of each new word in its sentence. The spelling notebook on this site does this for the words you miss.',
      'If you do not know a word and no question asks about it, keep reading.',
    ],
  },
  {
    title: 'The last week before the test',
    intro: 'A simple plan if you have about an hour a day.',
    points: [
      'Day 1: take timed test 1 without interruptions, then read every explanation, including those for questions you got right.',
      'Days 2 to 4: ten minutes in the spelling notebook, two paragraphs of Complete the Words, and one passage. Read the guide for your weakest type.',
      'Day 5: take timed test 2 and compare the two results in your history.',
      'Day 6: go through your mistakes only. Say aloud why the right answer is right.',
      'The day before: ten minutes of spelling, then rest.',
      'Also use the free official practice tests from ETS. They are the best guide to the real level.',
    ],
  },
];
