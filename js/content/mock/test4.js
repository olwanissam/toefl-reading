import { announcement, build, conversation, number, q, respond, talk } from './build.js';

const router = [
  respond('usm', "Do you know whether Professor Adams is still in her office?", [
    "Her light was on a minute ago.",
    "Yes, it's a very large office.",
    "She teaches two courses this term.",
    "I've known her since high school.",
  ], "The speaker wants to know if the professor is there. A light that was on a minute ago suggests that she probably is."),
  respond('usf', "Why don't we grab something to eat before the lecture?", [
    "I've got to print my essay first.",
    "Because I wasn't very hungry at the time.",
    "It was a lecture about farming.",
    "I grabbed it from the top shelf.",
  ], "Why don't we is a suggestion, not a question about a reason. The reply politely says that there is something else to do first."),
  respond('ukm', "These instructions don't make any sense to me.", [
    "Maybe there's a page missing.",
    "He makes good furniture, actually.",
    "Yes, she instructed us yesterday.",
    "It was cheaper than I expected.",
  ], "This is a complaint about something unclear. The reply offers a possible cause."),
  respond('ukf', "You don't still have the receipt, do you?", [
    "It should be in the bag.",
    "No, it's a simple recipe.",
    "Yes, I was standing very still.",
    "I haven't received any letters.",
  ], "The speaker hopes that the receipt was kept. Saying where it should be means yes, probably. Recipe and received only sound similar."),
  respond('aum', "Who's supposed to lock up tonight?", [
    "I thought it was your turn.",
    "It's a very strong lock, isn't it?",
    "At about half past ten.",
    "Yes, I suppose we could.",
  ], "Who asks for a person. The reply says that it is the speaker's own job. Half past ten answers a question with when."),
  respond('usf', "I can give you a ride to the airport, if you like.", [
    "That would save me a fortune.",
    "The flight takes about six hours.",
    "Yes, I gave it to her yesterday.",
    "I liked the old airport better.",
  ], "This is an offer. Saying that it would save a fortune is an indirect way to accept it."),
  respond('usm', "How did your interview go?", [
    "They've asked me back for a second one.",
    "It's at eleven o'clock on Monday morning.",
    "Go straight past the post office.",
    "I'd go with the blue one.",
  ], "How did it go asks about the result. Being asked back means that it went well. The time on Monday would be for an interview that has not happened yet."),
  respond('caf', "The cafe's run out of oat milk again.", [
    "I'll just have it black, then.",
    "He runs there every single morning.",
    "It's about a mile from here.",
    "Yes, it's been raining again.",
  ], "Run out of means that nothing is left. The reply solves the problem by choosing coffee without milk."),
  respond('ukm', "Didn't you say the exam was on Thursday?", [
    "That's what it says on the syllabus.",
    "There were thirty questions altogether, I think.",
    "I said hello to her as well.",
    "The doctor examined it closely.",
  ], "The speaker is checking a date and has some doubt. The reply confirms it by naming the source."),
  respond('ukf', "Would you rather sit inside or out on the terrace?", [
    "Wherever there's some shade.",
    "Yes, I'd really love to.",
    "I sat there for an hour.",
    "It's right outside the door.",
  ], "The question offers two places. The reply gives a condition for choosing. Yes, I'd really love to does not choose either."),
  respond('aum', "Could you turn that down a bit? I'm on the phone.", [
    "Sorry, I didn't realize it was so loud.",
    "I turned down the job because of the hours.",
    "No, turn left at the next corner.",
    "It's only a little bit farther.",
  ], "Turn down here means make quieter. The reply apologizes for the noise. Turning down a job means refusing it."),
  conversation('Conversation about a noisy laptop', 'Listen to a conversation between a student and a technician.', [
    ['usf', "Hi, I'm worried about my laptop. It's started making a noise like a hair dryer."],
    ['ukm', "All the time, or only now and then?"],
    ['usf', "Mostly in the evening, when I'm watching something in bed."],
    ['ukm', "With the computer on top of the blankets?"],
    ['usf', "Well, yes. Why?"],
    ['ukm', "It takes in air from underneath. If you cover the openings, it gets hot, and the fan has to work twice as hard. I'll clean the dust out while you're here, but there's nothing wrong with it."],
    ['usf', "So I don't need a new one? That's a relief."],
    ['ukm', "No. Just put a tray under it, and you'll both sleep better."],
  ], [
    q("What is causing the noise?", [
      "Air cannot flow into the computer.",
      "One part of the fan has come loose.",
      "The computer is too old to repair.",
      "Dust has damaged the screen.",
    ], "The blankets cover the openings underneath, so the computer gets hot and the fan has to work harder. The technician says that nothing is broken."),
    q("What does the man advise the woman to do?", [
      "Rest the computer on something firm",
      "Stop using the computer in the evening",
      "Buy a model with a quieter fan",
      "Bring it back for regular cleaning",
    ], "He tells her to put a tray under it. She can still use it in the evening, and he cleans it only while she is there."),
  ]),
  conversation('Conversation about a cooking class', 'Listen to a conversation between two friends.', [
    ['aum', "How was the cooking class last night?"],
    ['caf', "Fun, but I can't say I did much cooking. There were fourteen of us and two stoves."],
    ['aum', "So you stood in line?"],
    ['caf', "Basically. I chopped onions for an hour and watched somebody else make the sauce."],
    ['aum', "That's a shame. Are you going back?"],
    ['caf', "Well, I've paid for all six weeks. And the teacher could see it wasn't working, so from now on, half of us will come on Wednesdays instead."],
    ['aum', "That sounds better. And you must be brilliant with onions by now."],
    ['caf', "I am! Come over on Sunday, and I'll prove it."],
  ], [
    q("What was the problem with the class?", [
      "There was too little equipment.",
      "The recipes were too difficult.",
      "The teacher arrived late.",
      "The students had not paid.",
    ], "Fourteen people had to share two stoves, so she only chopped onions and watched."),
    q("How will the class change?", [
      "It will be split into two groups.",
      "It will move to a larger kitchen.",
      "It will last for fewer weeks.",
      "It will have a second teacher.",
    ], "Half of the students will come on Wednesdays instead. The course is still six weeks long."),
  ]),
  conversation('Conversation in a car', 'Listen to a conversation between two friends.', [
    ['ukf', "Sorry about the cold. The heater's been broken since Monday. There's a blanket on the back seat."],
    ['usm', "I was wondering why you were driving in gloves. Can't you get it fixed?"],
    ['ukf', "It's going to the garage tomorrow. The part itself is cheap, but they have to take half the front of the car apart to get to it."],
    ['usm', "Ouch. So you're mostly paying for their time."],
    ['ukf', "Exactly. My brother says I should just wait for spring."],
    ['usm', "And will you?"],
    ['ukf', "I'm driving up to the mountains on Friday, so no."],
    ['usm', "Fair enough. Could we stop for a hot chocolate, then?"],
    ['ukf', "Best idea I've heard all day."],
  ], [
    q("Why will the repair be expensive?", [
      "The part is hard to reach.",
      "The part has to be ordered.",
      "Several parts are broken.",
      "The garage is busy in winter.",
    ], "The part itself is cheap, but the garage must take half the front of the car apart, so she pays for their time."),
    q("Why does the woman not want to wait until spring?", [
      "She has a trip planned.",
      "Her brother needs the car.",
      "She has already paid the garage.",
      "The price will go up.",
    ], "She is driving to the mountains on Friday and needs the heater. Waiting was her brother's idea."),
  ]),
  announcement('Announcement in a geology class', 'Listen to an announcement in a classroom.', [
    ['ukm', "Before you pack up, a word about next week's lab test. Each of you will get a tray of rocks, and you'll have to identify every sample. Please don't rely on the photos in the textbook. The color of a rock can be very misleading, and two pieces of the same stone may look nothing alike. Test how hard it is first, then look at the grains with a hand lens. The trays will be on the table outside my office from Monday, so you're welcome to practice."],
  ], [
    q("Why shouldn't students depend on the photos?", [
      "Color is not a safe guide.",
      "The pictures are too small.",
      "The book uses different names.",
      "Some of the rocks are not included.",
    ], "The professor says that the color of a rock can be very misleading, even within the same kind of stone."),
    q("What can students do from Monday?", [
      "Look at the samples before the test",
      "Collect some rocks for the lab test",
      "Borrow a hand lens from the office",
      "Find out the results of the test",
    ], "The trays will be outside the office so that students can practice. The test is in next week's lab."),
  ]),
  announcement('Announcement about a blood drive', 'Listen to an announcement at a student meeting.', [
    ['caf', "Hi, everyone. The campus blood drive is on Wednesday, in the student center, from ten until four. The whole visit takes about an hour, although giving blood is only ten minutes of that. Please eat a proper breakfast, and bring a photo ID. Most people come in the morning, so if you book a place after lunch, you'll hardly have to wait. And if you can't give blood, you can still be useful. We're looking for people to hand out juice and cookies."],
  ], [
    q("What does the speaker say about the afternoon?", [
      "It will be less busy.",
      "It is already full.",
      "It is only for first-time donors.",
      "It is when lunch is served.",
    ], "Most people come in the morning, so there is hardly any wait after lunch."),
    q("How can people help if they cannot give blood?", [
      "By serving snacks",
      "By making phone calls",
      "By putting up posters",
      "By checking photo IDs",
    ], "The speaker needs people to hand out juice and cookies. A photo ID is something donors must bring."),
  ]),
  announcement('Announcement at an orchestra rehearsal', 'Listen to an announcement at a student orchestra rehearsal.', [
    ['aum', "Right, that was much better. A few changes before Saturday's concert. On Thursday we'll rehearse in the old chapel, not here, because I want you to hear how long the sound hangs in the air in there. You'll have to play the fast parts more lightly, or the notes will all run together. String players, please come at six to help with the chairs. Everyone else, half past six. And do check your music tonight. Two of you were missing the last page today, and believe me, I could tell."],
  ], [
    q("Why will the orchestra rehearse in the chapel?", [
      "To get used to the sound there",
      "To have enough room for the chairs",
      "To make a recording of the music",
      "To let another group use the usual room",
    ], "The conductor wants the players to hear how long the sound hangs in the air and to change how they play."),
    q("What does the speaker imply about two of the players?", [
      "They did not play the ending well.",
      "They arrived late for the rehearsal.",
      "They played the fast parts too loudly.",
      "They will miss the concert on Saturday.",
    ], "They were missing the last page, and I could tell means that he could hear it."),
  ]),
  talk('Talk about street lights', 'Listen to part of a talk in a history class.', [
    ['ukf', "Imagine walking home through a big European city around the year sixteen hundred, on a night with no moon. It's completely dark. If you can afford it, you pay a boy to walk in front of you with a torch. If you can't, you'd better stay at home."],
    ['ukf', "Some cities tried to solve this by ordering people to hang a lantern outside their own house. You can guess how well that worked. Candles cost money, and plenty of people simply forgot. So in sixteen sixty-seven, Paris tried something different. The city itself put up lanterns, thousands of them, and paid for them with a tax. And who was put in charge? The chief of police. That tells you something. These lights weren't there to make the city pretty. They were there so that the streets could be watched."],
    ['ukf', "The next big step was gas, in the early eighteen hundreds, starting in London. Gas was much brighter than candles, and it changed the evening itself. Shops stayed open later, and a walk after dark became something you did for fun."],
    ['ukf', "Then came electricity. But the first electric street lamps, in the eighteen seventies, were so harsh that one famous writer called them a lamp for a nightmare. It was only later, with softer bulbs, that people really began to like them."],
  ], [
    q("What is the talk mainly about?", [
      "How cities came to light their streets",
      "Why crime increased in large cities",
      "How candles were made in Paris",
      "Why gas was safer than electricity",
    ], "The talk goes from dark streets to lanterns, gas and electricity. Safety is one reason for the lights, not the topic."),
    q("Why did orders to hang lanterns outside houses not work well?", [
      "Many people failed to obey them.",
      "The lanterns were often stolen.",
      "The police did not support them.",
      "The candles went out in the wind.",
    ], "Candles cost money, and plenty of people simply forgot. The speaker says you can guess how well that worked."),
    q("Why does the speaker mention the chief of police?", [
      "To show what the lights were for",
      "To explain who paid for the lights",
      "To give an example of a wealthy citizen",
      "To suggest that the lights were unpopular",
    ], "That the police were in charge shows that the lights were there so that the streets could be watched. The money came from a tax."),
    q("What does the speaker say about the first electric street lamps?", [
      "Their light was unpleasant.",
      "They used too much power.",
      "They were first used in shops.",
      "They were weaker than gas lamps.",
    ], "They were so harsh that a writer called them a lamp for a nightmare. People liked them later, when the bulbs were softer."),
  ]),
  talk('Talk about spider silk', 'Listen to part of a talk in a biology class.', [
    ['usm', "A spider's web looks delicate, so here's a surprising fact. Weight for weight, the silk that a spider hangs from is about as strong as good steel. And unlike steel, it stretches a lot before it breaks."],
    ['usm', "Now, I said the silk that a spider hangs from, because there isn't just one kind. A typical garden spider can make six or seven. There's a tough, dry thread for the frame of the web, a sticky one for catching insects, and a soft one for wrapping up eggs. Each kind is made in its own part of the body."],
    ['usm', "Inside the spider, silk is a liquid. It turns solid as it comes out through a narrow tube. And it isn't pushed out, like toothpaste. It's pulled, either by the spider's own leg or by its weight as it drops from a branch."],
    ['usm', "So why aren't we all wearing spider silk? Well, people have tried to farm spiders, but if you keep a lot of them together, they eat each other. Some years ago, a golden cloth was made from the silk of more than a million wild spiders, and it took years. These days, scientists can get bacteria to produce the proteins instead. That part works quite well. What nobody has fully managed to copy is the spinning, and without that, the thread isn't as strong."],
  ], [
    q("Why does the speaker mention steel?", [
      "To stress how strong the silk is",
      "To explain how the silk is made",
      "To describe a tool for cutting webs",
      "To show that silk does not stretch",
    ], "Silk looks delicate, so he compares it with steel. He adds that silk stretches a lot and steel does not."),
    q("What does the speaker say about the different kinds of silk?", [
      "Each one has its own use.",
      "Each one comes from a different spider.",
      "They are all sticky at first.",
      "They are equally strong.",
    ], "One is for the frame, one for catching insects and one for eggs. A single spider can make six or seven kinds."),
    q("Why is it hard to farm spiders?", [
      "They attack one another.",
      "They need too much space.",
      "They stop making silk indoors.",
      "They live for only a few weeks.",
    ], "If you keep a lot of them together, they eat each other."),
    q("According to the speaker, what remains a problem for scientists?", [
      "Imitating the way silk is spun",
      "Producing the proteins in silk",
      "Collecting enough wild spiders",
      "Keeping the bacteria alive",
    ], "Bacteria can make the proteins quite well. What nobody has fully managed to copy is the spinning."),
  ]),
];

const upper = [
  respond('usf', "I wouldn't put off that housing form if I were you.", [
    "Why, is the deadline that close?",
    "You'd make a wonderful landlord.",
    "The firefighters put it out quickly.",
    "I'd put it next to the window.",
  ], "Put off means delay, so this is advice to do it soon. The reply asks for the reason behind the advice."),
  respond('ukm', "For a beginner, she's awfully good, isn't she?", [
    "You'd never guess she started in May.",
    "Yes, it was an awful way to begin.",
    "No, all the good ones are sold out.",
    "She begins at nine on Tuesdays.",
  ], "Awfully good means very good. The reply agrees by saying how recently she began."),
  respond('aum', "I take it the meeting didn't go quite as planned.", [
    "We never even got to the first item.",
    "You can take it home with you.",
    "The floor plan is on the back page.",
    "No, I'd prefer a quiet place to meet.",
  ], "I take it means I suppose. The reply confirms that the meeting went badly by giving a detail."),
  respond('caf', "Any chance I could squeeze past you?", [
    "Sorry, let me move my bag.",
    "There's a small chance of rain.",
    "I prefer fresh orange juice.",
    "It's already half past nine.",
  ], "The speaker wants to get through a narrow space. Moving the bag makes room."),
  conversation('Conversation about a gift', 'Listen to a conversation between two students.', [
    ['usf', "So, we've collected sixty dollars for Mrs. Dale's retirement. Any ideas?"],
    ['ukm', "A good pen? She writes everything by hand."],
    ['usf', "The math department's already giving her one. And flowers seem a bit, I don't know."],
    ['ukm', "Like we only remembered this morning?"],
    ['usf', "Exactly. I did hear her say she can't wait to spend more time in her garden."],
    ['ukm', "Then what about a young apple tree? Someone gave my parents one years ago, and they still mention it every spring."],
    ['usf', "Oh, I love that. How would she get it home, though? She takes the bus."],
    ['ukm', "Well, I've got a car, and nothing to do on Friday."],
  ], [
    q("What do the students suggest about flowers?", [
      "They would look like a last-minute idea.",
      "They would cost more than sixty dollars.",
      "Another department has already bought some.",
      "Mrs. Dale has plenty in her own garden.",
    ], "Like we only remembered this morning means that flowers would show little thought. The other department is giving a pen."),
    q("What does the man offer to do?", [
      "Transport the gift",
      "Plant the tree himself",
      "Collect more money",
      "Ask his parents for advice",
    ], "She takes the bus, so he mentions his car and his free Friday. This is an indirect offer to take the tree to her home."),
  ]),
  conversation('Conversation at a clothing rental shop', 'Listen to a conversation between a customer and a shop assistant.', [
    ['aum', "Hi, I'm returning this suit. The name's Carter."],
    ['caf', "Thanks. How was the wedding?"],
    ['aum', "Lovely, until somebody's uncle started waving a glass of red wine around."],
    ['caf', "Ah. Let's have a look. The left sleeve?"],
    ['aum', "And a bit on the collar. I did try to get it out with soap."],
    ['caf', "Everyone does, and I wish they wouldn't. Our cleaners are good with wine, but not once it's been rubbed in."],
    ['aum', "So there goes my deposit."],
    ['caf', "Normally we'd keep half. But it says here you took the damage cover when you booked."],
    ['aum', "Did I? I just ticked every box."],
    ['caf', "Well, that was one worth ticking."],
  ], [
    q("What does the woman say about using soap?", [
      "It can make a stain harder to remove.",
      "It should be done as soon as possible after the accident.",
      "It works on wine but not on other stains.",
      "It has changed the color of the suit.",
    ], "The cleaners are good with wine, but not once it's been rubbed in. She wishes that customers would leave stains alone."),
    q("What can be inferred about the man's deposit?", [
      "He will get all of it back.",
      "He will lose half of it.",
      "He forgot to pay it.",
      "He must wait for it until the suit is clean.",
    ], "Normally the shop would keep half, but he took the damage cover. That was one worth ticking means that it saves his money."),
  ]),
  talk('Talk about how we judge time', 'Listen to part of a talk in a psychology class.', [
    ['usf', "Ask people in their sixties how the last ten years went by, and many will say they flew. Ask people in their twenties, and you'll hear that less often. But here's the odd thing. Ask both groups about the last week, and the difference almost disappears. So it isn't that older people have a different clock in their heads. It's something about looking back over a long stretch."],
    ['usf', "One old suggestion is simple arithmetic. When you're five, a year is a fifth of your life. At fifty, it's a fiftieth. It's neat, and people love it. But all it really does is put the feeling into numbers. It doesn't tell us where the feeling comes from."],
    ['usf', "A more promising idea is about new experiences. Think of a good vacation. The days race by, and yet when you get home, you feel you've been away for ages. That's because there's so much to look back on. An ordinary week does the opposite. It may drag while you're in it, but it leaves almost nothing behind. Now, childhood and youth are full of first times. But for many of us, middle age is one Tuesday after another."],
    ['usf', "Is that the whole story? Probably not. Being under constant time pressure seems to matter as well. But if you'd like next year to feel longer, try learning something new. It'll do more for you than watching the clock."],
  ], [
    q("What does the speaker say about judging the last week?", [
      "People of different ages do it in much the same way.",
      "Older people usually think that the week went by faster.",
      "Young people find it harder than judging a whole decade.",
      "It shows that the brain's clock slows down as people age.",
    ], "Asked about the last week, the two groups hardly differ. The difference appears only over a long stretch such as ten years."),
    q("What is the speaker's opinion of the arithmetic idea?", [
      "It describes the feeling but does not explain it.",
      "It is true for children but not for adults.",
      "It is too complicated for most people to accept.",
      "It has been confirmed by recent experiments.",
    ], "All it really does is put the feeling into numbers. She says that it is neat and that people love it, but it gives no cause."),
    q("What does the speaker mean when she says that middle age is one Tuesday after another?", [
      "Many of its days are alike.",
      "It has too many appointments.",
      "Its busiest time is early in the week.",
      "People look forward to the weekend.",
    ], "Tuesdays stand for ordinary days. She contrasts them with the first times of childhood and youth."),
    q("According to the speaker, how would a week of routine seem later?", [
      "Shorter than it seemed at the time",
      "Longer than a week of vacation",
      "More tiring than it really was",
      "Just as long as any other week",
    ], "An ordinary week may drag while you're in it, but it leaves almost nothing behind. A vacation does the opposite."),
  ]),
  talk('Talk about desert dust', 'Listen to part of a talk in an earth science class.', [
    ['ukm', "The Amazon rain forest looks like one of the most fertile places on Earth. So it surprises people to hear that much of the soil there is poor. The goodness is mostly in the plants themselves. Leaves fall, they rot, and the roots take everything up again almost at once. But the system leaks a little. Heavy rain washes some nutrients away, and one of them, phosphorus, is hard to replace. So where does the new supply come from?"],
    ['ukm', "Part of the answer is about as far from a rain forest as you can get. The Sahara. Every year, wind lifts great clouds of dust off the desert, and some of it travels right across the Atlantic. One important source is a low area in Chad that used to be the bottom of an enormous lake. Tiny living things settled there, and that old lake bed still contains phosphorus."],
    ['ukm', "In twenty fifteen, a team used satellite data to estimate how much of it reaches the Amazon. They got about twenty-two thousand tons of phosphorus a year. Is that a lot? Spread over a whole forest, no. But it's close to what the rain takes away."],
    ['ukm', "But be careful with that number. The dust varies a lot from year to year, and later work suggests that smoke from fires in Africa brings phosphorus as well. Still, it's a lovely thought. A lake that dried up long ago is helping to feed a forest on another continent."],
  ], [
    q("What does the speaker say about the Amazon's soil?", [
      "It holds few nutrients itself.",
      "It is too wet for most roots.",
      "It gets richer every year.",
      "It was formed from desert dust.",
    ], "Much of the soil is poor, and the goodness is mostly in the plants themselves."),
    q("Why does the dust from one area in Chad contain phosphorus?", [
      "The area was once covered by water.",
      "Many fires have burned there.",
      "Farmers used to work the land.",
      "Heavy rain carried it there from the forest.",
    ], "The low area was the bottom of an enormous lake, where tiny living things settled."),
    q("Why is the estimate from twenty fifteen important?", [
      "It roughly matches what the forest loses.",
      "It shows that the supply is running out.",
      "It is much higher than scientists had hoped.",
      "It proves that dust harms young trees.",
    ], "The speaker says that it is close to what the rain takes away, although it is not a lot for a whole forest."),
    q("Why does the speaker mention smoke?", [
      "To say that dust may not be the only source",
      "To explain why the dust is hard to measure from space",
      "To warn that forest fires are becoming common",
      "To describe how the lake in Chad dried up",
    ], "Smoke from fires in Africa brings phosphorus as well, which is one reason to be careful with the number."),
  ]),
];

const lower = [
  respond('usm', "What time does the supermarket close?", [
    "At ten, I think.", "Yes, it's very close.", "It's on Green Street.", "About once a week.",
  ], "What time asks for an hour. Yes, it's very close uses the other meaning of close: near."),
  respond('ukf', "Would you like some more tea?", [
    "Just half a cup, please.", "It's in the kitchen.", "She drinks it every day.", "I like your new cup.",
  ], "This is an offer. The reply accepts a small amount."),
  respond('aum', "Where did you put my umbrella?", [
    "Behind the door.", "Yesterday afternoon.", "Because it was raining.", "It's a nice color.",
  ], "Where asks for a place."),
  respond('usf', "I passed my driving test!", [
    "Well done! I knew you could do it.", "Turn left just after the bank.", "I drove past your house last night.", "The test is next Monday, I believe.",
  ], "The speaker shares good news, so the natural reply is to congratulate her."),
  respond('ukm', "Is there a bank near here?", [
    "Yes, just across the street.", "Yes, I can hear you well.", "I always pay with cash.", "The bank sent me a letter.",
  ], "The speaker wants to find a bank. The reply says where one is. Hear only sounds like here."),
  respond('caf', "Shall I open the window?", [
    "Yes, it's hot in here.", "The shop is still open.", "It has two big windows.", "I bought it last week.",
  ], "Shall I is an offer. The reply accepts it and gives the reason."),
  respond('usm', "How many people are coming to dinner?", [
    "Six, including us.", "At seven o'clock.", "Chicken and rice.", "In the dining room.",
  ], "How many asks for a number of people. Seven o'clock is a time."),
  respond('usf', "This soup is too salty for me.", [
    "I'll get you something else.", "The sea is very calm today.", "It's two dollars a bag.", "I washed it this morning.",
  ], "This is a complaint about food. The reply offers to solve the problem."),
  conversation("Conversation about a package", "Listen to a conversation between two neighbors.", [
    ['usf', "Excuse me, did a package come for me today? I'm in apartment six."],
    ['aum', "Yes, the driver left it with me. It was too big for your mailbox."],
    ['usf', "Thank you so much! I was at work all day."],
    ['aum', "It's quite heavy. Shall I carry it up for you?"],
    ['usf', "That's kind, but my brother's coming at seven. He can help me then."],
    ['aum', "That's fine. Just ring my bell. I'll be home all evening."],
  ], [
    q("Why did the driver leave the package with the man?", [
      "It did not fit in the mailbox.",
      "It had the wrong name on it.",
      "The man had ordered it himself.",
      "The woman had asked him to do so.",
    ], "The man says it was too big for her mailbox."),
    q("What will probably happen at seven?", [
      "The woman will collect the package.",
      "The driver will bring another package.",
      "The man will go out for the evening.",
      "The woman will go back to work.",
    ], "Her brother is coming at seven to help her, and the man tells her to ring his bell."),
  ]),
  conversation('Conversation at a bakery', 'Listen to a conversation between a customer and a baker.', [
    ['usm', "Hello, I'd like to order a birthday cake for Saturday."],
    ['ukf', "Of course. What kind?"],
    ['usm', "Chocolate, please, for twelve people. And could you write Emily on it, with a Y at the end? Last year it was spelled wrong."],
    ['ukf', "Don't worry, I'll write it down. You can pick it up after ten."],
    ['usm', "Could you bring it to my house? I don't have a car."],
    ['ukf', "Yes, we can do that for five dollars more."],
    ['usm', "That's fine, thank you."],
  ], [
    q("What was the problem last year?", ["There was a mistake in the name.", "The cake came a day late.", "The cake was too small for everyone.", "There was no chocolate cake."],
      "The name was spelled wrong, so he explains that it ends with a Y."),
    q("Why will the man pay five dollars more?", ["For delivery", "For a bigger cake", "For the writing", "For an early order"],
      "He has no car, and the bakery can bring the cake to his house for five dollars."),
  ]),
  announcement('Announcement about new bins', 'Listen to an announcement at a student center.', [
    ['usf', "Hello, everyone. You'll see some new bins in the student center this week. Blue is for paper, green is for glass, and gray is for everything else. Please don't put any food in the blue bins. Last month we had to throw away a lot of good paper because it was covered in sauce. If you aren't sure which bin to use, look at the picture on the lid. Thank you for your help."],
  ], [
    q("Why was some paper thrown away last month?", ["It was dirty.", "It was the wrong color.", "The bins were full.", "Nobody collected it."],
      "The paper was covered in sauce, so it could not be recycled."),
    q("What can help people choose the right bin?", ["A picture on the lid", "A map on the wall", "A person at the desk", "A list on the website"],
      "People who aren't sure should look at the picture on the lid."),
  ]),
  announcement('Announcement in an art class', 'Listen to an announcement in a classroom.', [
    ['ukm', "Good afternoon. Next Monday we'll start painting with oils, so please wear old clothes, or bring a big shirt to put on top. This kind of paint is very hard to wash out. You don't need to buy any brushes, because we have enough for everybody. The class will finish twenty minutes later than usual, as we'll need time to clean up. If you have to leave at the normal time, just tell me before we start."],
  ], [
    q("Why should students wear old clothes?", ["The paint is difficult to remove.", "The room is cold in the afternoon.", "They will paint their own shirts.", "They will work outside in the garden."],
      "Oil paint is very hard to wash out, so good clothes could be spoiled."),
    q("How will next Monday's class be different?", ["It will be longer.", "It will start earlier.", "It will be in another room.", "It will cost more."],
      "It will finish twenty minutes later than usual because of the cleaning."),
  ]),
];

export default {
  id: 'm4',
  title: 'Full mock 4',
  readingForm: 'test4',
  listening: { router: number('l4r', router), upper: number('l4u', upper), lower: number('l4l', lower) },
  writing: {
    sentences: [
      build("Which camera did you buy in the end?", "I chose", ["the one", "that", "my sister had", "recommended"], ".", "what", "That my sister had recommended says which one. What already means the thing that, so it cannot follow the one."),
      build("Did your little nephew enjoy the puzzle?", "Not much, because the pieces were too", ["small", "for him to", "hold", "in place"], ".", "very", "The pattern is too, an adjective, for a person, and to with a verb. Very cannot follow too."),
      build("The film is on tonight, isn't it?", "Yes, but could you remind me", ["what time", "it is", "supposed", "to", "start"], "?", "does", "After could you remind me, the question becomes a statement: what time it is, not what time does it."),
      build("Do you still mind working the early shift?", "Not anymore. I have", ["gotten", "used to", "getting up", "before sunrise"], ".", "get", "Get used to is followed by the -ing form: getting up. Have needs the past participle gotten, not get."),
      build("Could you hear the speaker from the back row?", "Not really. Her voice was", ["so quiet", "that", "we", "could hardly", "follow her"], ".", "such", "So goes before an adjective: so quiet that. Such needs a noun, as in such a quiet voice."),
      build("When did you realize that your bag was missing?", "Not until I", ["got off", "the train", "did", "I", "notice", "it was gone"], ".", "noticed", "When not until comes first, the main clause has question order: did I notice. After did, the verb is in its base form."),
      build("Why are you taking the bus this week?", "I am having my", ["car", "repaired", "by", "a friend", "of mine"], ".", "fix", "Have something done means that another person does the work. The verb is a past participle: repaired. Fix is a base form."),
      build("Is the new software getting easier for you?", "Actually, the more I use it,", ["the", "less sure", "I", "feel"], ".", "than", "The more is balanced by the less in the second half. Than is used for comparing two things, as in less sure than before."),
      build("How do you like your evening class?", "It is too late for me. I wish", ["I", "had", "asked", "for", "a morning class"], ".", "have", "Wish with a past regret takes had and a past participle. Have asked cannot follow I wish I."),
      build("What did the coach say after the match?", "She told us", ["not to", "worry", "about", "the score"], ".", "worrying", "In reported advice, tell someone is followed by not to and the base form: worry."),
    ],
    email: {
      scenario: "You signed up to help as a volunteer at a weekend music festival. The organizer, Mr. Novak, agreed that you would run the art table for children, and you have been looking forward to it. Yesterday you received the final schedule, and it says that you will work in the parking area on both days instead.",
      instruction: "Write an email to Mr. Novak. In your email, do the following.",
      points: ["Explain what you agreed to and what has changed.", "Say why the original role suits you better.", "Suggest a solution that would work for you and for the festival."],
      to: "p.novak@lakesidefestival.example", subject: "Change to my volunteer role",
    },
    discussion: {
      course: "environmental science", professor: "Dr. Lindqvist",
      question: "In some places, shops must charge customers a small extra fee for plastic packaging, such as bags, cups and food containers. Supporters say that this makes people think before they use something once and throw it away. Critics say that the fee makes daily life more expensive and changes very little. What do you think? Should customers have to pay extra for plastic packaging? Why or why not?",
      posts: [
        ["Amara", "I support the fee. When my local supermarket began charging for bags, I started keeping two cloth ones in my backpack. The amount was tiny, but it reminded me that a bag isn't really free. If packaging costs nothing, most of us never stop to ask whether we need it."],
        ["Felix", "I'm not convinced. Customers rarely decide how food is wrapped. If the only tomatoes in the shop come in a plastic box, I pay the fee and still take the plastic home. It would be fairer to make the companies that design the packaging pay, since they can actually change it."],
      ],
    },
  },
  speaking: {
    repeat: {
      intro: "You are training to be a guide at a botanical garden. Listen to the head gardener and repeat what she says. Repeat only once.",
      voice: 'caf',
      sentences: [
        ["The garden opens at ten.", 8],
        ["Please stay on the main path.", 8],
        ["The flowers are behind the tall glass building.", 9],
        ["Some of these plants grow only on small islands.", 10],
        ["You may smell the leaves, but please do not pick them.", 10],
        ["Our oldest tree was planted by the first gardener more than a century ago.", 12],
        ["If you want to grow herbs at home, join our free class on the last Sunday of June.", 12],
      ],
    },
    interview: {
      intro: "You have agreed to take part in a study about food and eating habits. You will have a short online interview with a researcher. The researcher will ask you some questions.",
      voice: 'aum',
      questions: [
        "Thanks for joining me today. Let's start with something simple. I'd like you to think about a meal that you really enjoyed recently, at home or somewhere else. What did you eat, and what made it so enjoyable?",
        "That sounds good. People's eating habits often change over time, because of work, study or a new place to live. How are your eating habits different now from when you were a child?",
        "Thank you. Now I'd like to hear your opinion. Some people say that families and friends should eat together without phones or television. Others think this doesn't matter. What do you think, and why?",
        "Great. Here's my last question. Some people believe that every school should teach children how to cook. Others say that this is a job for parents. Which view do you agree with, and why?",
      ],
    },
  },
};
