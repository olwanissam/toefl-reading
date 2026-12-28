import { announcement, build, conversation, number, q, respond, talk } from './build.js';

const router = [
  respond('ukf', "Weren't you supposed to be in class right now?", [
    "It got moved to this afternoon.",
    "Yes, I suppose it's a good class.",
    "The classroom is right over there.",
    "I was there for the first time.",
  ], "The speaker is surprised to see the other person. The reply explains why they are free. Right over there only repeats the sound of right now."),
  respond('usm', "How did the interview go?", [
    "Better than I'd expected.",
    "By train, most of the way.",
    "It's with the head of marketing.",
    "I'll go there next Tuesday.",
  ], "How did it go asks about the result, not about the way of traveling."),
  respond('caf', "Do you know if the bookstore takes returns without a receipt?", [
    "I doubt it, but you could ask.",
    "Yes, I'll return in a minute.",
    "It's a store on Pine Street.",
    "I received it this morning.",
  ], "Do you know if introduces a yes or no question. I doubt it means probably not."),
  respond('aum', "Looks like we'll have to find another room for the study group.", [
    "What about the one by the cafe?",
    "I've already studied for it.",
    "There were six of us last time.",
    "It looks much bigger to me.",
  ], "The statement presents a problem to solve. The reply suggests a different room."),
  respond('usf', "Would you rather present first or last?", [
    "I'd like to get it over with.",
    "Yes, I'd rather present.",
    "The last one was the best of all.",
    "For about ten minutes.",
  ], "Get it over with means finish something unpleasant quickly, so the speaker wants to go first."),
  respond('ukm', "Why don't you ask Dr. Patel for an extension?", [
    "I already have, actually.",
    "Because the building is closed.",
    "She's not in my class.",
    "It's extension four, one, two.",
  ], "Why don't you is a suggestion here, not a request for a reason. The last option treats extension as a phone number."),
  respond('usm', "Did anyone turn in a blue umbrella yesterday?", [
    "Let me check behind the desk.",
    "No, it stayed dry all day yesterday.",
    "Turn left at the entrance.",
    "Yes, blue would suit you.",
  ], "Turn in means hand in lost property. A person at a desk would check for it."),
  respond('caf', "I'm thinking of dropping the evening course.", [
    "Is it too much on top of work?",
    "Be careful, it's quite heavy.",
    "It starts at half past six.",
    "I think so too, thanks.",
  ], "Dropping a course means leaving it. The reply asks about a likely reason."),
  respond('aum', "You don't happen to have a spare charger, do you?", [
    "There's one in my bag you can use.",
    "Nothing much is happening today.",
    "No, they didn't charge me for it.",
    "I do that in my spare time.",
  ], "You don't happen to have is an indirect way to ask for something. The reply offers it."),
  respond('ukf', "The guest lecture's been put off until next month.", [
    "That gives us more time to do the reading.",
    "Yes, I found the whole thing a bit off-putting too.",
    "I'll put it on the shelf for you.",
    "It went on for nearly an hour.",
  ], "Put off means postponed. The reply sees an advantage in the delay."),
  respond('usf', "Who's in charge of ordering supplies this term?", [
    "That would be Marcus, I believe.",
    "They charge ten dollars.",
    "We ordered it all last Wednesday.",
    "It's in the supply closet.",
  ], "Who asks for a person."),
  conversation('Conversation about a presentation', 'Listen to a conversation between two students.', [
    ['caf', "I've put our slides together. All fifty of them."],
    ['aum', "Fifty? For a ten-minute talk?"],
    ['caf', "Well, you sent me a lot of material, and I didn't want to leave anything out."],
    ['aum', "That's my fault. I meant it as background. We'd lose everybody by slide five."],
    ['caf', "So what do we keep?"],
    ['aum', "The map, for sure, and the two charts on water use. Everything else, we can just say."],
    ['caf', "Fine, but then you're doing the talking for the history part. You know it far better than I do."],
  ], [
    q("What is the problem with the slides?", [
      "There are too many of them.",
      "Some of the charts are wrong.",
      "They were sent to the wrong person.",
      "They leave out the history part.",
    ], "Fifty slides is far too many for a ten-minute talk."),
    q("What does the woman ask the man to do?", [
      "Present one part of the talk",
      "Draw a clearer map",
      "Send her more material to read",
      "Shorten the two charts",
    ], "You're doing the talking for the history part means that he will present it."),
  ]),
  conversation('Conversation at the health center', 'Listen to a conversation between a student and a receptionist.', [
    ['usm', "Hi, I have an appointment with Dr. Reyes at two fifteen."],
    ['ukf', "Let me see. I've got you down for two fifteen tomorrow."],
    ['usm', "Tomorrow? But I've got a midterm then. I'm sure I said Wednesday."],
    ['ukf', "And tomorrow's Wednesday, I'm afraid."],
    ['usm', "It's only Tuesday? Wow. I need more sleep."],
    ['ukf', "It's that time of year. Look, Dr. Reyes is full today, but if you don't mind seeing the nurse, she's free in ten minutes. It's only for a vaccination, isn't it?"],
    ['usm', "Yes, that's all. That'd be perfect."],
  ], [
    q("What mistake did the man make?", [
      "He confused the day of the week.",
      "He went to the wrong health center.",
      "He forgot the doctor's name.",
      "He missed his midterm exam.",
    ], "He booked for Wednesday but thought that today was Wednesday. It is only Tuesday."),
    q("What will the man probably do?", [
      "See the nurse shortly",
      "Return the next day",
      "Wait for Dr. Reyes",
      "Change the date of his exam",
    ], "The nurse is free in ten minutes, and he says that would be perfect."),
  ]),
  conversation('Conversation about a bicycle', 'Listen to a conversation between two friends.', [
    ['ukm', "Is that a new bike? I thought you'd sworn off cycling after the winter."],
    ['usf', "I had. But the bus pass went up again, and this one was sixty dollars from the campus police."],
    ['ukm', "The police sell bikes?"],
    ['usf', "Every May. It's all the ones people abandon. They cut the locks, wait three months, and if nobody claims them, there's a sale."],
    ['ukm', "Huh. I lost a green one in January, you know."],
    ['usf', "This was blue when I bought it. I think. You're making me nervous."],
    ['ukm', "Relax, mine had a basket. Though I might give them a call."],
  ], [
    q("Why did the woman buy a bicycle?", [
      "Taking the bus had become expensive.",
      "Her old one had been stolen.",
      "She wanted to exercise during the winter.",
      "The campus police advised it.",
    ], "The price of the bus pass went up again. The police only organized the sale."),
    q("Why might the man call the campus police?", [
      "To ask about a bicycle he lost",
      "To complain about the sale",
      "To report that the woman's bicycle is his",
      "To find out when the next sale is",
    ], "He lost a green bicycle in January, and the police collect abandoned ones. He already accepts that the woman's is not his."),
  ]),
  announcement('Announcement in a history class', 'Listen to an announcement in a classroom.', [
    ['usm', "One thing before you go. I've read your essay outlines, and most of them are in good shape. The common problem is scope. If your title covers three centuries, you're going to end up saying nothing about any of them. So I'd like everyone to cut their topic down to a single decade, or even a single event. You don't need to send me a new outline. Just bring one sentence to class on Thursday, describing your new topic, and we'll go around the room."],
  ], [
    q("What does the professor say is wrong with many outlines?", [
      "Their topics are too broad.",
      "They were handed in late.",
      "They contain factual errors.",
      "They all describe the same event.",
    ], "The problem is scope: a title covering three centuries says nothing about any of them."),
    q("What should students bring on Thursday?", [
      "A sentence about their topic",
      "A corrected outline",
      "A list of three events",
      "The first page of the essay",
    ], "He says no new outline is needed, just one sentence describing the new topic."),
  ]),
  announcement('Announcement about parking', 'Listen to an announcement on a campus radio station.', [
    ['ukf', "And now some campus news. From Monday, parking area C, behind the engineering building, will be closed for six weeks while solar panels are put up over the parking spaces. Drivers with a C permit can use area F at no extra charge. It's a bit of a walk, so the free shuttle will stop there every ten minutes during the day. The university says that once they're running, the panels should produce enough electricity for four residence halls, and as a bonus, your car will be out of the sun."],
  ], [
    q("What should drivers with a C permit do from Monday?", [
      "Park in a different area",
      "Pay for a second permit",
      "Leave their cars at home",
      "Arrive ten minutes earlier",
    ], "They can use area F at no extra charge while area C is closed."),
    q("What advantage for drivers does the speaker mention?", [
      "Their cars will be in the shade.",
      "Their permits will cost less.",
      "They will get a faster shuttle.",
      "They will have more parking spaces.",
    ], "The panels go over the parking spaces, so your car will be out of the sun."),
  ]),
  announcement('Announcement in a theater class', 'Listen to an announcement in a classroom.', [
    ['aum', "Right, some good news. We've been invited to perform our play at the city arts festival in June. It's an honour, and it's never happened to a first-year group before. It does mean two extra rehearsals, both on Sunday afternoons, and I know some of you work on Sundays. So before I say yes, I need to hear from every one of you by email tonight. If even one of the main actors can't do it, we'll turn it down, and there'll be no hard feelings."],
  ], [
    q("What does the speaker need from the students?", [
      "A reply about whether they are available",
      "Ideas for a play to perform",
      "Payment for the festival",
      "Names of people who could join the group",
    ], "He needs to hear from everyone tonight before he accepts, because of the Sunday rehearsals."),
    q("What does the speaker imply about the invitation?", [
      "The group may not accept it.",
      "It was sent to them by mistake.",
      "Older students are unhappy about it.",
      "It comes every year.",
    ], "If even one main actor can't do it, they will turn it down. It has never happened to a first-year group before."),
  ]),
  talk('Talk about the piano', 'Listen to part of a talk in a music history class.', [
    ['ukf', "If you'd visited a wealthy home in sixteen ninety, the keyboard instrument in the corner would've been a harpsichord. It's a beautiful sound, but it has one stubborn limitation. When you press a key, a small pick plucks the string, and it plucks with the same force however hard you press. So a single note can't be made louder or softer by touch."],
    ['ukf', "Around seventeen hundred, an instrument maker in Florence named Bartolomeo Cristofori solved this. Instead of plucking the string, he struck it with a small hammer. That sounds simple, but think about it. If the hammer stays against the string, it kills the sound. So he had to design a mechanism that throws the hammer at the string and then lets it fall back at once, even if the player keeps the key down."],
    ['ukf', "He called it a harpsichord with soft and loud. In Italian, that's piano e forte, and over time, the name shrank to piano. Which is rather odd, when you think of it, since we now call the loudest instrument in the room soft."],
    ['ukf', "Was it an instant success? Not at all. It was expensive, and early players found it rather dull beside the harpsichord. It took several decades, cheaper models, and composers who wrote with this new range of expression in mind, before the piano took over."],
  ], [
    q("What is the talk mainly about?", [
      "How a new keyboard instrument was born",
      "Why harpsichords became too expensive",
      "How composers in Florence earned their living",
      "What makes some pianos louder than others",
    ], "It sets out the limitation of the harpsichord and then the instrument that solved it."),
    q("What limitation of the harpsichord does the speaker describe?", [
      "Touch does not change how loud a note is.",
      "The strings break when they are plucked.",
      "It takes many years to learn.",
      "Its notes cannot be held for long.",
    ], "The string is plucked with the same force however hard the key is pressed."),
    q("Why did the hammer need to fall back at once?", [
      "Staying on the string would stop the sound.",
      "It would damage the key otherwise.",
      "The player had to be able to play long notes.",
      "It had to strike two strings in turn.",
    ], "If the hammer stays against the string, it kills the sound."),
    q("What does the speaker find odd about the name piano?", [
      "It means only soft.",
      "It is not really an Italian word.",
      "Cristofori never heard it used.",
      "It was first given to the harpsichord.",
    ], "Piano means soft, but the instrument can be the loudest in the room."),
  ]),
  talk('Talk about boulders', 'Listen to part of a talk in a geology class.', [
    ['usm', "If you walk across Central Park in New York, you'll come across some enormous boulders just sitting on the grass. Nobody put them there for decoration. And here's the strange part. Some of them don't match the rock beneath them at all."],
    ['usm', "People noticed this kind of thing all over northern Europe and America, and for a long time the favorite explanation was a great flood. It made sense, up to a point. Moving water can carry stones. But a flood sorts things. It drops the heavy stones first and carries the light ones farther. And these boulders were mixed up with sand and clay, with no order at all."],
    ['usm', "What finally convinced most geologists was the evidence in the Alps. There, in the eighteen thirties, you could stand beside a living glacier and watch it carry rocks along, large and small together, and leave them in a heap wherever the ice melted. If glaciers could do it there, then ice must once have covered places where nobody had ever seen a glacier."],
    ['usm', "We call these stones erratics, from a Latin word meaning to wander. And they're more than curiosities. If you can match a boulder to the exact place its rock came from, you can draw a line between the two, and you've got the direction in which the ice was moving, thousands of years ago."],
  ], [
    q("What is the main topic of the talk?", [
      "What some boulders tell us about ice",
      "How the rocks in Central Park were chosen",
      "Why glaciers in the Alps are melting",
      "How floods shape the land over time",
    ], "The talk moves from puzzling boulders to glaciers as the explanation, and then to what geologists learn from them."),
    q("Why did the flood explanation fail?", [
      "The stones were not sorted by weight.",
      "There was no water in those regions.",
      "The boulders were too smooth.",
      "Floods cannot move stones at all.",
    ], "A flood drops heavy stones first, but these were mixed with sand and clay in no order. He accepts that water can carry stones."),
    q("Why were the Alps important to geologists?", [
      "They could see glaciers moving rocks there.",
      "They found the oldest boulders there.",
      "They discovered signs of a flood there.",
      "They could match rocks from New York there.",
    ], "One could stand beside a living glacier and watch it carry rocks of all sizes and leave them where the ice melted."),
    q("How do scientists use erratics today?", [
      "To work out which way the ice traveled",
      "To measure how cold the climate was",
      "To find where valuable rock is buried",
      "To predict where glaciers will form next",
    ], "Matching a boulder to its source gives a line that shows the direction of the ice."),
  ]),
];

const upper = [
  respond('usm', "I'd have thought the results would be up by now.", [
    "They're running behind, apparently.",
    "Yes, I thought they were up too high.",
    "The result was a draw.",
    "I'm up at six most days.",
  ], "The speaker expected the results earlier. Running behind means late."),
  respond('ukm', "I wouldn't leave that essay until the weekend if I were you.", [
    "You're right, I'll make a start tonight.",
    "I'm not leaving here until Monday morning.",
    "Yes, you wrote a very good one.",
    "The weekend was far too short.",
  ], "If I were you gives advice. The reply accepts the advice."),
  respond('caf', "There goes our picnic.", [
    "It might clear up by noon.",
    "Yes, they went there last week.",
    "It's just past the gate.",
    "I'll bring the sandwiches back.",
  ], "There goes means that a plan is ruined, here by the weather. The reply offers hope that the rain will stop."),
  respond('ukf', "You couldn't cover my shift on Saturday, could you?", [
    "It depends what time you start.",
    "Yes, I couldn't find the cover.",
    "It shifted a little to the left.",
    "Saturday was very busy.",
  ], "You couldn't, could you is a careful request. It depends means that the speaker may agree but needs more information."),
  conversation('Conversation with a course adviser', 'Listen to a conversation between a student and an adviser.', [
    ['caf', "So, you want to switch from physics to architecture. Can I ask what brought this on?"],
    ['usm', "Honestly? My roommate's homework. I kept helping him build models, and I'd look up and it'd be two in the morning."],
    ['caf', "And when you do your own homework?"],
    ['usm', "I look up and it's been nine minutes."],
    ['caf', "Fair enough. Well, the good news is your math credits all count. The bad news is the drawing requirement. If you don't take it this summer, you'd graduate a year late."],
    ['usm', "I've got a job lined up for the summer, though."],
    ['caf', "It's offered in the evenings. I'd look at the timetable before you give up on either."],
  ], [
    q("What does the man mean when he mentions nine minutes?", [
      "Physics does not hold his attention.",
      "He finishes his homework quickly.",
      "He has little time to study.",
      "His roommate often interrupts his work.",
    ], "With models the hours fly by, but with his own homework he looks up after only nine minutes. The contrast shows a lack of interest."),
    q("What does the adviser suggest?", [
      "He may be able to work and take the course.",
      "He should turn down the summer job.",
      "He should delay his graduation.",
      "He could ask to skip the drawing requirement.",
    ], "The class is offered in the evenings, and she tells him to check the timetable before giving up on either one."),
  ]),
  conversation('Conversation about a museum visit', 'Listen to a conversation between two friends.', [
    ['ukf', "How was the new science museum? Worth the trip?"],
    ['aum', "Depends. Have you got any children I don't know about?"],
    ['ukf', "That bad?"],
    ['aum', "No, it's brilliant if you're eight. Buttons everywhere. I just wanted to read a sign without being run over."],
    ['ukf', "So I'll cross it off for my cousin's visit, then."],
    ['aum', "How old is she?"],
    ['ukf', "Twenty. But she does love planes."],
    ['aum', "Ah, then go straight up to the top floor. It's quiet, and there's a whole aircraft hanging from the ceiling."],
  ], [
    q("What does the man imply about the museum?", [
      "It is designed mainly for children.",
      "It has too few things to do.",
      "Its signs contain a number of mistakes.",
      "It costs too much for families.",
    ], "It's brilliant if you're eight, and he jokes about being run over by children."),
    q("What will the woman probably do?", [
      "Take her cousin to see one part of the museum",
      "Visit a different museum in the city with her cousin",
      "Go with the man on a quieter day",
      "Ask her cousin to choose a place",
    ], "Her cousin loves planes, and the man tells her about the quiet top floor with an aircraft."),
  ]),
  talk('Talk about changing words', 'Listen to part of a talk in a linguistics class.', [
    ['usf', "How many times today have you said that something was awesome? Lunch, maybe. A parking space. Three hundred years ago, that would've been a very strange thing to say. Awesome meant full of awe, and awe was what you felt in a storm at sea."],
    ['usf', "Linguists have a nice term for this. They call it semantic bleaching. Like a shirt that's been washed too often, a word loses its color. Its original, strong meaning fades, and what's left is often just emphasis. Terribly once meant in a way that causes terror. Now I can say I'm terribly pleased to see you, and no one runs away."],
    ['usf', "Even the word very has been through this. It comes from an old French word for true. You can still see that in a phrase like the very man I was looking for. It means the true one, the exact one. But in very tired, there's no truth left. It just turns up the volume."],
    ['usf', "Now, people often complain that this is a sign of laziness. I'd argue the opposite. Speakers want to sound sincere, so they reach for something stronger than the usual word. Then everybody copies it, it wears out, and the search begins again. So bleaching doesn't happen because we've stopped caring about meaning. It happens because we care about making an impression."],
  ], [
    q("What is the talk mainly about?", [
      "How strong words lose their force",
      "How French changed English grammar",
      "Why people exaggerate their feelings",
      "Why old words disappear from use",
    ], "Every example, awesome, terribly and very, shows a strong meaning fading into emphasis."),
    q("Why does the speaker mention a shirt?", [
      "To illustrate the term bleaching",
      "To give a word with two meanings",
      "To show how fashions influence speech",
      "To joke about a student's clothes",
    ], "Like a shirt that has been washed too often, a word loses its color."),
    q("What does the speaker say about the phrase the very man?", [
      "It keeps an older meaning of a word.",
      "It is no longer used by speakers.",
      "It was borrowed directly from French.",
      "It makes a sentence less polite.",
    ], "In that phrase, very still means true or exact, as it did in old French."),
    q("What is the speaker's opinion of semantic bleaching?", [
      "It results from trying to be expressive.",
      "It is caused by careless speakers.",
      "It makes the language less precise and less useful.",
      "It could be prevented by education.",
    ], "She argues against the idea of laziness. Speakers look for stronger words because they care about making an impression."),
  ]),
  talk('Talk about sea otters', 'Listen to part of a talk in an ecology class.', [
    ['ukm', "In the nineteen seventies, a young ecologist named James Estes was working on two groups of islands off Alaska. The islands were alike in almost every way. The climate was the same, and so was the seabed. But when he put his head under the water, he saw two different worlds. In one place, there were thick forests of kelp, a giant seaweed, full of fish. In the other, there was bare rock, covered with sea urchins."],
    ['ukm', "The difference was sea otters. They had been hunted for their fur until very few were left, and they'd returned to one group of islands but not to the other. Otters eat urchins, in astonishing numbers. An otter has no thick layer of fat to keep it warm, so it has to eat about a quarter of its body weight every day."],
    ['ukm', "Now follow the chain. No otters, so the urchins multiply. Urchins eat kelp. And once the kelp's gone, so are the fish that sheltered in it, and the birds that fed on those fish. One animal near the top, and the whole system changes."],
    ['ukm', "We call a species like that a keystone species, after the stone at the top of an arch. It isn't the biggest stone, and it doesn't carry the most weight. But take it out, and the arch comes down. And that's an awkward lesson for conservation, because you can't tell which species is the keystone just by counting. Often, we only find out when it's missing."],
  ], [
    q("What was unusual about the two groups of islands?", [
      "Life in their waters was very different.",
      "They had been formed at different times.",
      "Neither had been studied by scientists before.",
      "Both had lost all of their kelp.",
    ], "Climate and seabed were the same, but one place had kelp forests and the other bare rock with urchins."),
    q("Why do sea otters eat so much?", [
      "They need energy to stay warm.",
      "Urchins contain little food.",
      "They store food for the winter.",
      "They compete with fish for prey.",
    ], "An otter has no thick layer of fat, so it must eat about a quarter of its weight every day."),
    q("According to the talk, what happens when otters disappear?", [
      "Urchins destroy the kelp.",
      "Fish move in and eat the urchins.",
      "Kelp spreads over the bare rock.",
      "Birds begin to hunt urchins.",
    ], "Without otters the urchins multiply and eat the kelp, and then fish and birds lose out as well."),
    q("What does the speaker imply about protecting nature?", [
      "The most important species may not be obvious.",
      "Larger animals should always be protected first.",
      "Counting animals is a waste of money.",
      "Damaged systems cannot recover.",
    ], "You can't tell which species is the keystone just by counting, and often it is noticed only when it is missing."),
  ]),
];

const lower = [
  respond('usm', "What time does the cafeteria open?", ["At seven thirty.", "On the first floor.", "Yes, it's open.", "For two hours."], "What time asks for a point in time, not a length of time."),
  respond('ukf', "Could I borrow a pen?", ["Here you are.", "I wrote it down.", "It's a red one.", "No, it isn't."], "Could I borrow is a request. Here you are is what you say when you hand something over."),
  respond('aum', "How was your weekend?", ["Quiet, but very nice.", "On Saturday morning.", "It's next week.", "I'm fine, thanks."], "The question is about the weekend. I'm fine answers How are you?"),
  respond('usf', "Would you like to join us for lunch?", ["I'd love to, thanks.", "It was delicious.", "Yes, I like it.", "At the corner table."], "Would you like to is an invitation. Yes, I like it answers Do you like?"),
  respond('caf', "Why is the door locked?", ["The office closes at five.", "With the small key, I think.", "It's behind you.", "I'll open the window."], "Why asks for a reason. With a small key would answer How?"),
  respond('ukm', "Who is teaching the writing class?", ["Mr. Evans, this year.", "In room twelve, upstairs.", "Every Monday.", "It's quite easy."], "Who asks for a person."),
  respond('usm', "I left my phone on the bus.", ["Call the bus company.", "The bus is always full.", "I'll phone you later.", "It turned left here."], "The speaker has a problem, so a useful reply gives advice."),
  respond('usf', "Shall we start the project today or tomorrow?", ["Tomorrow is better for me.", "Yes, we shall.", "It's a big project, isn't it?", "It started yesterday."], "An either-or question needs one of the two choices."),
  conversation('Conversation about homework', 'Listen to a conversation between two students.', [
    ['aum', "Did you finish the math homework?"],
    ['caf', "All but the last question. I just didn't understand it."],
    ['aum', "Me neither. Are you going to ask the teacher?"],
    ['caf', "Her office hours are on Friday, and it's due on Thursday."],
    ['aum', "There's a math help desk in the library. My sister goes every week."],
    ['caf', "Really? Let's go after lunch, then."],
  ], [
    q("Why can't the woman ask her teacher?", ["She will be free too late.", "The teacher is ill.", "She missed the class.", "She already asked twice."], "Office hours are on Friday, but the homework is due on Thursday."),
    q("Where will the speakers go after lunch?", ["To the library", "To the teacher's office", "To the man's home", "To a math class"], "The help desk is in the library."),
  ]),
  conversation('Conversation at a ticket desk', 'Listen to a conversation at a theater.', [
    ['usf', "Hello. Two tickets for tonight's concert, please."],
    ['ukm', "I'm sorry, tonight is sold out. We still have seats for tomorrow."],
    ['usf', "Oh. My friend goes home tomorrow."],
    ['ukm', "Well, sometimes people return their tickets. If you come back at seven, you might be lucky."],
    ['usf', "All right, we'll try that. Thank you."],
  ], [
    q("What is the problem?", ["There are no tickets left for tonight.", "The concert has been moved to another day.", "The tickets are too expensive.", "The woman lost her tickets."], "The clerk says that tonight is sold out."),
    q("What will the woman do?", ["Come back at seven", "Buy tickets for tomorrow", "Go home with her friend", "Call the theater later"], "We'll try that refers to coming back at seven for returned tickets."),
  ]),
  announcement('Announcement in a science class', 'Listen to an announcement in a classroom.', [
    ['ukm', "Good afternoon. Before we begin, please put your bags under the tables. We'll be using hot water today, and I don't want anyone to fall. You'll also need safety glasses. They're in the box by the window. Work with the person next to you, and when you've finished, please leave the equipment on your table. I'll wash it myself."],
  ], [
    q("Why should students move their bags?", ["To prevent accidents", "To keep them dry", "To make room for books", "To sit in a circle"], "The class uses hot water, and he does not want anyone to fall."),
    q("What should students do at the end?", ["Leave the equipment on the table", "Wash the equipment", "Put the safety glasses by the door", "Change partners"], "He says that he will wash it himself."),
  ]),
  announcement('Announcement about a trip', 'Listen to an announcement at a student club.', [
    ['caf', "Hi, everybody. Our trip to the mountains is this Saturday. We'll meet at the train station at eight in the morning, and we'll be back by six. Lunch isn't included, so please bring some food and plenty of water. The weather will be sunny but cold, so wear warm clothes. If you haven't paid yet, you can give me the money on the train."],
  ], [
    q("What should students bring?", ["Food and water", "Their train tickets", "A map of the mountains", "A tent"], "Lunch isn't included, so they need food and plenty of water."),
    q("When can students still pay?", ["On the day of the trip", "Only before Friday", "After they come back", "At the next club meeting"], "They can give her the money on the train, which is on Saturday."),
  ]),
];

export default {
  id: 'm2',
  title: 'Full mock 2',
  readingForm: 'test2',
  listening: { router: number('l2r', router), upper: number('l2u', upper), lower: number('l2l', lower) },
  writing: {
    sentences: [
      build("What did you think of the exhibition?", "The photographs that were", ["taken", "at night", "impressed", "me most"], ".", "was", "That were taken at night says which photographs. The main verb is impressed, so no extra was is needed."),
      build("Is Professor Green in her office?", "I have no idea", ["whether", "she", "has", "come back", "from lunch"], ".", "is", "Has goes with the past participle come. Whether introduces an indirect yes or no question."),
      build("Why didn't you call me last night?", "I", ["would have", "called", "if", "my phone", "had not", "died"], ".", "did", "An unreal past condition: would have called, if it had not died."),
      build("Can we use the lab this weekend?", "You need to", ["ask", "the technician", "to", "unlock", "it", "for you"], ".", "unlocks", "Ask is followed by a person and to with the base form: unlock."),
      build("How is your new apartment?", "It is not", ["as", "quiet", "as", "I had", "hoped"], ".", "than", "Not as quiet as makes the comparison. Than needs a form such as quieter."),
      build("What happened to the old theater?", "It", ["is being", "turned into", "a center", "for", "young artists"], ".", "has", "Is being turned into is a passive that describes work in progress."),
      build("I heard that you changed your major.", "Yes, I", ["realized", "how much", "I", "enjoyed", "working with", "children"], ".", "very", "How much goes before the subject and the verb. Very cannot be used with enjoyed."),
      build("Did the seminar help you?", "It made me", ["think", "about", "the way", "I", "take notes"], ".", "to", "Make someone do something has no to."),
      build("Are you ready for the debate?", "Almost, but I", ["have not", "decided", "which argument", "to", "use first"], ".", "am", "Have not decided is the present perfect. Which argument to use is a short indirect question."),
      build("Why is the bus so crowded today?", "Hardly anyone", ["wants", "to", "walk", "when", "it is", "this cold"], ".", "want", "Hardly anyone takes a singular verb: wants."),
    ],
    email: {
      scenario: "You rent a room in a student residence. For the past two weeks, people have been using the shared kitchen late at night, and the noise has kept you awake. You have already spoken to them, but nothing has changed. You have an idea that could solve the problem.",
      instruction: "Write an email to Mr. Brandt, the residence manager. In your email, do the following.",
      points: ["Describe the problem and how it affects you.", "Explain what you have already done about it.", "Propose a solution, and ask for his support."],
      to: "brandt@hillsideresidence.example", subject: "Noise in the shared kitchen",
    },
    discussion: {
      course: "urban studies", professor: "Dr. Moreau",
      question: "Many cities are trying to reduce the number of private cars in their centers. Some have closed whole streets to cars, while others charge drivers a fee to enter. Supporters say that this makes cities cleaner and safer. Critics argue that it hurts shops and people who live far from good public transportation. In your view, should cities limit private cars in their centers? Why or why not?",
      posts: [
        ["Priya", "I'm in favor. When my hometown closed its main street to cars, families started spending whole afternoons there. The air got better, and it became a place to stay, not just a road to drive through."],
        ["Mateo", "I see the attraction, but I don't think it's fair. People with money can live near the center, while others have to drive in because no bus reaches their neighborhood. A ban punishes them for something that isn't their choice."],
      ],
    },
  },
  speaking: {
    repeat: {
      intro: "You are learning to welcome visitors to a science museum. Listen to your manager and repeat what he says. Repeat only once.",
      voice: 'usm',
      sentences: [
        ["The museum opens at nine o'clock.", 8],
        ["Please leave large bags at the entrance.", 8],
        ["The space exhibition is on your left.", 9],
        ["You are welcome to touch anything with a green label.", 10],
        ["Our next guided tour begins in fifteen minutes near the stairs.", 10],
        ["If you would like to see the film, please collect a free ticket from the front desk.", 12],
        ["Visitors who have enjoyed the exhibition can support our work by becoming members of the museum.", 12],
      ],
    },
    interview: {
      intro: "You have applied to join a university program that connects students with technology projects. You will have a short online interview with the program coordinator. The coordinator will ask you some questions.",
      voice: 'ukf',
      questions: [
        "Thank you for joining me today. To begin, I'd like to hear about a project you've worked on, at work or in your studies. What was it, and what was your part in it?",
        "That's helpful, thank you. Working in a team isn't always easy. Can you tell me about a time when you disagreed with someone you were working with? What did you do?",
        "Now I'd like to ask for your opinion. Some people believe that technology makes us better at solving problems. Others feel that we've become too dependent on it. What do you think, and why?",
        "Good. One final question. Some universities want every student, whatever their subject, to learn basic programming. Do you think that's a good idea? Why or why not?",
      ],
    },
  },
};
