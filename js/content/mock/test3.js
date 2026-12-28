import { announcement, build, conversation, number, q, respond, talk } from './build.js';

const router = [
  respond('usf', "Do you happen to know if the campus post office is open today?", [
    "It should be, until four.",
    "Yes, it happened yesterday.",
    "I'd like to open it now.",
    "I read it in a blog post.",
  ], "This is a polite way to ask whether the office is open. Until four answers it and adds the closing time. The other replies reuse happen, open and post with other meanings."),
  respond('ukm', "This room's a bit stuffy, isn't it?", [
    "I'll open a window.",
    "No, the staff are very kind.",
    "It's in the next room.",
    "Only a small piece, please.",
  ], "Stuffy means that there is not enough fresh air. The speaker is hinting at a problem, and opening a window solves it. Staff only sounds a little like stuffy."),
  respond('caf', "Why don't we study outside this afternoon?", [
    "Have you seen those clouds?",
    "I left it outside the door.",
    "It's on the other side.",
    "She went out after lunch.",
  ], "Why don't we makes a suggestion, so it does not ask for a reason. Mentioning the clouds is an indirect way to say that it may rain."),
  respond('aum', "I can't get this video to play.", [
    "Try a different browser.",
    "He plays very well, though.",
    "They're playing on Saturday.",
    "It's about half an hour long.",
  ], "The speaker describes a technical problem, so a useful reply suggests something to try. The length of the video does not help."),
  respond('usm', "How did your interview go?", [
    "They've invited me back.",
    "By train, and then on foot.",
    "It goes on the top shelf.",
    "I'm going there next Friday.",
  ], "How did it go asks about the result. Being invited back means that it went well. By train answers a question about how someone traveled."),
  respond('usf', "You wouldn't have a spare pen, would you?", [
    "Here, take this one.",
    "No, I wouldn't say that.",
    "It opens at half past nine.",
    "In my spare time, usually.",
  ], "This is a careful request to borrow a pen. The reply gives one. Spare time is free time, which is a different use of spare."),
  respond('usm', "Are you taking the early train or the late one?", [
    "Whichever's cheaper.",
    "Yes, I'm taking it.",
    "The training was excellent.",
    "I'm sorry that I was late.",
  ], "An either-or question needs a choice or a way to choose. The speaker will decide by price. Yes does not say which train."),
  respond('caf', "The vending machine just ate my money.", [
    "It did that to me last week.",
    "I've already eaten, thank you.",
    "The washing machine is free now.",
    "It was a very good meal.",
  ], "Here ate means that the machine took the money and gave nothing. The reply shows that the listener knows the problem."),
  respond('usf', "Who should I talk to about changing rooms?", [
    "The housing office handles that.",
    "We talked for about an hour.",
    "It has changed quite a lot.",
    "There's plenty of room in here.",
  ], "Who can be answered with an office as well as a person. The other replies only repeat talk, change and room."),
  respond('ukm', "I heard your team won the final.", [
    "By one point, in the last minute!",
    "There are five players in each team.",
    "I'll hand in the final version soon.",
    "No, I haven't heard that song.",
  ], "The statement invites the listener to say more about the match. By one point tells how close the result was."),
  respond('aum', "Don't forget the library books are due tomorrow.", [
    "Thanks, I'd lost track.",
    "I've forgotten her name.",
    "It was due to the weather.",
    "There are books on every floor.",
  ], "A reminder is usually answered with thanks. I'd lost track means that the speaker did not remember the date. Due to means because of."),
  conversation('Conversation about a lost student card', 'Listen to a conversation between a student and an employee at a university gym.', [
    ['ukm', "Hi. I think I left my student card here last night. It's in a blue cover."],
    ['usf', "Let me check the drawer. I've got four cards, but none of them has a blue cover."],
    ['ukm', "Oh no. A new one costs twenty dollars."],
    ['usf', "Hold on. When did you last use it? Don't you need it to get into your building?"],
    ['ukm', "I do, yes. And I got in last night, after the gym. So I can't have left it here."],
    ['usf', "Then I'd look around at home before you pay for anything."],
    ['ukm', "You're right. I was wearing a different jacket, too. It's probably in the pocket."],
  ], [
    q("Why does the woman ask when the man last used the card?", [
      "To work out where it might be",
      "To check that he is a gym member",
      "To find out how much he must pay",
      "To decide if he can enter his building",
    ], "Her question leads him to see that he still had the card after he left the gym, so it is probably at home."),
    q("What will the man probably do next?", [
      "Look in a jacket at home",
      "Order a new student card",
      "Search the drawer again",
      "Buy a cover for his card",
    ], "He agrees to look at home before he pays, and says that the card is probably in the pocket of another jacket."),
  ]),
  conversation('Conversation about camping equipment', 'Listen to a conversation between two friends.', [
    ['aum', "Hey, do you still have that green tent we used last summer?"],
    ['caf', "Sure. Are you going camping?"],
    ['aum', "This weekend, with my cousins. There'll be four of us."],
    ['caf', "Four? There were three of us, and I woke up with somebody's elbow in my ear."],
    ['aum', "I remember. It was my elbow."],
    ['caf', "My sister's got a bigger one, but she's fussy about it. She'll want it back clean and completely dry."],
    ['aum', "I'd hang it up in our garage for two days, if that helps."],
    ['caf', "Then tell her exactly that. I'll send you her number."],
  ], [
    q("What does the woman imply about the green tent?", [
      "It is too small for four people.",
      "It was damaged on the last trip.",
      "It has not been cleaned since summer.",
      "It really belongs to her sister.",
    ], "It was already crowded with three people inside: she woke up with an elbow in her ear. The bigger tent is her sister's."),
    q("What does the woman suggest that the man do?", [
      "Speak to her sister himself",
      "Take fewer people with him",
      "Dry the green tent in a garage",
      "Buy a bigger tent for the trip",
    ], "Tell her exactly that means that he should promise her sister to dry the tent. She will send him the number."),
  ]),
  conversation('Conversation during a guitar lesson', 'Listen to a conversation between a music teacher and a student.', [
    ['usm', "That's much better than last week. Have you been practicing the slow part?"],
    ['ukf', "Every evening. But I still fall apart when it gets fast. My neighbors must be sick of hearing it."],
    ['usm', "Try something for me. Play the fast part again, but as quietly as you can."],
    ['ukf', "Quietly? How's that going to help?"],
    ['usm', "You're squeezing the neck of the guitar, so your fingers can't move. When you play softly, your hand relaxes."],
    ['ukf', "Huh. And I thought I just needed more practice."],
    ['usm', "No, you practice plenty. Do ten minutes a day like this, and then stop."],
  ], [
    q("According to the teacher, what causes the student's problem?", [
      "Her hand is too tense.",
      "She practices too little.",
      "Her guitar is too large for her.",
      "She has skipped the slow part.",
    ], "He says that she squeezes the neck of the guitar, so her fingers can't move. He also says that she practices plenty."),
    q("Why does the teacher tell the student to play quietly?", [
      "To help her play with a looser grip",
      "To avoid disturbing the people next door",
      "To let her hear his advice more clearly",
      "To make the slow part sound better",
    ], "When she plays softly, her hand relaxes. The student mentions the neighbors, but they are not his reason."),
  ]),
  announcement('Announcement in an art class', 'Listen to an announcement in a classroom.', [
    ['ukf', "Before you put your brushes away, a quick word about next week. We're starting portraits, and in class you'll be drawing each other, so there's no need to bring photographs. What you will need is a small mirror, because the homework is a drawing of your own face. And one more thing. Your paintings from last term are still on the shelf in the corridor. I need that space for another class, so please take them home by Friday. Anything that's still there next week will be recycled."],
  ], [
    q("Why will students need a mirror?", [
      "To complete their homework",
      "To draw another student",
      "To check the light in the room",
      "To copy an old photograph",
    ], "The homework is a drawing of their own face. In class they draw each other, which needs no mirror."),
    q("What should students do by Friday?", [
      "Collect their old paintings",
      "Hand in a finished portrait",
      "Put away the brushes and paper",
      "Clean the shelf in the corridor",
    ], "The paintings from last term must be taken home by Friday because another class needs the shelf."),
  ]),
  announcement('Announcement about the water supply', 'Listen to an announcement in a residence hall.', [
    ['usm', "Hi, everyone. A reminder that there'll be no water in this building tomorrow, from nine in the morning until about two, because a damaged pipe is being replaced. Fill a few bottles tonight. And please check that your faucets are turned off before you go out. Otherwise, you could come home to a wet floor when the water comes back on. The showers in the gym are on a different system, so you can use those as usual. The water may look a little brown at first, but it'll soon clear."],
  ], [
    q("Why should students check their faucets?", [
      "To avoid a flood in their rooms",
      "To help workers find the bad pipe",
      "To save water before the repair begins",
      "To keep brown water out of their bottles",
    ], "If a faucet is left open, water will run onto the floor when the supply comes back and nobody is there."),
    q("What does the speaker say about the gym?", [
      "Its showers will still work.",
      "Its pipes are being replaced.",
      "It will open at two o'clock.",
      "It will give out bottles of water.",
    ], "The gym showers are on a different system, so students can use them as usual."),
  ]),
  announcement('Announcement about an astronomy evening', 'Listen to an announcement at a student club.', [
    ['caf', "Hello, stargazers. Thursday's evening on the roof is still going ahead, but the moon will be nearly full, and that much light hides the fainter stars. So we've changed the plan, and we'll look at planets instead. They're bright enough not to mind. When you arrive, you'll get a piece of red plastic to put over your phone. Please use it. Your eyes need about twenty minutes to get used to the dark, and one white screen ruins that for everybody. If it's cloudy, we'll meet in the club room and watch a film."],
  ], [
    q("Why has the plan for Thursday changed?", [
      "The sky will not be dark enough.",
      "The weather is expected to be bad.",
      "The roof is being repaired.",
      "The club has bought a new telescope.",
    ], "The moon will be nearly full, and its light hides the fainter stars. Clouds are only a possibility, with a film as the backup."),
    q("What is the red plastic for?", [
      "Protecting people's night vision",
      "Keeping phones safe from the rain",
      "Showing the way up to the roof",
      "Taking clearer photographs of planets",
    ], "It covers the phone, because a white screen ruins eyes that have become used to the dark."),
  ]),
  talk('Talk about maps', 'Listen to part of a talk in a geography class.', [
    ['usf', "Picture the map of the world that hung in your school. Greenland's enormous on it, isn't it? It looks about as big as Africa. In reality, Africa is roughly fourteen times larger."],
    ['usf', "So was the person who made it careless? Not at all. That kind of map goes back to Gerardus Mercator, who published it in fifteen sixty-nine as a tool for sailors. If you draw a straight line between two ports on his map, you can follow that one compass direction all the way across the ocean. But to make that work, he had to stretch everything more and more toward the poles. Size was the price he paid."],
    ['usf', "And here's the deeper problem. The Earth is round, and paper is flat. Try pressing the peel of an orange flat on a table. It tears, or it stretches. Every flat map has to give something up. There are maps that show areas correctly, but on those the continents have odd shapes, as if someone had pulled them like dough."],
    ['usf', "So please don't go home saying that one map is right and another is wrong. Ask what each one was made for. If you're comparing the forests of Canada and Brazil, for instance, you want a map that respects size."],
  ], [
    q("What is the talk mainly about?", [
      "Why flat maps cannot be right in every way",
      "How sailors in the past crossed the ocean",
      "Why old maps are no longer used in schools",
      "How the true size of Africa was discovered",
    ], "Greenland, Mercator and the orange all lead to one point: every flat map has to give something up."),
    q("What does the speaker say about Mercator?", [
      "He made his map for a practical purpose.",
      "He made mistakes because he was careless.",
      "He wanted northern countries to seem powerful.",
      "He based his map on the drawings of sailors.",
    ], "The map was a tool for sailors. The speaker says that he was not careless at all."),
    q("Why does the speaker mention an orange?", [
      "To show why a round surface is hard to flatten",
      "To compare the sizes of two different continents",
      "To describe how the first globes were produced",
      "To explain how fruit was carried across the ocean",
    ], "The peel tears or stretches when it is pressed flat, and the same is true of the surface of the Earth."),
    q("What does the speaker advise students to do?", [
      "Choose a map that suits their purpose",
      "Use a globe in place of printed maps",
      "Avoid maps that change the shapes of continents",
      "Compare several maps of the same country",
    ], "She tells them to ask what each map was made for, and gives the comparison of forests as an example."),
  ]),
  talk('Talk about the umbrella', 'Listen to part of a talk in a history class.', [
    ['ukm', "If you were a man walking through London with an umbrella in seventeen fifty, people would stare at you. Umbrellas themselves weren't new. They'd existed for thousands of years, in Egypt, in China, across the Middle East. But for much of that time they gave shade, not shelter from rain, and they were often a sign of rank. A servant held one over somebody important."],
    ['ukm', "In England, women had begun to use them in the rain. But a man with an umbrella was thought weak, or too poor to pay for a carriage. The one we remember is Jonas Hanway, a merchant who'd seen umbrellas on his travels. He's said to have carried one around London for thirty years, and put up with the jokes."],
    ['ukm', "Some of the angriest people were the drivers of hired coaches. Can you guess why? Rain was good for business. A dry man on foot was a lost customer."],
    ['ukm', "But courage wasn't enough. Early umbrellas were heavy things, with ribs of wood or whalebone and cloth soaked in oil. In the eighteen fifties, a manufacturer called Samuel Fox began to sell umbrellas with light steel ribs. They became cheap and slim, and before long, a neatly rolled umbrella was the mark of a gentleman. The very thing that had once made him look ridiculous."],
  ], [
    q("What is the talk mainly about?", [
      "How the umbrella became acceptable for men",
      "How one merchant invented the umbrella",
      "Why carriages disappeared from London",
      "Why umbrellas went out of use in Egypt",
    ], "The talk moves from the stares of seventeen fifty to the gentleman with a rolled umbrella. Hanway only carried one, and umbrellas were already ancient."),
    q("Why were coach drivers angry about umbrellas?", [
      "They lost passengers because of them.",
      "They had to hold them for customers.",
      "They found that umbrellas scared the horses.",
      "They were too poor to buy umbrellas.",
    ], "People who stayed dry on foot did not need to pay for a coach when it rained."),
    q("What does the speaker say about early umbrellas?", [
      "They weighed a lot.",
      "They had steel ribs.",
      "They were sold cheaply.",
      "They broke in strong winds.",
    ], "He calls them heavy things made with wood or whalebone and oiled cloth. Steel ribs and low prices came later."),
    q("What does the speaker find interesting about the rolled umbrella?", [
      "It came to stand for the opposite of what it had before.",
      "It was more popular with women than with gentlemen.",
      "It was the first umbrella that could be used in the rain.",
      "It looked exactly like the ones used in ancient China.",
    ], "It became the mark of a gentleman, although an umbrella had once made a man look ridiculous."),
  ]),
];

const upper = [
  respond('ukf', "I'm not sure I'd have put it quite like that.", [
    "Was I too direct?",
    "You can put it on my desk.",
    "I'm quite sure it was there.",
    "I'd like it as well, please.",
  ], "Put it means expressed it. The speaker gently criticizes what the other person said, and the reply asks what was wrong with it."),
  respond('usm', "Any chance you could cover my shift on Sunday?", [
    "What time would I have to start?",
    "There's a good chance of rain, too.",
    "I covered it with an old blanket.",
    "The shop has shifted to Mill Road.",
  ], "To cover a shift is to work in someone's place. The reply does not promise yet but asks for a detail first."),
  respond('caf', "Well, so much for our picnic.", [
    "There's always next weekend.",
    "You're welcome, it was nothing.",
    "About thirty dollars altogether.",
    "I picked it up this morning.",
  ], "So much for means that a plan has failed. The reply comforts the speaker by offering another day. It is not a way of saying thank you."),
  respond('usm', "I'd take those reviews with a grain of salt if I were you.", [
    "You think they're exaggerated?",
    "No salt for me, thanks.",
    "I'll take two of those, then.",
    "I've reviewed my notes already.",
  ], "To take something with a grain of salt is not to believe it completely. The reply checks that meaning."),
  conversation('Conversation about a job at a bakery', 'Listen to a conversation between a student and the manager of a bakery.', [
    ['ukf', "So, you've seen the hours. Saturdays, five till eleven in the morning."],
    ['usm', "Five? The ad said weekend mornings. I was picturing something more like eight."],
    ['ukf', "Everyone does. That's why I'm looking for someone for the third time this year."],
    ['usm', "Well, I do need the work, and I love baking."],
    ['ukf', "Ah, you won't be near the ovens, I should warn you. It's packing orders and washing trays, at least to begin with."],
    ['usm', "And later on?"],
    ['ukf', "Later on, if you're still turning up at five, we'll talk about ovens."],
    ['usm', "Fair enough. Could I try it for one Saturday and see how it goes?"],
    ['ukf', "I was about to suggest the same thing."],
  ], [
    q("What does the manager imply about earlier employees?", [
      "They gave up because of the hours.",
      "They were not trained to use the ovens.",
      "They made mistakes when packing orders.",
      "They asked for more money than she could pay.",
    ], "Everyone expects a later start, and she says that this is why she is looking for someone for the third time this year."),
    q("What do the speakers agree on?", [
      "Starting with a single trial day",
      "Moving the shift to eight o'clock",
      "Letting the man bake on Saturdays",
      "Meeting again later in the year",
    ], "He asks to try it for one Saturday, and she was about to suggest the same thing. The ovens are only a possibility for later."),
  ]),
  conversation('Conversation about a podcast', 'Listen to a conversation between two students.', [
    ['caf', "I've listened to our episode. The interview's great. The first six minutes, not so much."],
    ['ukm', "But that's where I explain the history of the village."],
    ['caf', "And you explain it very well. But I was washing the dishes while I listened, and by minute three, I was thinking about the dishes."],
    ['ukm', "Ouch. So you want to cut it?"],
    ['caf', "No, we need it. But what if we open with her story about the flood, and drop your history in later, a bit at a time?"],
    ['ukm', "Hmm. They'd certainly want to know how she got out."],
    ['caf', "Exactly. After that, they'll sit through anything."],
    ['ukm', "I'm choosing to take that as a compliment."],
  ], [
    q("Why does the woman mention washing the dishes?", [
      "To show that the opening did not hold her attention",
      "To explain why she did not finish the whole episode",
      "To suggest a more interesting topic for the next one",
      "To complain that the man had left her with extra work",
    ], "By minute three she was thinking about the dishes, so the history at the start had become boring for her."),
    q("What does the woman want to do with the history section?", [
      "Spread it through the episode",
      "Remove it from the recording",
      "Have the guest explain it instead",
      "Put it all at the very end",
    ], "She says that they need it, but wants to drop it in later, a bit at a time."),
  ]),
  talk('Talk about yawning', 'Listen to part of a talk in a psychology class.', [
    ['caf', "A warning before I start. This topic's catching. In the next few minutes, quite a few of you will yawn, and I promise not to take it personally."],
    ['caf', "So why do we do it? Most people will tell you that the body needs oxygen. It's a sensible idea, and the nice thing is that you can test it. In the nineteen eighties, the psychologist Robert Provine had students breathe air with extra oxygen, and air with extra carbon dioxide. If the idea were right, the first should have reduced yawning, and the second should have increased it. Neither made a difference. And yet you'll still hear the oxygen story everywhere."],
    ['caf', "A more recent proposal is that yawning cools the brain. There's some support for it. In one experiment, people who held something cold to their forehead yawned far less. But plenty of researchers aren't convinced, so think of it as a candidate, not a winner."],
    ['caf', "Then there's the social side. Babies yawn even before they're born. But they don't seem to catch yawns from other people until they're several years old. That suggests to me that we're really looking at two things. There's an old reflex, and there's a later habit of tuning in to the people around us, which makes use of it."],
  ], [
    q("Why does the speaker describe the experiment with different kinds of air?", [
      "To show that a popular explanation failed a test",
      "To prove that students yawn more than other people",
      "To explain how the brain receives enough oxygen",
      "To warn listeners about the risks of early research",
    ], "The oxygen idea predicted a change in yawning, but neither kind of air made a difference."),
    q("What is the speaker's opinion of the idea that yawning cools the brain?", [
      "It is possible but unproven.",
      "It has been shown to be false.",
      "It explains only yawning in babies.",
      "It is accepted by most researchers.",
    ], "There is some support, but many researchers are not convinced. She calls it a candidate, not a winner."),
    q("What does the speaker say about babies?", [
      "They yawn before they can catch a yawn.",
      "They start to yawn when they are several years old.",
      "They yawn more often than adults do.",
      "They yawn when they see a parent yawn.",
    ], "Babies yawn even before birth, but catching yawns from others comes several years later."),
    q("What does the speaker conclude about yawning?", [
      "It combines a reflex with a social response.",
      "It is mainly a sign that people are bored.",
      "It began as a way of sending messages to a group.",
      "It serves no purpose in modern human beings.",
    ], "She thinks that there are two things: an old reflex, and a later habit of tuning in to other people."),
  ]),
  talk('Talk about caves', 'Listen to part of a talk in a geology class.', [
    ['aum', "When people walk into a really big cave, they often ask me what dug it. An earthquake? In most limestone caves, the honest answer is rain."],
    ['aum', "Rain picks up a little carbon dioxide from the air. Then it soaks into the ground, and there it picks up a great deal more, because roots and tiny creatures in the soil are breathing it out. That gives you a very weak acid. And limestone, unlike most common rocks, dissolves in it. So the water creeps into the cracks and carries the rock away, one invisible bit at a time. A passage big enough to walk through may take a hundred thousand years."],
    ['aum', "Later, the water drains out and the cave fills with air. Now the process turns around. Water's still dripping from the roof, loaded with dissolved rock, and slowly it builds those beautiful stone icicles. You may have read that the drops simply evaporate. But deep caves are so damp that very little evaporates. What happens is that carbon dioxide escapes from the drop, like a fizzy drink going flat. And water that's lost its gas can't hold as much rock, so it leaves some behind."],
    ['aum', "I rather like that. The gas makes the room when it goes into the water, and it decorates the room when it comes out."],
  ], [
    q("Where does the water get most of its carbon dioxide?", [
      "From the soil",
      "From the open air",
      "From the limestone",
      "From deep inside the cave",
    ], "Rain picks up a little from the air and a great deal more in the soil, where roots and tiny creatures breathe it out."),
    q("What common explanation does the speaker correct?", [
      "That stone icicles form by evaporation",
      "That limestone dissolves in a weak acid",
      "That large passages take a very long time to form",
      "That the air in deep caves is damp",
    ], "You may have read that the drops evaporate, but deep caves are too damp for that. The gas escapes instead."),
    q("Why does the speaker mention a fizzy drink?", [
      "To illustrate how gas leaves the water",
      "To show how strong the acid becomes",
      "To describe the sound of dripping water",
      "To explain why cave water tastes unusual",
    ], "A drink goes flat when its gas escapes, and the same thing happens to a drop on the roof of a cave."),
    q("What point does the speaker make at the end?", [
      "The same gas helps to create and to decorate caves.",
      "Caves are more attractive before the water drains out.",
      "The decorations in caves will dissolve again one day.",
      "Rain does more damage to caves than earthquakes do.",
    ], "Going into the water, the gas makes the room. Coming out again, it leads to the stone decorations."),
  ]),
];

const lower = [
  respond('ukf', "What time does the supermarket close?", [
    "At ten, I think.", "It's close to the park.", "On Green Street.", "Some milk and eggs.",
  ], "What time asks about the clock. Close to the park uses close with the meaning near."),
  respond('usm', "Would you like some more tea?", [
    "Just half a cup, please.", "Yes, I like him very much.", "It was two dollars.", "There are more people today.",
  ], "This is an offer. Just half a cup accepts a small amount."),
  respond('caf', "How do I get to the science building?", [
    "Walk past the fountain.", "It was built last year.", "I'm studying physics.", "At half past two.",
  ], "How do I get to asks for directions."),
  respond('aum', "Can I pay by card?", [
    "Sorry, it's cash only.", "It's a birthday card.", "He got paid on Friday.", "I play cards, too.",
  ], "Cash only means that cards are not accepted."),
  respond('usf', "When did you move to this city?", [
    "Two years ago.", "By car, with my brother.", "It's a very big city.", "Next September.",
  ], "When did asks about a time in the past. Next September is in the future."),
  respond('ukm', "My computer is very slow today.", [
    "Did you try restarting it?", "Please speak more slowly.", "I'll walk there today.", "It's on the second floor.",
  ], "The speaker has a problem, so a helpful reply suggests a solution."),
  respond('usm', "Why are you wearing a suit?", [
    "I have an interview later.", "It's in the closet.", "I'll wear it tomorrow.", "They sell suits and shoes.",
  ], "Why asks for a reason. People often dress well for an interview."),
  respond('ukf', "Let's meet in front of the museum.", [
    "OK, see you there at six.", "I met him last year.", "It has some old paintings.", "The front seats are full.",
  ], "Let's makes a suggestion. OK accepts it, and the reply adds a time."),
  conversation('Conversation at a bus stop', 'Listen to a conversation at a bus stop.', [
    ['usf', "Excuse me, has the number twelve come yet?"],
    ['aum', "No, it hasn't. It's twenty minutes late."],
    ['usf', "Oh no. I have an exam at ten."],
    ['aum', "Look, there's a message on my phone. The road by the river is closed, so all the buses there are late."],
    ['usf', "Is there another way to the university?"],
    ['aum', "Yes, the number five. It stops around the corner. I'm taking it, too."],
    ['usf', "Great. I'll come with you."],
  ], [
    q("Why is the bus late?", ["A road is closed.", "The driver is ill.", "It has broken down.", "There is too much snow."],
      "The message says that the road by the river is closed."),
    q("What will the woman do?", ["Take a different bus", "Walk to the university", "Wait for the number twelve", "Call her teacher about the exam"],
      "She will go with the man, who is taking the number five."),
  ]),
  conversation('Conversation about a favor', 'Listen to a conversation between two neighbors.', [
    ['caf', "Hi, Sam. Can I ask you a favor? I'm going home for a week."],
    ['ukm', "Sure. What do you need?"],
    ['caf', "Could you water my plants? There are only three."],
    ['ukm', "Of course. Every day?"],
    ['caf', "No, just twice. Too much water is bad for them. I'll give you my key on Sunday."],
    ['ukm', "No problem."],
    ['caf', "And please eat the fruit in my kitchen. It won't be any good when I come back."],
  ], [
    q("What does the woman ask the man to do?", ["Take care of her plants", "Buy her some fruit", "Drive her home on Sunday", "Clean her kitchen"],
      "She asks him to water her three plants while she is away."),
    q("Why does the woman want the man to eat the fruit?", ["It will go bad.", "She does not like it.", "He helped her to buy it.", "He has not had lunch."],
      "It won't be any good when she comes back after a week."),
  ]),
  announcement('Announcement at a chess club', 'Listen to an announcement at a student club.', [
    ['ukm', "Hello, everyone, and welcome to the chess club. We meet in this room every Tuesday at six. You don't have to be a good player. If you're new to the game, please sit by the door, and we'll teach you the rules. If you already play, write your name on the list for our competition. It starts next month, and the winner gets two tickets to the theater. There's also some cake on the back table, so please take a piece."],
  ], [
    q("Where should new players sit?", ["Near the door", "At the back table", "Next to the window", "In another room"],
      "He asks people who are new to the game to sit by the door. The back table has the cake."),
    q("Why should people write their names on the list?", ["To enter a competition", "To learn the rules", "To buy theater tickets", "To get some cake"],
      "The list is for players who want to take part in the competition next month."),
  ]),
  announcement('Announcement about a dining hall survey', 'Listen to an announcement in a university dining hall.', [
    ['usf', "Hi, everybody. We'd like to know what you think of the food here. There's a short survey on our website, and it takes only five minutes. You can tell us which meals you like and which ones you don't. We may also open earlier on weekends, so please tell us if that's a good idea. Everyone who finishes the survey by Sunday will get a free coffee. Just show the last page to the person at the desk."],
  ], [
    q("What may change at the dining hall?", ["The opening time on weekends", "The price of a cup of coffee", "The place where students pay", "The number of tables"],
      "She says that the dining hall may open earlier on weekends."),
    q("What will students get if they finish the survey?", ["A free drink", "A free meal", "A new menu", "A ticket for the weekend"],
      "Everyone who finishes the survey by Sunday will get a free coffee."),
  ]),
];

export default {
  id: 'm3',
  title: 'Full mock 3',
  readingForm: 'test3',
  listening: { router: number('l3r', router), upper: number('l3u', upper), lower: number('l3l', lower) },
  writing: {
    sentences: [
      build("How did you find such a cheap flight?", "I", ["set up", "an alert", "that", "tells", "me"], "when prices drop.", "tell", "That refers to an alert, which is singular, so the verb is tells."),
      build("What did that woman ask you?", "She asked me", ["if", "this train", "stopped", "near"], "the airport.", "did", "A reported yes or no question uses if and statement order. The question word did is not used."),
      build("Is Ana still working on her thesis?", "Yes, she", ["has", "been", "writing", "it", "since"], "January.", "is", "An action that began in the past and still continues takes has been writing. Is cannot stand before been."),
      build("Why do you go to the old library?", "It is", ["much easier", "to", "concentrate", "on", "my reading"], "there.", "concentrating", "After it is easier comes to with the base form: to concentrate."),
      build("How was your hike on Sunday?", "The path was", ["so steep", "that", "we", "had to", "turn back"], ".", "such", "So goes with an adjective alone. Such needs a noun, as in such a steep path."),
      build("Who is that man by the window?", "He is the neighbor", ["whose", "dog", "barks", "at everyone"], "in our building.", "who", "Whose shows that the dog belongs to the neighbor. Who cannot stand before a noun in this way."),
      build("The concert last night was wonderful.", "I wish", ["I", "had", "known", "about", "it"], "earlier.", "knew", "A wish about the past takes the past perfect: had known. Knew cannot follow had."),
      build("Why does your brother look so tired?", "He", ["stayed up all night", "to", "finish", "packing", "his bags"], ".", "packed", "To finish gives his purpose, and finish is followed by the -ing form: packing."),
      build("Can I put these batteries in the kitchen trash?", "No, they", ["should not", "be", "thrown", "away", "with"], "other garbage.", "throw", "The passive after should not is be with a past participle: thrown."),
      build("What did you like about the town?", "I was surprised by", ["how friendly", "the people", "were", "to"], "strangers.", "did", "After a preposition, how friendly is followed by statement order: the people were. No did is needed."),
    ],
    email: {
      scenario: "You registered online for next term's courses last week. You chose a course called Introduction to Film Music, but your schedule now shows a course on business law, which you did not select. Classes begin on Monday, and you know that the film music course has only a few places left. Mr. Halloran is the administrator who is responsible for course registration.",
      instruction: "Write an email to Mr. Halloran. In your email, do the following.",
      points: ["Describe the mistake in your schedule.", "Explain why it is important for you to take the course you chose.", "Ask him to correct the mistake, and find out what you should do before Monday."],
      to: "halloran@lakesideuniversity.example", subject: "Mistake in my course registration",
    },
    discussion: {
      course: "education", professor: "Dr. Lindqvist",
      question: "A growing number of schools are replacing printed textbooks with tablets. Supporters say that tablets are lighter, easier to update and more interesting for students. Opponents worry about distraction, cost and the effect of long hours in front of a screen. In your opinion, should schools replace printed textbooks with tablets? Why or why not?",
      posts: [
        ["Amara", "I'm for it. At my school, some of our geography books were older than we were, and one still showed countries that no longer exist. A tablet can be updated overnight. It also lets a student enlarge the text or listen to it, which helps people who find reading difficult."],
        ["Felix", "I would keep the books. When I read on a screen, a message appears every few minutes, and I forget what the paragraph was about. A printed page asks for nothing except my attention. Besides, a dropped book still works, but a dropped tablet is an expensive problem for a family."],
      ],
    },
  },
  speaking: {
    repeat: {
      intro: "You are learning to help travelers at a train station. Listen to the station manager and repeat what he says. Repeat only once.",
      voice: 'ukm',
      sentences: [
        ["The ticket office is downstairs.", 8],
        ["Please stand behind the yellow line.", 8],
        ["The next train to the coast leaves at noon.", 9],
        ["You can save money if you book your ticket online.", 10],
        ["If your train is delayed, you can sit in the waiting room.", 10],
        ["Please check the screen before you go, because the platform sometimes changes at the last minute.", 12],
        ["If you leave a bag on the train, we can call the next station and ask about it.", 12],
      ],
    },
    interview: {
      intro: "You have agreed to take part in a survey about travel and how people get around. You will have a short online interview with a researcher. The researcher will ask you some questions.",
      voice: 'caf',
      questions: [
        "Thank you for taking the time to talk to me. Let's begin with your daily life. How do you usually get around the place where you live, and what would you change about it?",
        "I see, thank you. Please think of a longer journey that you remember well, either because it was enjoyable or because something went wrong. Where were you going, and what made the journey memorable?",
        "That's interesting. Next, I'd like your opinion. Some people plan every detail of a trip before they leave. Others prefer to decide things along the way. Which do you think is the better way to travel, and why?",
        "Thank you. This is my last question. Some cities have made buses and trains free for everyone who lives there. Do you think that public transportation should be free? Why or why not?",
      ],
    },
  },
};
