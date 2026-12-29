// Speaking practice sorted by pattern. The patterns come from the 21 sentences and 12 interview
// questions in the three official ETS practice sets for the 2026 format. Everything here is original.
export const OFFICIAL = { sentences: 21, questions: 12, words: [4, 15], long: 3 };

/** Time to answer: ETS gives 8 to 12 seconds, more for longer sentences. */
const seconds = (text) => { const n = text.split(' ').length; return n <= 8 ? 8 : n <= 11 ? 10 : 12; };
export const repeatTask = (voice, intro, sentences) => ({
  voice, intro: `${intro} Listen to the speaker and repeat what ${['usf', 'ukf', 'caf'].includes(voice) ? 'she' : 'he'} says. Repeat only once.`,
  sentences: sentences.map((text) => [text, seconds(text)]),
});
export const interviewTask = (voice, topic, questions) => ({
  voice, intro: `You have volunteered for a research study about ${topic}. You will have a short online interview with a researcher. The researcher will ask you some questions.`,
  types: questions.map(([type]) => type), questions: questions.map(([, text]) => text),
});

const sentences = (id, title, official, rule, voice, intro, list) =>
  ({ id: `sr-${id}`, practice: true, title, official, rule, speaking: { repeat: repeatTask(voice, intro, list) } });
export const REPEAT_SETS = [
  sentences('facts', 'Welcomes and simple facts', '5 of 21', 'Short sentences. Aim for a perfect copy, with every small word: the, a, of, our.', 'usf', 'You are learning to welcome new members at the student center.', [
    'Welcome to the student center.',
    'We are open every day.',
    'This building is five years old.',
    'We have a wide selection of clubs.',
    'All of our rooms are free for students.',
    'Our café serves hot meals and fresh sandwiches.',
    'Most of our staff members are students like you.',
    'All of the meeting rooms are equipped with screens and whiteboards.',
  ]),
  sentences('places', 'Where things are', '6 of 21', 'See the place in your mind while you listen. The small words carry the meaning: on, behind, next to, between.', 'ukf', 'You are learning to show visitors around the campus sports center.', [
    'The lockers are downstairs.',
    'The main court is on your right.',
    'The towels are on the shelf near the showers.',
    'The climbing wall is behind the tennis courts.',
    'Balls, rackets, and nets are in the storage room.',
    'Dance classes are held in the large studio upstairs.',
    'You can find the vending machines next to the stairs.',
    'The first aid kit is on the wall between the two offices.',
  ]),
  sentences('rules', 'Rules and requests', '4 of 21', 'The sentence often starts with a command: do not, avoid, please keep. Hold the first word and the last group.', 'usm', 'You are training to work at the university theater.', [
    'Please turn off your phone.',
    'Do not block the exits.',
    'Please keep your ticket with you.',
    'Avoid talking while the actors are on stage.',
    'Do not put your bag on an empty seat.',
    'No food or hot drinks are allowed inside the theater.',
    'Please remain in your seats until the lights come on.',
    'Do not touch the costumes, the lights, or anything else near the stage.',
  ]),
  sentences('services', 'Services and information', '6 of 21', 'Two groups: who can do what, and then the detail. Take care with plural endings.', 'caf', 'You are training to work at the career center of your university.', [
    'Our staff can speak several languages.',
    'You can book a meeting online.',
    'We can help you find a job.',
    'You can practice for an interview with us.',
    'We offer free workshops on writing cover letters.',
    'Check our website for new jobs and training courses.',
    'For students in their last year, we offer visits to local companies.',
    'The career library, located on the first floor, offers guides for many professions.',
  ]),
  sentences('long', 'Long sentences with two parts', '3 of 21', 'Divide the sentence at the comma, and hold two or three groups, not single words. These come last in the real test.', 'aum', 'You are training to work at the front desk of a student residence.', [
    'If you lose your key, please call the front desk.',
    'When you leave your room, please turn off the lights.',
    'The laundry room is open all night, but the elevator stops at eleven.',
    'If something in your room is broken, you can report it on our website.',
    'If you arrive after midnight, please use the side entrance near the parking lot.',
    'Before you invite a guest to stay, please ask your roommate and tell the manager.',
    'Because the walls are thin, we ask everyone to keep the music low after ten.',
    'If you have any questions, please speak to one of the assistants in the office.',
  ]),
];

const questions = (type, title, official, rule, voice, topic, list) => ({
  id: `si-${type}`, type, practice: true, title, official, rule,
  directions: [`You will answer four questions of the same type, with 45 seconds for each. ${rule}`, 'Start speaking right after the tone. There is no time to prepare, and nothing plays twice.', 'Your recordings stay in this browser. The examiner gets only the text of your answers.'],
  speaking: { interview: interviewTask(voice, topic, list.map((text) => [type, text])) },
});
export const INTERVIEW_SETS = [
  questions('experience', 'Describe your own life', '2 of 12', 'Choose one real case right away, and give the place, the time and one detail.', 'usm', 'everyday life', [
    "Thank you for joining the study. First, can you describe a place in your town or city where you like to spend time? What do you do there?",
    'Thank you. Now please think of a person who has taught you something useful. Who was it, and what did you learn?',
    'I see. Please tell me about a special day that you celebrate with family or friends. How do you usually spend it?',
    'Good. Lastly, think of a problem that you solved recently, at home, at work or in your studies. What was the problem, and what did you do?',
  ]),
  questions('preference', 'Say what you prefer', '3 of 12', 'Name your choice in the first sentence, give one reason, and support it with something that happened to you.', 'ukf', 'personal habits', [
    'Thank you for taking part in this study. First, some people like to get up early, and others work best late in the evening. Which type of person are you, and why?',
    'I see. Now imagine that you have one free day next week. Would you rather spend it outdoors or at home? Why?',
    'Interesting. Some people like to study in silence, and others like to have music or voices around them. Which helps you more, and why?',
    'Thank you. Lastly, imagine that you could choose between a job with a high salary and a job with a lot of free time. Which would you choose, and why?',
  ]),
  questions('agree', 'Agree or disagree', '3 of 12', 'Take one side clearly, explain why, and give an example. One sentence about the other side is enough.', 'caf', 'how people live and communicate today', [
    'Thank you for speaking with me today. First, some people believe that it is easier to make friends online than in person. Do you agree or disagree, and why?',
    'I see. Some people say that you can learn a language well without ever visiting a country where it is spoken. Do you agree or disagree, and why?',
    'Interesting. It is sometimes said that people today are busier than their grandparents were. Do you agree or disagree, and why?',
    'Good points. Lastly, many people share photographs of their daily lives on social media. Do you agree that this is a good way to stay in touch with friends? Why or why not?',
  ]),
  questions('policy', 'Should it be done?', '2 of 12', 'Answer yes or no, and say who would benefit and how. A local example makes a general topic easier.', 'aum', 'life in towns and cities', [
    'Thanks for taking part in this study. First, do you think it is important for every town to have a public library? Why or why not?',
    'I see. Some schools now have classes four days a week instead of five. Do you think that more schools should do this? Why or why not?',
    'Interesting. Many museums ask visitors to buy a ticket. Do you think that museums should be free for everyone? Why or why not?',
    'Good points. Lastly, repairing old buildings can cost more than building new ones. Do you think that cities should spend money on protecting their old buildings? Why or why not?',
  ]),
  questions('solutions', 'Suggest ideas or predict effects', '2 of 12', 'Count your points aloud: “One way is..., another is...”. Give each about 20 seconds, with a reason.', 'usf', 'work, study and life at home', [
    'Thank you for joining the study. First, many students feel stressed before an exam. What are one or two ways to feel calmer? Give reasons for your answer.',
    'I see. Many families would like to use less water and electricity. What are two simple things that a family could do, and why would they work?',
    'Interesting. More and more people work from home. How do you think this might affect family life in positive ways and negative ways? Please give one example of each.',
    'Good points. Lastly, some people believe that robots will do most of the housework one day. How might this change the way people live? Please give one positive and one negative example.',
  ]),
];
export const QUESTION_TYPES = Object.fromEntries(INTERVIEW_SETS.map((s) => [s.type, s.title]));
