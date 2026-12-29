// Writing practice sorted by pattern. The sentence patterns come from counting the 30 Build a
// Sentence items in the three official ETS practice sets for the 2026 format (see OFFICIAL).
// All sentences and tasks here are original.
import { build } from '../mock/build.js';

export const OFFICIAL = { items: 30, questions: 16, spareWord: 9 };

const s = (context, before, chips, after, note, extra = null) => build(context, before, chips, after, extra, note);
const pattern = (id, title, official, rule, example, sentences) =>
  ({ id: `wb-${id}`, pattern: id, practice: true, title, official, rule, example, writing: { sentences: sentences.map((x) => ({ ...x, pattern: id })) } });

export const SENTENCE_SETS = [
  pattern('wh', 'Questions with what, when, which, how', '7 of 30', 'Question word, helping verb, subject, main verb. If the question word is itself the subject, no helping verb is needed.', 'When does the class begin? Which café opens first?', [
    s("I'm moving to a new apartment next month.", '', ['which', 'neighborhood', 'is', 'it in'], '?', 'Which goes directly before its noun. The verb comes before the subject, and the preposition in stays at the end.'),
    s('I signed up for a photography course.', '', ['how many', 'classes', 'are', 'there each week'], '?', 'How many is followed by a plural noun. There are becomes are there in a question.'),
    s('I finally found a part-time job.', '', ['what', 'kind of work', 'will', 'you', 'be doing'], '?', 'What kind of work is one unit. Then comes will, the subject, and the rest of the verb.'),
    s('My sister just got back from Canada.', '', ['how long', 'did', 'she', 'stay', 'there'], '?', 'Did shows the past, so the main verb is in its base form: stay.'),
    s('The department is hiring two new professors.', '', ['when', 'will', 'they', 'start', 'teaching'], '?', 'Will comes before they. Start can be followed by the -ing form.'),
    s("I've decided to sell my bicycle.", '', ['how much', 'are', 'you', 'asking', 'for it'], '?', 'Ask for a price: the verb is are asking, with the subject in the middle.'),
    s('My brother won a prize at the science fair.', '', ['what', 'was', 'his project', 'about'], '?', 'The preposition about stays at the end of the question.'),
    s('There are three buses that go downtown.', '', ['which one', 'stops', 'closest', 'to', 'the art museum'], '?', 'Which one is the subject, so the verb follows at once and no does is needed.', 'does'),
  ]),
  pattern('yesno', 'Yes or no questions', '6 of 30', 'Helping verb, subject, main verb: do, does, did, have, are or will comes first.', 'Have you chosen a seat yet? Do you want to share a taxi?', [
    s("I'm flying to Madrid on Thursday.", '', ['have', 'you', 'packed', 'your suitcase'], 'yet?', 'Yet at the end goes with the present perfect: have you packed.'),
    s('My laptop keeps shutting down.', '', ['did', 'you', 'try', 'replacing', 'the battery'], '?', 'After did comes the base form try. Try doing something means to test a solution.'),
    s('The career fair is tomorrow.', '', ['do', 'you', 'have', 'your questions', 'ready'], '?', 'Have something ready: the adjective comes after the noun.'),
    s("I'm looking for a quiet place to study.", '', ['have', 'you', 'been to', 'the new', 'reading room'], '?', 'Have been to means that you have visited a place.'),
    s('Professor Lin changed the reading list.', '', ['will', 'we', 'need', 'to buy', 'another book'], '?', 'Will comes first, then the subject. Need is followed by to and a verb.'),
    s('I have to give a presentation on Friday.', '', ['are', 'you', 'planning', 'to use', 'any slides'], '?', 'Planning needs a form of be: are you planning. Do would need the base form plan.', 'do'),
    s("I can't come to the game this weekend.", '', ['is', 'there someone', 'who', 'can', 'take your place'], '?', 'There is becomes is there. Who can take your place describes someone.'),
    s('The science building is closing early today.', '', ['does', 'that', 'mean', 'we', "can't", 'use the lab'], '?', 'Does that mean is followed by a normal statement: we can’t use the lab.'),
  ]),
  pattern('indirect', 'Polite and indirect questions', '3 of 30', 'After “Do you know” or “Can you tell me”, use statement order: subject before verb, and no do, does or did.', 'Can you tell me whether the shop will be open?', [
    s('The shuttle bus stops near the dormitories.', '', ['do', 'you', 'know', 'how often', 'it', 'runs'], '?', 'After do you know comes statement order: it runs, not does it run.'),
    s('I heard the cafeteria has a new menu.', '', ['can', 'you', 'tell me', 'whether', 'it', 'includes'], 'vegetarian dishes?', 'Whether introduces a yes or no question inside another question.'),
    s("There's a guest lecture this afternoon.", '', ['do', 'you', 'know', 'what time', 'it', 'begins'], '?', 'What time it begins has statement order, so does is not needed.', 'does'),
    s('The bookstore will buy back old textbooks.', '', ['could', 'you', 'tell me', 'how much', 'they', 'pay'], '?', 'Could you tell me is the question. How much they pay has statement order.'),
    s('The scholarship deadline has changed.', '', ['do', 'you', 'know', 'when', 'the new deadline', 'is'], '?', 'In an indirect question the verb be goes to the end: when the new deadline is.'),
    s('Maya is not answering her phone.', '', ['do you', 'have', 'any idea', 'where', 'she', 'went'], '?', 'Do you have any idea is followed by statement order. She went already shows the past, so did is not needed.', 'did'),
    s('The printer is on the second floor.', '', ['could', 'you', 'show me', 'how', 'to use', 'it'], '?', 'Show someone how to do something: how is followed by to and a verb.'),
    s('Our trip may be canceled because of the storm.', '', ['do you', 'know', 'if', 'we', 'will get'], 'a refund?', 'If introduces the yes or no question. After it comes statement order: we will get.'),
  ]),
  pattern('reported', 'Statements that contain a question', '5 of 30', 'After wanted to know, not sure or realized, the question word is followed by subject and verb.', 'He asked where he could park his car.', [
    s('What did your roommate ask you?', 'He wanted', ['to know', 'where', 'I', 'had put', 'his keys'], '.', 'Wanted to know is followed by the question word and statement order: where I had put.'),
    s('Why did the manager call you?', 'She', ['asked', 'if', 'I', 'could', 'work', 'an extra shift'], '.', 'A reported yes or no question begins with if. Can becomes could after asked.'),
    s('Did you understand the homework?', 'No,', ['I', 'have', 'no idea', 'what', 'we', 'are', 'supposed to do'], '.', 'No idea is followed by what and statement order: what we are supposed to do.'),
    s('Are you coming to the picnic?', "I'm", ['trying', 'to find out', 'whether', 'I', 'have to', 'work'], '.', 'Find out whether means to learn if something is true.'),
    s('How is your Spanish class?', 'I', ['did not realize', 'how much', 'I', 'would', 'enjoy', 'it'], '.', 'How much describes enjoy and comes before the subject. Very cannot describe a verb by itself.', 'very'),
    s('What are you looking at?', "I'm", ['checking', 'to see', 'when', 'the next train', 'leaves'], '.', 'Checking to see is followed by when and statement order, so does is not needed.', 'does'),
    s('What did Carlos say on the phone?', 'He', ['told me', 'that', 'he', 'would', 'be', 'late'], '.', 'Tell needs a person: told me. Will becomes would.'),
    s('Did the doctor give you any advice?', 'She', ['explained', 'what', 'I', 'should', 'eat'], 'before the race.', 'What is the object of eat, but it stands at the start of its clause.'),
  ]),
  pattern('negative', 'Negative statements', '7 of 30', 'Not follows the first helping verb. No goes before a noun, not before a verb.', 'I have no plans for tonight. I am not used to cold weather.', [
    s('Do you want to join the hiking club?', 'No, I', ['am', 'not', 'interested', 'in', 'outdoor activities'], '.', 'Not follows am. Interested always takes in.'),
    s('How was the documentary?', 'I did', ['not', 'find', 'it', 'very', 'interesting'], '.', 'Find something interesting: the object comes before the adjective, and no was is needed.', 'was'),
    s('Have you met the new neighbors?', 'I', ["haven't", 'had', 'a chance', 'to talk', 'to them'], 'yet.', 'Yet goes with a negative present perfect. Already is used in positive sentences.', 'already'),
    s('Did the store have your size?', 'No, they', ['did', 'not', 'have', 'any', 'shoes', 'in my size'], '.', 'After not comes any. None cannot stand before a noun.', 'none'),
    s('Can you lend me your calculator?', 'Sorry, I', ["don't", 'have', 'it', 'with me today'], '.', 'Don’t already contains not, so a second not is wrong.', 'not'),
    s('Is your brother good at tennis?', 'He', ['has', 'never', 'been', 'very good', 'at', 'sports'], '.', 'Never stands between has and the past participle.'),
    s('Did you like living downtown?', 'Not really. It', ['was', 'not', 'as', 'convenient', 'as', 'I expected'], '.', 'Not as convenient as compares the place with your expectation.'),
    s('Are there any tickets left?', 'Unfortunately, there', ['are', 'no', 'more', 'seats', "for tonight's show"], '.', 'No goes before a noun phrase: no more seats. None cannot stand before a noun.', 'none'),
  ]),
  pattern('relative', 'Descriptions with who, that, whose', '2 of 30', 'The description stands directly after its noun. The main verb comes after it and agrees with the first noun.', 'The neighbors who live above us are very quiet.', [
    s('Which teacher helped you the most?', 'The teacher', ['who', 'taught', 'me', 'chemistry', 'was'], 'wonderful.', 'Who taught me chemistry describes the teacher. The main verb agrees with teacher: was.', 'were'),
    s('How did you learn to cook?', 'I followed', ['the recipes', 'that', 'my grandmother', 'wrote', 'for me'], '.', 'That already stands for the recipes, so them is not needed after wrote.', 'them'),
    s('What did you buy at the market?', 'I bought', ['a lamp', 'that', 'was made', 'by', 'a local artist'], '.', 'That is the subject of was made, so it is not needed.', 'it'),
    s('Why is this café so popular?', 'It is', ['the only place', 'that', 'stays', 'open', 'after midnight'], '.', 'That refers to one place, so the verb is stays.', 'stay'),
    s('How was your flight?', 'The passenger', ['who was', 'sitting', 'next to me', 'talked'], 'the whole time.', 'Who was sitting next to me describes the passenger. The main verb is talked.'),
    s('Which apartment did you choose?', 'We chose', ['the one', 'that', 'has', 'a view', 'of', 'the river'], '.', 'That is the subject of has, so it is not needed.', 'it'),
    s('Do you still talk to your old classmates?', 'Yes, the people', ['I', 'studied', 'with', 'are still'], 'my closest friends.', 'Who can be left out: the people I studied with. Them would repeat the people.', 'them'),
    s('Did you finish the report?', 'Yes, I sent it to', ['the woman', 'whose', 'name', 'was', 'on', 'the form'], '.', 'Whose shows that the name belongs to the woman. Who cannot stand before a noun in this way.', 'who'),
  ]),
];
export const PATTERN_NAMES = { ...Object.fromEntries(SENTENCE_SETS.map((x) => [x.pattern, x.title])), other: 'Harder structures, such as conditions and wishes' };

const email = (id, kind, title, scenario, person, points, to, subject) => ({
  id: `we-${id}`, practice: true, kind, title,
  directions: ['You will write one email in 7 minutes. There is no spelling check, so leave a minute to read your text again.'],
  writing: { email: { scenario, instruction: `Write an email to ${person}. In your email, do the following.`, points, to, subject } },
});
export const EMAIL_SETS = [
  email('problem', 'Report a problem', 'Online course videos', 'You are taking an online drawing course. You enjoy the lessons, but since last weekend the videos have kept stopping after a few seconds. You reported this on the course website and received no reply, and an assignment is due soon.', 'the course coordinator, Ms. Tran', ['Tell her what you like about the course.', 'Describe the problem you are having.', 'Ask what will happen with your assignment.'], 'courses@brightlinestudio.example', 'Problem with course videos'),
  email('feedback', 'Give honest feedback', 'The hiking route', 'Your friend, Priya, suggested a hiking route for your walking club. The club tried it last Saturday, but the path was badly marked and much longer than expected. You need to tell Priya and plan the next walk together.', 'Priya', ['Explain what was wrong with the route.', 'Describe how the group reacted.', 'Suggest a different plan for the next walk.'], 'Priya', 'Saturday’s hike'),
  email('teamwork', 'Solve a problem with someone', 'The study group', 'You belong to a study group of four students. One member, Marcus, often arrives late and has not prepared his part for the last three meetings. The final exam is in two weeks, and you want to find a solution.', 'Marcus', ['Describe how the group’s preparation is going.', 'Explain how his behavior is affecting the others.', 'Suggest ways he can help before the exam.'], 'Marcus', 'Our study group'),
  email('invitation', 'Invite someone', 'A guest for the science club', 'You are a member of the science club at your college. The club is planning an evening event for students who are thinking about their careers. Your former teacher, Dr. Hansen, now works for a company that builds wind turbines, and you would like her to be the guest speaker.', 'Dr. Hansen', ['Describe the event and invite her to speak.', 'Explain why the students would enjoy hearing from her.', 'Give the practical details, and ask her to reply.'], 'l.hansen@northwindenergy.example', 'Invitation to speak at our club'),
  email('recommendation', 'Recommend someone or something', 'A new team leader', 'You volunteer at an animal shelter. The director, Mr. Osei, is looking for a volunteer to lead the weekend team, and he has asked for suggestions. You think that another volunteer, Lena, would be an excellent choice.', 'Mr. Osei', ['Recommend Lena, and say how you know her.', 'Give an example that shows why she would be a good leader.', 'Suggest what he could do next.'], 'osei@harborshelter.example', 'Weekend team leader'),
  email('request', 'Ask for help or permission', 'A longer loan', 'You are writing a research paper and have borrowed two rare books from the university library. They must be returned tomorrow, and the system does not allow you to renew them. You still need them for a few days.', 'the head librarian, Mr. Castillo', ['Explain which books you have and why you need them.', 'Ask for more time, and say exactly how long.', 'Offer something that would help if another reader needs the books.'], 'castillo@westfieldlibrary.example', 'Request for a longer loan'),
  email('change', 'Change or cancel a plan', 'Moving day', 'You promised to help your friend, Tom, move to a new apartment this Saturday. You have just learned that you have to work that day. You feel bad about it, and you want to help in another way.', 'Tom', ['Apologize, and explain what has happened.', 'Suggest another way or another time to help.', 'Ask a question about his plans for the move.'], 'Tom', 'Saturday’s move'),
];

const discussion = (id, kind, title, course, professor, question, posts) => ({
  id: `wd-${id}`, practice: true, kind, title,
  directions: ['You will write one discussion post in 10 minutes. Aim for at least 100 words, and leave a minute to check your spelling.'],
  writing: { discussion: { course, professor, question, posts } },
});
const POLICY = 'Should it be required or allowed?';
const CHOICE = 'Which of the two is better?';
const JUDGE = 'Is this a good way to do it?';
const OPEN = 'Give your own answer';
export const DISCUSSION_SETS = [
  discussion('money', POLICY, 'Learning to manage money', 'education', 'Dr. Morales', 'Many young people leave school without knowing how to plan a budget or how a loan works. Some schools now make a course on personal finance compulsory. Others say that families should teach this, and that the school day is already full. What do you think? Should all high school students be required to take a course on managing money? Why or why not?', [
    ['Hana', 'I think it should be required. Not every family talks about money, and some parents have never learned these things themselves. A short course would give every student the same start, and it might prevent expensive mistakes later.'],
    ['Lucas', 'I disagree. Students already have too many required subjects, and a lesson about loans means very little to someone who is fifteen. People learn to manage money when they have some of their own.']]),
  discussion('phones', POLICY, 'Phones at concerts', 'media studies', 'Dr. Park', 'Some musicians now ask the audience to lock their phones away during a concert. They say that people enjoy the music more when nobody is filming. Many fans object, because they have paid for the ticket and want to keep a memory of the evening. In your view, should performers be allowed to ban phones at their concerts? Why or why not?', [
    ['Ines', 'Yes, they should. At the last concert I went to, I watched half the show through the screens of the people in front of me. A ban would let everyone see the stage and pay attention.'],
    ['Oliver', 'I would not support a ban. People may need their phones for safety, or to reach the friends they came with. Asking politely is enough, and most fans would respect it.']]),
  discussion('health', CHOICE, 'Sleep or food', 'public health', 'Dr. Adeyemi', 'We often hear that healthy habits help people think clearly and work well. Two habits are mentioned more than any others: getting enough sleep and eating well. Both are clearly useful, but few people manage to improve everything at once. Which do you believe has a larger effect on how well people study or work? Why?', [
    ['Mina', 'For me it is sleep. After a short night I read the same page three times and remember nothing. No breakfast can repair that, however healthy it is.'],
    ['Jonas', 'I believe food plays a larger role. People can manage with a little less sleep, but if they skip meals or eat only snacks, their energy goes up and down all day and they cannot concentrate.']]),
  discussion('travel', CHOICE, 'Plan or explore', 'tourism', 'Dr. Rossi', 'Travelers prepare for a trip in very different ways. Some plan every day in advance and book their tickets early. Others choose a destination and decide what to do when they arrive. Both groups say that their way leads to better experiences. Which approach do you think helps people learn more about a new place? Why?', [
    ['Chloe', 'I am on the side of planning. If I read about a city before I go, I understand what I am looking at. Without preparation, I would walk past important places and never know it.'],
    ['Samir', 'I prefer to decide on the way. The best conversations I have had with local people happened because I had no schedule and could stay longer. A full plan leaves no room for surprises.']]),
  discussion('games', JUDGE, 'Learning with games', 'educational technology', 'Dr. Weiss', 'More and more teachers use computer games in their lessons, for example to practice mathematics or to explore a historical city. Supporters say that games keep students interested for longer. Critics worry that students remember the game and not the subject. Do you think that games are an effective way to teach school subjects? Why or why not?', [
    ['Tariq', 'I think they work well. In a game you can make a mistake, see the result at once and try again. That is much more useful than getting a test back a week later.'],
    ['Emily', 'I am doubtful. When my class used a history game, most of us raced to finish the levels and skipped the texts. We had fun, but we could not explain what we had learned.']]),
  discussion('group', JUDGE, 'Group projects', 'management', 'Dr. Novak', 'Group projects are common at universities. They are supposed to prepare students for working life, where few people work alone. However, students often complain that the work is not shared fairly and that everyone receives the same grade. Do you think that group projects are a good way to assess what students have learned? Why or why not?', [
    ['Kofi', 'Yes, because explaining an idea to others shows whether you have really understood it. In a written test, you can repeat something from the textbook and still get the points.'],
    ['Laura', 'I do not think so. In my last project, two of us did nearly everything, and the teacher could not see that from the final report. A grade should show what one person can do.']]),
  discussion('city', OPEN, 'One improvement for a city', 'urban planning', 'Dr. Lindgren', 'City governments never have enough money for every project, so they have to choose. Imagine that your city could pay for just one major improvement in the next five years. It could be related to transportation, housing, parks, safety or anything else. What improvement would you choose, and why would it make the greatest difference?', [
    ['Yuki', 'I would build more small parks. In my district, children have nowhere to play except the parking lot. A park also gives older people a place to meet, so it helps several groups at the same time.'],
    ['Pedro', 'I would improve the buses. If they came every ten minutes, many people would leave their cars at home. That would make the streets quieter and help those who cannot afford a car.']]),
  discussion('invention', OPEN, 'An invention that changed daily life', 'the history of technology', 'Dr. Banerjee', 'When people discuss important inventions, they usually mention the computer or the airplane. Yet many simpler inventions have also changed the way ordinary people live, such as the washing machine, eyeglasses or the refrigerator. Apart from computers and phones, which invention do you think has improved daily life the most? Why?', [
    ['Nora', 'I would say the washing machine. My grandmother spent one whole day of every week washing clothes by hand. The machine gave women in particular time to study or to work outside the home.'],
    ['Viktor', 'For me it is the refrigerator. Before it existed, families had to buy food every day and threw a lot of it away. It also made it possible to store medicine safely.']]),
];
