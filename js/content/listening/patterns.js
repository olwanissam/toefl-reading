// Listening practice, sorted by the patterns of the official ETS practice tests. The counts come from
// the three full sets that ETS publishes (two practice tests and the teachers' set): 48 short lines,
// 18 questions on conversations, 12 on announcements and 24 on talks. All recordings here are new.
import { announcement, conversation, number, q, respond, talk } from '../mock/build.js';

export const OFFICIAL = { lines: 48, conversation: 18, announcement: 12, talk: 24, indirect: '17 of 36', next: 3 };

/** Names of the types that kindOf (lib/listening-types.js) gives to every question. */
export const KIND_NAMES = {
  wh: 'Who, what, when, where, why, how',
  yesno: 'Yes or no questions',
  statement: 'Statements',
  offer: 'Offers, requests and suggestions',
  main: 'Main idea or purpose',
  detail: 'Details and reasons',
  why: 'Why a speaker mentions something',
  plan: 'Requests, offers and next steps',
  implied: 'What a speaker implies',
  next: 'What the talk will cover next',
};

const set = (id, title, official, rule, tasks) => ({ id, title, official, rule, practice: true, listening: { tasks: number(`${id}-`, tasks) } });

export const REPLY_SETS = [
  set('lr-wh', 'Who, when, where, why', '20 of 48', 'Hold on to the first word. Who needs a person, when needs a time, and a reply about something else is wrong even if it repeats a word.', [
    respond('usm', "Who's giving the talk on Friday?", ["Someone from the history museum.", "It starts at noon on Friday, I think.", "Yes, I gave it to him.", "We talked for about an hour."], "Who asks for a person. The time of the talk would answer a question with when."),
    respond('ukf', "Where did you find that umbrella?", ["Under a seat on the bus.", "It rained all afternoon.", "I'm fine, thanks.", "It's too big for one person."], "Where asks for a place. Fine only sounds like find."),
    respond('aum', "When does the pharmacy close?", ["In twenty minutes, so hurry.", "It's close to the station.", "They sell sunscreen too.", "Because of the holiday."], "The question is about a time. Close to means near, which would answer where."),
    respond('caf', "How do I get a parking permit?", ["You fill out a form online.", "The parking lot is full.", "It's a very small car.", "Yes, that's permitted."], "How do I asks for the steps. The reply gives the first one."),
    respond('ukm', "Why was the first class so short?", ["The projector stopped working.", "It's in a classroom on the first floor.", "I'm taller than my brother.", "For about ninety minutes."], "Why asks for a reason. A broken projector explains why the class ended early."),
    respond('usf', "How long have you been learning Italian?", ["Since last September.", "It's a long way from here.", "Twice a week, on Mondays and Wednesdays.", "My teacher is from Rome."], "How long asks for a period, and since last September gives its start. Twice a week answers how often."),
    respond('usm', "Whose jacket is this on the chair?", ["Sofia was sitting there earlier.", "It goes well with those shoes.", "Under the table, I think.", "The chair is quite comfortable."], "Whose asks for the owner. The reply names the person it probably belongs to."),
    respond('ukf', "Which bus goes to the science museum?", ["Take the number twelve.", "It opens at ten.", "I went there last summer.", "Yes, it goes quite fast."], "Which bus asks you to choose one. Only a bus number does that."),
  ]),
  set('lr-yesno', 'Yes or no questions', '10 of 48', 'Isn’t, didn’t and a tag such as “doesn’t it?” only show what the speaker expects. Forget the negative and ask yourself: is it true or not?', [
    respond('usf', "Isn't the library closed on Sundays?", ["Only during the summer.", "It's close to my house.", "I borrowed three of them.", "No, on the second shelf."], "The speaker thinks that it is closed. The reply says that this is true for only one part of the year."),
    respond('ukm', "Did you remember to water the plants?", ["Yes, before breakfast.", "The water's too cold.", "I'd like a glass, please.", "They were planted by my aunt."], "The question is whether it was done. Yes, before breakfast says that it was, and when."),
    respond('caf', "The new cafe has free internet, doesn't it?", ["Yes, just ask for the password.", "No, I paid for lunch yesterday.", "It's a new computer.", "I'll be free at three."], "The tag asks you to confirm. The reply does, and adds something useful."),
    respond('usm', "Have you ever been to an opera?", ["Not yet, but I'd love to go.", "It was opened in May.", "She sings in a choir.", "I've been here since six o'clock."], "Have you ever asks about experience. Not yet answers it."),
    respond('ukf', "Don't you have a dentist appointment today?", ["They moved it to next week.", "Your teeth look fine.", "I was a bit disappointed.", "She's studying to be a dentist."], "The speaker expects it to be today. The reply explains that the date has changed."),
    respond('aum', "Are you taking chemistry or biology this term?", ["Both, actually.", "It takes a long time.", "Yes, I am.", "In the science building."], "The question gives a choice, so yes does not work. Both is a complete answer."),
    respond('usf', "So the trip's been canceled?", ["No, only delayed by an hour.", "I didn't trip on anything.", "We can sell them online.", "Yes, it was a lovely trip."], "The speaker wants to check some news. The reply corrects it."),
    respond('ukm', "Was the exam as hard as you expected?", ["It was easier, to be honest.", "The chairs were very hard.", "I'm expecting a package.", "It lasts two hours."], "The question compares the exam with an expectation. Easier completes the comparison."),
  ]),
  set('lr-statement', 'Statements', '12 of 48', 'There is no question, so ask: what does the speaker want? Usually it is sympathy, help, a decision or more information.', [
    respond('caf', "I've left my notebook on the train.", ["Have you called the lost and found?", "Yes, the train was on time this morning.", "I'll write it down for you.", "Turn left at the station."], "The speaker has a problem. The reply suggests how to solve it."),
    respond('usm', "I'm not free on Wednesday, I'm afraid.", ["Would Thursday work instead?", "Don't be scared of the dark.", "It costs five dollars.", "Wednesday was very busy."], "The speaker turns down a date. The reply offers another one. Afraid here only means sorry."),
    respond('ukf', "Marta says the lake is still too cold for swimming.", ["Then let's just walk around it.", "She swims for the university.", "It's still on the table.", "I had a cold last week."], "This is a piece of news that changes a plan. The reply suggests something else to do."),
    respond('aum', "If you get lost, just call me.", ["Thanks, but I don't have your number.", "I lost it a week ago.", "He's called Peter.", "You can find it on the map by the entrance."], "The speaker offers help by phone. The reply points out what is missing."),
    respond('usf', "My brother's just opened a bakery on Hill Street.", ["I'll have to try it.", "The street is closed today.", "It was open all night.", "I bake at a low temperature."], "This is good news. The reply shows interest in going there."),
    respond('ukm', "The elevator's out of order again.", ["I guess we're taking the stairs.", "Put them in alphabetical order.", "I'd like to order now.", "It's on the fifth floor."], "Out of order means broken. The reply accepts the result."),
    respond('caf', "I can't get this window to open.", ["Try pushing it at the bottom.", "The shop opens at nine on weekdays.", "It's a lovely view.", "I got it for my birthday."], "The speaker needs help with a window. The reply gives practical advice."),
    respond('usm', "I heard you won the photography prize.", ["I still can't believe it.", "The camera is on sale.", "I didn't hear the bell.", "One of them is missing."], "The speaker is indirectly congratulating someone. The reply is a natural reaction to good news."),
  ]),
  set('lr-offer', 'Offers, requests and suggestions', '6 of 48', 'The reply accepts, refuses or asks for more information. “I’m supposed to...” and “I have to...” are polite ways to say no.', [
    respond('ukf', "Would you like some help with those boxes?", ["That's kind, but they're empty.", "He was very helpful.", "I like the blue one.", "They were in the basement all winter."], "This is an offer. That's kind, but is a polite way to refuse it, and the reason follows."),
    respond('usf', "Could you send me the slides from yesterday?", ["Sure, what's your email address?", "I slid on the ice.", "It was sent to the wrong house.", "Yesterday was my day off."], "This is a request. The reply agrees and asks for what is needed to do it."),
    respond('ukm', "Let's meet in front of the theater at seven.", ["Could we make it half past?", "I sat in the front row.", "The meeting went well.", "Seven of them were broken."], "This is a suggestion with a time. The reply asks for a later one."),
    respond('caf', "Why don't you ask your roommate to help?", ["She's away until Sunday.", "Because the room was too small.", "I helped her last night.", "She asked for the bill."], "Why don't you is a suggestion. The reply says why it is not possible. Because does not fit, as nobody asks for a reason."),
    respond('aum', "Can I borrow your calculator for a minute?", ["As long as I get it back.", "I calculated it twice.", "It took more than a minute.", "She borrowed it from the library."], "This is a request. As long as gives permission with a condition."),
    respond('usf', "Would you mind closing the door?", ["Not at all.", "Yes, it's very close.", "I changed my mind.", "It's next door."], "Would you mind asks if it is a problem. Not at all means no problem, so the person will do it."),
    respond('usm', "Do you want to join our study group?", ["When do you usually meet?", "I studied French at school.", "There were six of us.", "I'd want a bigger one."], "This is an invitation. The reply shows interest and asks for a detail."),
    respond('ukf', "How about ordering pizza tonight?", ["I had that for lunch.", "It's about a pizza maker.", "The order has arrived.", "It was a long night."], "How about introduces a suggestion. Saying that you had pizza for lunch is an indirect no."),
  ]),
  set('lr-indirect', 'Indirect replies', '17 of 36 questions', 'Often no reply gives the information that was asked for. Look for the one that explains why, promises to check, or sends the question back.', [
    respond('usm', "What time does the film start?", ["Let me check the website.", "It was filmed in Spain.", "About two hours long.", "The seats were comfortable."], "The person does not know, but offers to find out. Two hours answers how long."),
    respond('ukf', "Did you enjoy the concert last night?", ["I ended up staying home.", "It's a famous orchestra.", "Yes, I'd enjoy that.", "They play again on Friday."], "Staying home means that the person did not go. The reply with yes talks about the future."),
    respond('caf', "How much is the monthly gym membership?", ["Students don't have to pay.", "Three times a week.", "I'm a member of the band.", "The first of the month."], "Instead of a price, the reply gives a fact that makes the price unimportant."),
    respond('ukm', "Where can I find Professor Lin?", ["She's on leave this semester.", "I found it very useful.", "She teaches economics.", "At four o'clock on Tuesday."], "On leave means away from work. So the reply is: you can't find her here."),
    respond('usf', "Have you finished reading chapter five?", ["I thought it was due next week.", "The finish line is over there.", "It has eight chapters.", "Five of us went."], "The person thought there was more time. This suggests that the chapter is not finished."),
    respond('aum', "Can you give me a ride to campus?", ["My car's in the shop.", "I rode a horse once.", "It's a beautiful campus.", "I gave it to Tom."], "In the shop means that the car is being repaired. That is a polite no with a reason."),
    respond('usm', "Who should I talk to about changing my major?", ["Have you met your adviser yet?", "Yes, I've changed a lot.", "The major roads are closed.", "We talked about it for hours."], "The question about the adviser is really an answer: that is the right person."),
    respond('ukf', "Is there anything good on the menu?", ["Everything I've tried so far.", "The waiter was very good.", "It's in alphabetical order.", "There isn't any parking."], "Everything I've tried so far means that the food is good. The reply never says yes."),
  ]),
];

export const LONGER_SETS = [
  set('lc-problem', 'Problems and details', '9 of 18 conversation questions', 'The problem usually comes in the first two lines. After that, every line adds one fact or one solution.', [
    conversation('Conversation about a printer', 'Listen to a conversation between two students.', [
      ['usf', "Is the printer in the computer lab working?"],
      ['ukm', "It works, but only in black and white. The color ink ran out yesterday."],
      ['usf', "Oh no. My biology poster is full of colored diagrams, and it's due at noon."],
      ['ukm', "There's a copy shop across from the main gate. It's a bit expensive, but they print posters while you wait."],
      ['usf', "I don't care what it costs. Thanks!"],
    ], [
      q("What is the woman's problem?", ["She cannot print in color at the lab.", "She has not finished her diagrams.", "She was given the wrong deadline.", "She has no money for a new printer."], "The lab printer has no color ink, and her poster has colored diagrams."),
      q("What does the man say about the copy shop?", ["It can print a poster right away.", "It is cheaper than the computer lab.", "It is inside the main building.", "It closes at noon."], "They print posters while you wait means that she can have it immediately. He calls the shop a bit expensive."),
    ]),
    conversation('Conversation about a class time', 'Listen to a conversation between a student and a university employee.', [
      ['aum', "Hi. I just got my schedule, and I think there's a mistake."],
      ['caf', "Let me have a look. What's wrong with it?"],
      ['aum', "I've got statistics and Spanish at the same time. Both on Tuesday at ten."],
      ['caf', "You're right. That shouldn't happen. There's only one statistics class, but Spanish is also taught on Thursday afternoons."],
      ['aum', "Thursday's fine. I only have a morning class that day."],
      ['caf', "Then I'll move you. You'll get a new schedule by email."],
    ], [
      q("What problem does the student have?", ["Two of his classes are at the same time.", "One of his classes has been canceled.", "He cannot find the statistics classroom.", "He was put in the wrong language class."], "Statistics and Spanish are both on Tuesday at ten."),
      q("Why does the employee change the Spanish class?", ["Statistics is offered at only one time.", "The Tuesday Spanish class is full.", "The student prefers to study in the morning.", "The Spanish teacher works only on Thursdays."], "There's only one statistics class, so the other one has to move."),
    ]),
    conversation('Conversation about a phone', 'Listen to a conversation between two friends.', [
      ['ukf', "I tried to call you twice this morning. Is everything all right?"],
      ['usm', "Sorry. My phone fell in the kitchen sink last night."],
      ['ukf', "Oh dear. Does it still turn on?"],
      ['usm', "It does, and I can read messages. But I can't hear anything when someone calls."],
      ['ukf', "My cousin repairs phones. He fixed mine for twenty dollars."],
      ['usm', "Really? The store wanted eighty just to open it."],
    ], [
      q("What is wrong with the man's phone?", ["It has no sound during calls.", "It does not turn on.", "It no longer receives messages.", "Its screen is broken."], "He can turn it on and read messages, but he can't hear anything when someone calls."),
      q("What does the man say about the store?", ["It charges a lot of money.", "It could not open the phone.", "It fixed his phone once before.", "It is closed in the morning."], "The store wanted eighty dollars just to open it, compared with twenty for the cousin."),
    ]),
  ]),
  set('lc-plans', 'Suggestions, offers and next steps', '4 of 18 conversation questions', 'Follow each idea to its end: accepted or refused? The last two lines usually hold the answer.', [
    conversation('Conversation about a birthday', 'Listen to a conversation between two roommates.', [
      ['caf', "It's Nina's birthday tomorrow. Should we bake a cake?"],
      ['ukf', "In our oven? Remember what happened to the bread."],
      ['caf', "Good point. We could buy one from the bakery downstairs."],
      ['ukf', "They need two days' notice for birthday cakes. Why don't we take her out for dessert instead?"],
      ['caf', "She'd love that. The place by the river has great pies. I'll call and get us a table."],
    ], [
      q("What does the second woman suggest?", ["Going out for dessert", "Ordering a cake for next week", "Baking bread instead of a cake", "Having a party by the river"], "She says why don't we take her out for dessert instead. The cake ideas are both refused."),
      q("What will the first woman probably do next?", ["Contact a restaurant", "Clean the oven", "Go down to the bakery", "Invite more friends"], "I'll call and get us a table means that she will make a reservation."),
    ]),
    conversation('Conversation in a library', 'Listen to a conversation between a student and a librarian.', [
      ['usm', "Excuse me, I need this book, but the website says all the copies are out."],
      ['ukf', "Yes, it's on the reading list for two courses. I can put your name on the waiting list."],
      ['usm', "How long would that take?"],
      ['ukf', "Two or three weeks, probably."],
      ['usm', "My essay's due next Monday."],
      ['ukf', "Then you'd better ask for a copy from another library. It usually takes two days. You just fill out this short form."],
      ['usm', "Perfect. Do you have a pen?"],
    ], [
      q("What does the librarian advise the student to do?", ["Request the book from another library", "Ask for more time for the essay", "Buy a copy of the book online", "Share the book with another student"], "She says that he had better ask for a copy from another library. The waiting list would take too long."),
      q("What will the student probably do next?", ["Complete a form", "Return a book", "Write his essay", "Check the website"], "He says perfect and asks for a pen, so he is going to fill out the form."),
    ]),
    conversation('Conversation about moving', 'Listen to a conversation between two friends.', [
      ['usf', "How's the packing going?"],
      ['aum', "Slowly. And the van I booked for Saturday has just been canceled."],
      ['usf', "My sister has a van. She uses it for her flower business."],
      ['aum', "Wouldn't she need it on a Saturday?"],
      ['usf', "In the morning, yes. After two it just sits outside her shop. Do you want me to ask her?"],
      ['aum', "Would you? I could pay for the gas."],
      ['usf', "She'd rather have a hand with some heavy flower pots, I think."],
    ], [
      q("What does the woman offer to do?", ["Speak to her sister", "Help the man pack", "Drive the van on Saturday morning", "Pay for the gas"], "Do you want me to ask her is the offer. The gas is what the man offers to pay."),
      q("What does the woman suggest that the man do in return?", ["Carry some pots", "Buy some flowers", "Wash the van", "Work in the shop every Saturday"], "Have a hand with something means get help with it. The sister would like help with heavy pots."),
    ]),
  ]),
  set('lc-meaning', 'What the speaker really means', '5 of 18 conversation questions', 'When a line sounds strange, do not translate it word by word. Ask why the person says it at that moment.', [
    conversation('Conversation about a run', 'Listen to a conversation between two friends.', [
      ['ukm', "Six o'clock tomorrow, by the park gate?"],
      ['caf', "Six in the morning? You do know it's a Saturday."],
      ['ukm', "It's the best time. No cars, no crowds."],
      ['caf', "And no sun either. How about nine?"],
      ['ukm', "By nine it's already hot. Seven thirty?"],
      ['caf', "Fine. But you're buying breakfast."],
    ], [
      q("Why does the woman say “You do know it's a Saturday”?", ["To show that she finds the time too early", "To remind the man of another plan", "To correct the man about the date of their meeting", "To explain why the park is closed"], "She is surprised by six in the morning. The day is not news to him: she means that people sleep longer on Saturdays."),
      q("What does the woman imply at the end?", ["She accepts the man's last suggestion.", "She would prefer to meet for breakfast only.", "She has decided to stay at home.", "She will pay for both of them."], "Fine means that she agrees to seven thirty. Buying breakfast is her condition."),
    ]),
    conversation('Conversation about a play', 'Listen to a conversation between two students.', [
      ['usf', "So, what did you think of the play?"],
      ['usm', "Well, the costumes were beautiful."],
      ['usf', "That bad?"],
      ['usm', "I looked at my watch eleven times. And I'd read the story before, so I knew how it would end."],
      ['usf', "I'm supposed to review it for the student paper tomorrow night."],
      ['usm', "Then take some coffee. It's nearly three hours."],
    ], [
      q("Why does the man mention the costumes?", ["He wants to avoid saying that the play was poor.", "He helped to make them.", "He thinks the woman should write only about them.", "He was surprised by how much they cost."], "He praises only the costumes, and the woman understands at once: that bad? He is being polite about a play he did not like."),
      q("What does the man imply when he tells the woman to take some coffee?", ["The play may make her sleepy.", "The theater is very cold.", "There is no cafe at the theater.", "The play starts late at night."], "Coffee keeps you awake. He found the play long and boring."),
    ]),
    conversation('Conversation in a kitchen', 'Listen to a conversation between two roommates.', [
      ['ukf', "Did you eat the soup that was in the fridge?"],
      ['aum', "The soup? In the blue bowl?"],
      ['ukf', "So you did see it."],
      ['aum', "I thought it was from last week, so I threw it out. Was it important?"],
      ['ukf', "It was only my dinner."],
      ['aum', "Oh. Do you like noodles? I'm quite good at noodles."],
    ], [
      q("What does the woman mean when she says “It was only my dinner”?", ["She is annoyed about what the man did.", "She was not very hungry.", "The soup was too small for two people.", "The man should not worry about it."], "Only is not meant seriously here. Dinner matters to her, and now it is gone."),
      q("What does the man imply at the end?", ["He is willing to cook for the woman.", "He would like to go to a restaurant.", "He does not enjoy soup.", "He has already eaten."], "Saying that he is good at noodles is an indirect offer to make a new dinner."),
    ]),
  ]),
  set('la-purpose', 'Announcements: purpose and what to do', '9 of 12 announcement questions', 'The purpose is in the first two sentences. What listeners should do comes at the end, after please, remember or make sure.', [
    announcement('Announcement in a computer lab', 'Listen to an announcement in a computer lab.', [
      ['usf', "Good afternoon, everyone. The computers in this room will be updated tonight, so the lab will close at six instead of ten. The update deletes any files on the desktop. Please save your work on your own drive or send it to yourself by email before you leave. If you need a computer this evening, the lab in the engineering building is open until midnight."],
    ], [
      q("What is the main purpose of the announcement?", ["To say that the lab will close early", "To introduce a new computer lab", "To explain how to update a computer", "To report a problem with email"], "The lab will close at six instead of ten because of an update. The other details follow from that."),
      q("What are students asked to do before they leave?", ["Save their files somewhere else", "Turn off their computers", "Write down their email address", "Move to the engineering building"], "Files on the desktop will be deleted, so students should save their work on their own drive or email it."),
    ]),
    announcement('Announcement at a museum', 'Listen to an announcement at a museum.', [
      ['ukm', "Ladies and gentlemen, the free tour of the Egyptian rooms will begin in ten minutes. It lasts about forty minutes and is suitable for all ages. If you'd like to join, please pick up a headset from the information desk first, so that you can hear the guide. The tour starts at the foot of the main staircase."],
    ], [
      q("What is the main purpose of the announcement?", ["To invite visitors to a tour", "To announce that a room is closing", "To ask visitors to speak quietly", "To advertise a new guidebook"], "The speaker tells visitors about a free tour that is about to begin."),
      q("What should visitors do if they are interested?", ["Get a headset", "Buy a ticket", "Wait in the Egyptian rooms", "Give their names to the guide"], "They should pick up a headset from the information desk first. The tour is free."),
    ]),
    announcement('Announcement in a chemistry class', 'Listen to an announcement in a classroom.', [
      ['caf', "Before we start, a quick word about Thursday. We'll be working in the lab for the first time, not in this room. The lab is in the basement, and it isn't easy to find, so come a few minutes early. You must read the safety rules before then. They're on the course page, with a short quiz at the end. If you haven't passed the quiz, I can't let you in."],
    ], [
      q("What is the announcement mainly about?", ["The first lab session", "A change to the course grades", "A new room for all future classes", "The results of a quiz"], "The professor explains where the first lab session is and how to prepare for it."),
      q("What must students do before Thursday?", ["Pass a short quiz", "Find a lab partner", "Print the safety rules", "Buy safety equipment"], "Students who haven't passed the quiz cannot come in."),
    ]),
  ]),
  set('la-details', 'Announcements: reasons and details', '3 of 12 announcement questions', 'Ask why each fact is there. A speaker who mentions popularity or weather wants you to do something because of it.', [
    announcement('Announcement about a book sale', 'Listen to an announcement on a campus radio station.', [
      ['ukf', "The library's yearly book sale is this Friday from ten to four. There are more than two thousand books, and most of them cost a dollar. Last year, the cookbooks were gone before eleven. So if there's something you really want, don't leave it until the afternoon. And bring a strong bag, because we've run out of them. All the money goes toward new chairs for the reading room."],
    ], [
      q("Why does the speaker mention last year's cookbooks?", ["To encourage people to come early", "To explain why there are none this year", "To show that the prices were too low", "To ask people to donate books"], "They were gone before eleven, so people should not wait until the afternoon."),
      q("What will the money be used for?", ["Furniture", "New books", "Shopping bags", "A radio program"], "All the money goes toward new chairs for the reading room."),
    ]),
    announcement('Announcement at a hiking club', 'Listen to an announcement at a student club.', [
      ['aum', "One more thing about Sunday's hike. We're still going to Eagle Point, but we'll take the forest path and not the one along the cliff. The forecast says strong winds, and I don't want anybody near the edge. The forest path is a little longer, so we'll be back at about five, not four. The bus still leaves at eight from the south gate."],
    ], [
      q("Why does the speaker mention strong winds?", ["To explain why the group will use another path", "To warn that the hike may be canceled on Sunday", "To tell people what clothes to bring", "To explain why the bus will be late"], "The cliff path is dangerous in strong winds, so the group will go through the forest."),
      q("What will be different because of the change?", ["The time that the group returns", "The place where the hike ends", "The time that the bus leaves", "The number of people who can come"], "The forest path is longer, so they will be back at about five instead of four. The bus still leaves at eight."),
    ]),
    announcement('Announcement in a writing class', 'Listen to an announcement in a classroom.', [
      ['usm', "Now, your short stories. I've read them all, and I enjoyed them. There's one thing, though. Eleven of the fourteen stories begin with somebody waking up. It isn't wrong, but by the tenth alarm clock, a reader starts to feel sleepy. So for Monday, please write three new openings for your story. Not the whole story, just the first two sentences, three times. Then we'll vote on the best ones together."],
    ], [
      q("Why does the professor mention an alarm clock?", ["To point out that many stories start in the same way", "To remind students to come on time", "To give an example of a really good opening for a story", "To say that the stories were too long"], "Eleven stories begin with somebody waking up. The tenth alarm clock is a humorous way to say that this is no longer interesting."),
      q("What will happen on Monday?", ["The class will choose its favorite openings.", "The students will hand in a complete new story.", "The professor will read a story aloud.", "The students will get their grades."], "We'll vote on the best ones together. Students write only new openings, not a whole story."),
    ]),
  ]),
  set('lt-science', 'Short talks: science and nature', null, 'Every official talk asks for the main topic first. In half of them, the last sentence says what comes next, and there is a question on it.', [
    talk('Talk about leaves', 'Listen to a talk in a biology class.', [
      ['usf', "In autumn, the leaves of many trees turn yellow, orange or red. We often say that the leaves change color. For yellow and orange, though, that isn't quite right. Those colors were there all summer. We just couldn't see them."],
      ['usf', "Here's why. Leaves contain a lot of chlorophyll, the green substance that catches sunlight. A tree has to keep making it, because it breaks down all the time. When the days get shorter, the tree stops. The green fades, and the yellow underneath appears. It's like taking a green cloth off a yellow table."],
      ['usf', "Red is a different story. Most red colors aren't hidden in the leaf. The tree makes them in autumn, just before the leaf falls. That seems like a waste of energy, and scientists still argue about the reason. One idea is that the red works like sunscreen. It protects the leaf while the tree takes back the last useful substances."],
      ['usf', "You may have noticed that some autumns are far more colorful than others. That has a lot to do with the weather, so let's look at that now."],
    ], [
      q("What is the main topic of the talk?", ["Where the colors of autumn leaves come from", "How trees survive the winter", "Why trees need sunlight in summer", "How the weather affects the growth of trees"], "The speaker explains where yellow, orange and red come from. The weather is only mentioned at the end, as the next topic."),
      q("Why does the speaker mention a cloth on a table?", ["To explain how a hidden color becomes visible", "To show how fallen leaves protect the ground", "To describe how scientists collect leaves", "To compare the shapes of different leaves"], "Taking the green cloth away shows the yellow table. In the same way, yellow appears when the green fades."),
      q("What does the speaker say about red leaves?", ["Their color is produced in autumn.", "Their color is present all summer.", "They fall earlier than yellow leaves.", "They contain more chlorophyll."], "Most red colors aren't hidden in the leaf. The tree makes them just before the leaf falls."),
      q("What will the speaker probably discuss next?", ["The effect of weather on autumn colors", "The reasons why leaves fall from the trees", "The uses of leaves in sunscreen", "The colors of leaves in spring"], "Some autumns are more colorful because of the weather, and the speaker says: let's look at that now."),
    ]),
    talk('Talk about bats', 'Listen to a talk in a zoology class.', [
      ['ukm', "How do you catch an insect in complete darkness? If you're a bat, you shout at it. Most small bats send out very high sounds and listen for the echo. This is called echolocation. From the echo, a bat can tell how far away an object is, how big it is, and which way it's moving."],
      ['ukm', "These calls can be extremely loud. Some are as loud as a smoke alarm. We don't notice, because they're too high for human ears. But a sound like that could damage the bat's own hearing. So in many bats, a tiny muscle in the ear tightens just before each call, and relaxes in time to catch the echo."],
      ['ukm', "A bat also changes its calls as it hunts. While it's searching, it may call about ten times a second. Once it finds an insect and gets closer, it calls faster and faster, up to two hundred times a second. It needs fresh information, because its dinner is trying to escape."],
      ['ukm', "And some of those dinners are surprisingly good at escaping. In fact, certain moths can hear a bat coming. In a moment, we'll see what they do about it."],
    ], [
      q("What is the talk mainly about?", ["How bats use sound to hunt", "Why bats sleep during the day", "How bats protect themselves from noise", "What kinds of insects bats prefer"], "The talk explains echolocation and how bats use it to find insects."),
      q("Why does the speaker mention a smoke alarm?", ["To show how loud the calls of bats can be", "To describe a sound that frightens bats", "To explain why people can hear bats", "To compare natural and electronic signals"], "Some calls are as loud as a smoke alarm. People don't hear them because they are too high."),
      q("What happens when a bat gets close to an insect?", ["It makes more calls each second.", "It stops calling and uses its eyes.", "Its calls become louder.", "It relaxes a muscle in its wing."], "It calls faster and faster, because it needs fresh information about a moving insect."),
      q("What will the speaker most likely discuss next?", ["How some moths avoid bats", "How bats learn to call", "How moths find food at night", "How scientists record bats"], "Certain moths can hear a bat coming, and the speaker will say what they do about it."),
    ]),
  ]),
  set('lt-people', 'Short talks: people and society', null, 'Write one word for each part of the talk: idea, example, second example, next. “Why does the speaker mention...” asks which idea the example belongs to.', [
    talk('Talk about sunk costs', 'Listen to a talk in an economics class.', [
      ['caf', "Imagine you've paid fifteen dollars for a movie ticket. After half an hour, you know it's terrible. Do you leave? Many people stay, because they don't want to waste the fifteen dollars. But think about it. The money is gone, whether you stay or not. The only thing you can still save is your evening."],
      ['caf', "Economists call that money a sunk cost. It means something that you've already spent and can't get back. In theory, sunk costs shouldn't influence our decisions. Only the future should matter. In practice, they influence us all the time. We finish books that bore us, and we keep repairing old cars because we've already paid for so many repairs."],
      ['caf', "Large organizations do it too. One famous example is Concorde, the supersonic airplane. The British and French governments went on spending money on it, long after it was clear that it would never pay for itself. Some people even call this mistake the Concorde fallacy."],
      ['caf', "So why do we do it? One reason is that stopping feels like admitting a mistake. Now, there are a few simple questions that can help us make better choices, and I'd like to go through them with you."],
    ], [
      q("What is the main topic of the talk?", ["How money we have already spent affects our choices", "How to save money on entertainment", "Why large projects often take longer than they should", "How governments make economic plans"], "The movie, the car and Concorde are all examples of sunk costs influencing decisions."),
      q("Why does the speaker mention old cars?", ["To give an everyday example of the mistake", "To show that repairs are a good investment", "To compare them with modern airplanes", "To explain how prices fall over time"], "People keep repairing them because they have already paid for so many repairs. This is the same mistake as staying in a bad movie."),
      q("According to the speaker, why is it hard to stop?", ["It feels like saying that we were wrong.", "Other people expect us to continue.", "We forget how much money we have already spent.", "We hope that prices will go up."], "Stopping feels like admitting a mistake."),
      q("What will the speaker probably do next?", ["Suggest ways to make better decisions", "Describe the history of Concorde", "Explain how movie tickets are priced", "Give more examples of failed projects"], "The speaker wants to go through a few simple questions that can help us make better choices."),
    ]),
    talk('Talk about familiarity', 'Listen to a talk in a psychology class.', [
      ['usm', "Have you ever disliked a song the first time you heard it, and then found yourself singing along a few weeks later? Psychologists have a name for this. It's the mere exposure effect. Simply put, we tend to like things more because we've seen or heard them before."],
      ['usm', "The classic studies were done by Robert Zajonc in the nineteen sixties. He showed people words and symbols that meant nothing to them. Some appeared only once or twice, and others many times. Then he asked how much people liked them. The ones they'd seen more often were rated higher, even though nobody had learned anything about them."],
      ['usm', "Why would this happen? One explanation is that familiar things are easier for the brain to process, and that ease feels pleasant. Another is about safety. For an animal, something it has met many times without being hurt is probably not dangerous."],
      ['usm', "This is one reason why companies pay to show you the same logo again and again. They aren't giving you information. They just want you to recognize it. But there is a limit. Hear that song too often, and you'll want to turn off the radio. So let's talk about where that limit is."],
    ], [
      q("What is the talk mainly about?", ["Why we like things that we already know", "How songs become popular", "How companies design logos for new products", "Why people forget words and symbols"], "The mere exposure effect means that we like things more because we have seen or heard them before."),
      q("What did the people in the studies see?", ["Words and symbols without any meaning", "The logos of some well-known companies", "Pictures of dangerous animals", "Words from popular songs"], "Zajonc showed them words and symbols that meant nothing to them."),
      q("Why does the speaker mention an animal?", ["To support an explanation based on safety", "To describe a second experiment", "To show that only humans have preferences", "To give an example of a company logo"], "Something an animal has met many times without being hurt is probably safe. This is the second explanation."),
      q("What will the speaker most likely discuss next?", ["When repetition stops working", "How to write a good song", "Why radio is losing listeners", "How much companies spend on advertising"], "There is a limit to the effect, and the speaker wants to talk about where that limit is."),
    ]),
  ]),
];

export const LISTENING_SETS = [...REPLY_SETS, ...LONGER_SETS];
