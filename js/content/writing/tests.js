// Three complete Writing sections that are not part of a mock. The mix of sentence patterns, and the
// share of sentences with a spare word, follow the official ETS practice sets.
import { build } from '../mock/build.js';

const s = (pattern, context, before, chips, after, note, extra = null) => ({ ...build(context, before, chips, after, extra, note), pattern });

export const WRITING_TESTS = [
  { id: 'wt1', title: 'Writing test 1', writing: {
    sentences: [
      s('yesno', "I'm going to visit my cousins in Toronto.", '', ['are', 'you', 'going', 'to', 'drive', 'there'], '?', 'Are comes before the subject. Going to is followed by the base form drive.'),
      s('wh', 'I just joined the debate team.', '', ['how often', 'does', 'the team', 'meet'], '?', 'How often, then does, the subject and the base form meet.'),
      s('indirect', 'The gym is offering free classes this month.', '', ['do', 'you', 'know', 'which days', 'they', 'are', 'held'], '?', 'After do you know comes statement order: which days they are held.'),
      s('reported', 'Why did Elena stop by your office?', 'She wanted', ['to know', 'when', 'she', 'could', 'pick up', 'her essay'], '.', 'Wanted to know is followed by when and statement order, so did is not needed.', 'did'),
      s('wh', 'I bought a used car last week.', '', ['what', 'did', 'your parents', 'think', 'of it'], '?', 'What do you think of something: of it stays at the end.'),
      s('relative', 'What did you think of the tour?', 'The guide', ['who', 'showed us', 'around', 'the factory', 'was'], 'very knowledgeable.', 'Who showed us around the factory describes the guide. One guide takes was.', 'were'),
      s('negative', 'Did you finish the crossword?', 'No, I', ['could', 'not', 'figure out', 'the last', 'two words'], '.', 'Not follows could, and then comes the base form figure out.'),
      s('yesno', "I'm thinking of learning the guitar.", '', ['have', 'you', 'ever', 'played', 'an instrument'], '?', 'Ever stands between the subject and the past participle.'),
      s('reported', 'Are you going to apply for the internship?', "I'm", ['not sure', 'if', 'I', 'have', 'enough', 'experience'], '.', 'Not sure is followed by if and statement order. Enough stands before a noun.'),
      s('negative', 'Did you like the restaurant?', 'The food', ['was', 'not', 'worth', 'the', 'long wait'], '.', 'Worth is followed directly by a noun. Very cannot describe it.', 'very'),
    ],
    email: { scenario: 'Your college has a website where students can buy used textbooks from one another. You paid for a biology textbook there, but the page showed an error message and you never received a confirmation. The course begins next week.',
      instruction: 'Write an email to the manager of the website, Ms. Okafor. In your email, do the following.',
      points: ['Tell her what you find useful about the website.', 'Describe the problem you experienced.', 'Ask about the status of your order.'], to: 'books@eastgatecollege.example', subject: 'Problem with my order' },
    discussion: { course: 'communication', professor: 'Dr. Whitfield',
      question: 'Speaking in front of other people is a skill that many jobs demand, but a large number of students feel nervous about it and avoid it. For this reason, some universities require every student to take a course in public speaking, whatever they study. What do you think? Should all university students be required to take a public speaking course? Why or why not?',
      posts: [
        ['Beatriz', 'I support the idea. Students who are afraid of speaking will never choose such a course themselves, and they are the ones who need it most. It is better to practice in a classroom than to fail in a job interview.'],
        ['Henrik', 'I am against it. Some students would lose sleep over a course like that, and their other grades could suffer. Speaking could be practiced in small steps in normal classes instead.']] },
  } },
  { id: 'wt2', title: 'Writing test 2', writing: {
    sentences: [
      s('wh', "I'm going to a wedding on Saturday.", '', ['who', 'is', 'getting', 'married'], '?', 'Who is the subject, so the verb follows directly.'),
      s('yesno', "My printer isn't working again.", '', ['would', 'you', 'like', 'to use', 'mine'], '?', 'Would you like is followed by to and a verb. Mine means my printer.'),
      s('indirect', 'The art supplies are on sale this week.', '', ['can', 'you', 'tell me', 'when', 'the sale', 'ends'], '?', 'When the sale ends has statement order, so does is not needed.', 'does'),
      s('negative', 'Are you enjoying your new schedule?', 'I', ['do', 'not', 'like', 'getting up', 'so early'], '.', 'Like can be followed by the -ing form: getting up.'),
      s('wh', 'We adopted a puppy yesterday.', '', ['what', 'are', 'you', 'going', 'to name', 'it'], '?', 'What is the name, and it is the puppy: name it something.'),
      s('reported', 'What did the technician say?', 'He', ['explained', 'why', 'the screen', 'kept', 'turning off'], '.', 'Explained is followed by why and statement order. Keep takes the -ing form.'),
      s('relative', 'Where did you get that jacket?', 'I found it at a shop', ['that', 'sells', 'clothes', 'from', 'the 1970s'], '.', 'That refers to one shop, so the verb is sells.', 'sell'),
      s('yesno', "I'm taking the exam on Monday.", '', ['do', 'you', 'feel', 'ready', 'for it'], '?', 'Feel is followed by an adjective: ready. Ready takes for.'),
      s('reported', 'How did the interview go?', 'I was surprised by', ['how', 'friendly', 'the interviewer', 'was'], '.', 'How stands directly before the adjective, and then comes statement order.'),
      s('negative', 'Has the package arrived?', 'The package', ['has', 'not', 'even', 'left', 'the warehouse'], 'yet.', 'Not even stands between has and the past participle. None cannot make a verb negative.', 'none'),
    ],
    email: { scenario: 'Your coworker, Daniel, works in another office and will soon move to your city. He does not know the city, and he has asked you which neighborhood would be a good place to live. He likes sports and does not have a car.',
      instruction: 'Write an email to Daniel. In your email, do the following.',
      points: ['Recommend a neighborhood.', 'Explain why it would suit him.', 'Offer to help him when he arrives.'], to: 'Daniel', subject: 'Where to live' },
    discussion: { course: 'business', professor: 'Dr. Farouk',
      question: 'Today we will discuss what makes a team successful. A strong leader can set clear goals and make decisions quickly. On the other hand, some people believe that a team succeeds mainly because its members trust one another and work well together, whoever is in charge. Which do you believe plays a larger role in the success of a team? Why?',
      posts: [
        ['Grace', 'I think the leader matters more. Even friendly people waste time if nobody decides what to do first. A good leader also notices problems early and gives each person a suitable task.'],
        ['Mateo', 'In my opinion, trust between the members is more important. If people are afraid to admit a mistake, the leader will not hear about it until it is too late. A team that communicates well can even make up for a weak leader.']] },
  } },
  { id: 'wt3', title: 'Writing test 3', writing: {
    sentences: [
      s('yesno', "I'm hosting a dinner on Friday.", '', ['should', 'I', 'bring', 'something', 'to drink'], '?', 'Should comes before the subject. Something is followed by to and a verb.'),
      s('wh', "I've been reading a lot lately.", '', ['what', 'type of books', 'do', 'you', 'prefer'], '?', 'What type of books is one unit. Then comes do, the subject and the verb.'),
      s('reported', 'Did you find the lecture hall?', "Yes, but I wasn't sure", ['which entrance', 'I', 'was', 'supposed', 'to use'], '.', 'Not sure is followed by the question word and statement order: I was supposed.'),
      s('negative', 'Is the pool open today?', 'No, it', ['is', 'not', 'open', 'to', 'the public'], 'on Mondays.', 'Not follows is. Something is open to a group of people.'),
      s('indirect', 'The train to Boston is delayed.', '', ['do you', 'know', 'how long', 'we', 'will have', 'to wait'], '?', 'After do you know comes statement order: we will have to wait.'),
      s('wh', "I'm redecorating my room.", '', ['what color', 'are', 'you', 'painting', 'the walls'], '?', 'What color comes first, then are, the subject and the -ing form.'),
      s('relative', 'Which presentation did you like best?', 'I liked the one', ['that', 'was', 'given', 'by', 'the exchange student'], '.', 'That is the subject of was given, so it is not needed.', 'it'),
      s('yesno', 'My cousin opened a bakery.', '', ['have', 'you', 'tried', 'any of', 'the pastries'], 'yet?', 'Yet at the end goes with the present perfect: have you tried.'),
      s('reported', 'Why was Ben at the front desk?', 'He wanted', ['to find out', 'where', 'he', 'should', 'leave', 'his luggage'], '.', 'Wanted to find out already gives the reason, so because is not needed.', 'because'),
      s('negative', 'Do you know much about chess?', 'No, I', ['have', 'never', 'learned', 'how', 'to play'], '.', 'Never stands between have and the past participle. Am cannot go with learned.', 'am'),
    ],
    email: { scenario: 'You and your neighbor, Sofia, share a small plot in a community garden. You agreed to take turns watering the plants, but Sofia has not come for three weeks. Some of the vegetables have dried out, and you cannot do all the work alone.',
      instruction: 'Write an email to Sofia. In your email, do the following.',
      points: ['Describe the current state of the garden.', 'Explain how the situation is affecting you.', 'Suggest ways to share the work in the future.'], to: 'Sofia', subject: 'Our garden plot' },
    discussion: { course: 'marketing', professor: 'Dr. Delgado',
      question: 'Before people buy a product or choose a restaurant, many of them read reviews on the internet. Reviews can warn customers about poor quality and help small businesses become known. However, some reviews are written by people who have never used the product, and others are paid for. Do you think that online reviews are a reliable way to choose a product or a service? Why or why not?',
      posts: [
        ['Aisha', 'I think they are reliable if you read enough of them. One review may be false, but when fifty people mention the same problem, it is probably real. That is more information than any advertisement gives.'],
        ['Tobias', 'I do not trust them. People usually write when they are very happy or very angry, so the average customer is missing. I would rather ask a friend who knows what I need.']] },
  } },
];
