// Two full Listening tests with the same shape and timing as the Listening section of a mock: 31
// questions in stage 1, then 16 harder or easier ones. Recordings are as long as the official ones,
// and every talk starts with its main topic, as in the official practice tests.
import { announcement, conversation, number, q, respond, talk } from '../mock/build.js';

const test = (n, { router, upper, lower }) => ({
  id: `lt${n}`, title: `Listening test ${n}`,
  listening: { router: number(`lt${n}r`, router), upper: number(`lt${n}u`, upper), lower: number(`lt${n}l`, lower) },
});

const test1 = {
  router: [
    respond('usm', "Where should I leave these keys?", ["Maya will take them.", "Turn left at the lights.", "They're made of steel.", "At a quarter to nine."], "Where asks for a place. The reply says that a person will take them, which solves the problem."),
    respond('ukf', "Did you see the game last night?", ["I had to work late.", "It's a board game.", "He plays quite well.", "I'll see you tonight."], "Working late means no, with a reason. The reply does not say no directly."),
    respond('caf', "I'm not sure this sweater fits me.", ["Try a larger size.", "It fits in the drawer.", "I'm sure he's coming.", "It's ninety percent wool."], "The speaker has a doubt about the size. The reply suggests a solution."),
    respond('usf', "When will the results be posted?", ["By Friday at the latest.", "On the bulletin board.", "The post office is closed.", "I got a B plus."], "When asks for a time. The bulletin board would answer a question with where."),
    respond('aum', "Would you like to see the photos from the trip?", ["I'd love to, but I'm late for class.", "It was a long trip, but a very good one.", "I saw him on Monday.", "The camera was a gift."], "This is an offer. The reply wants to accept but gives a reason for not doing it now."),
    respond('ukm', "Isn't this the train to Boston?", ["No, that one leaves from track four.", "It rained all the way there.", "I trained for three months.", "Yes, I bought it when I was in Boston."], "The speaker is checking the train. The reply corrects this and says where the right one leaves."),
    respond('usm', "Who recommended this restaurant?", ["I read about it online.", "The fish, probably.", "I'd recommend a reservation.", "It's near the river."], "Who asks for a person. The reply explains that no particular person did."),
    respond('caf', "The professor said we can work in pairs.", ["Do you have a partner yet?", "These pears aren't ripe.", "It works very well.", "I need a new pair of shoes."], "The news makes a partner necessary. The reply takes the next step."),
    respond('ukf', "Could you water my plants while I'm away?", ["How often do they need it?", "It's a long way from here.", "I planted them in spring.", "No, I'm not thirsty."], "This is a request. A question about how often shows that the person is willing."),
    respond('usf', "Why did Omar leave the party so early?", ["He has an exam in the morning.", "He lives with a friend on the third floor.", "It was a surprise party.", "He left it on the table."], "Why asks for a reason. An exam the next morning is a good one."),
    respond('aum', "You've met my cousin, haven't you?", ["Only once, at your wedding.", "The meeting is at two, I believe.", "Yes, I have a cousin.", "No, she isn't tall."], "The tag asks for confirmation. Only once means yes, but we hardly know each other."),
    conversation('Conversation about a museum job', 'Listen to a conversation between two students.', [
      ['usf', "You look tired. Did you work at the museum again last night?"],
      ['usm', "Until eleven. There was a private party in the dinosaur hall."],
      ['usf', "That sounds like fun."],
      ['usm', "Not when you're the one picking up glasses. I've asked to go back to the ticket desk."],
      ['usf', "Would you earn less there?"],
      ['usm', "A little. But I'd be home by six, and I could finally study."],
    ], [
      q("What did the man do at the party?", ["He cleaned up.", "He sold tickets.", "He gave a tour.", "He served food."], "He was the one picking up glasses. The ticket desk is where he wants to work again."),
      q("Why does the man want to change his job?", ["To have more time for studying", "To earn more money", "To meet more people", "To avoid a long trip home"], "He would earn a little less, but he would be home by six and could study."),
    ]),
    conversation('Conversation about a train ticket', 'Listen to a conversation at a train station.', [
      ['caf', "Good morning. I missed the nine o'clock train. Can I use this ticket on the next one?"],
      ['ukm', "Let me see. I'm afraid this kind is only good for one train."],
      ['caf', "But the bus from campus was forty minutes late. I have a message from the bus company."],
      ['ukm', "Ah. That changes things. If the delay wasn't your fault, I can stamp the ticket for you."],
      ['caf', "Great. It's here on my phone."],
      ['ukm', "That'll do. The next train leaves in ten minutes from platform two."],
    ], [
      q("Why did the woman miss her train?", ["Her bus was late.", "She went to the wrong platform.", "She could not find her ticket.", "She misread the schedule."], "The bus from campus was forty minutes late."),
      q("What will the man do for the woman?", ["Let her use the same ticket", "Give her money back", "Call the bus company", "Sell her a cheaper ticket"], "He will stamp the ticket, because the delay wasn't her fault."),
    ]),
    conversation('Conversation about a history project', 'Listen to a conversation between two students.', [
      ['aum', "I've finished my half of the history project. How's yours?"],
      ['ukf', "Well, I've chosen the pictures."],
      ['aum', "And the text?"],
      ['ukf', "I've got a very good title."],
      ['aum', "Anna. It's due on Wednesday."],
      ['ukf', "I know, I know. I've had three tests this week. I'm free all day tomorrow, and I'll send you everything by midnight."],
      ['aum', "All right. Then I'll check it on Tuesday morning."],
    ], [
      q("What does the woman imply when she says that she has a very good title?", ["She has written very little.", "She is proud of her work.", "She wants to change the topic.", "She has a better idea than the man."], "The man asks about the text, and she can only mention the title. It is a humorous way to admit that nothing else is ready."),
      q("What will the woman probably do tomorrow?", ["Work on the project", "Take a test", "Check the man's part", "Meet the man on campus"], "She is free all day tomorrow and promises to send everything by midnight."),
    ]),
    announcement('Announcement in a dormitory', 'Listen to an announcement in a residence hall.', [
      ['caf', "Hello, everyone. On Thursday morning, between nine and eleven, we'll test the fire alarms in this building. The alarm will ring several times. You don't need to leave your room during the test. But if you hear it at any other time, please take the stairs and go to the parking lot, as usual. If you're planning to sleep late on Thursday, you may want to buy some earplugs."],
    ], [
      q("What is the main purpose of the announcement?", ["To inform residents about a test", "To ask residents to leave the building", "To report a fire in a residence hall", "To explain new parking rules"], "The alarms will be tested on Thursday morning."),
      q("Why does the speaker mention earplugs?", ["The test will be noisy.", "Residents have complained about parties.", "They are sold in the building.", "They are needed for an exam."], "The alarm will ring several times, so people who want to sleep will need them."),
    ]),
    announcement('Announcement in a literature class', 'Listen to an announcement in a classroom.', [
      ['usm', "Good morning. Some good news to start with. The writer of the novel that we've just finished, Elena Marsh, will be on campus next Tuesday, and she's agreed to visit our class. We'll have her for thirty minutes, so I'd like to use the time well. Please post one question for her on the course page by Sunday evening. I'll choose the best ten and send them to her in advance."],
    ], [
      q("What is the announcement mainly about?", ["A visit from an author", "A new novel for the course", "A change in the class schedule", "A writing competition"], "The writer of the novel will visit the class next Tuesday."),
      q("What should students do by Sunday?", ["Submit a question", "Finish the novel", "Write to the author", "Choose ten classmates"], "They should post one question on the course page. The professor sends the best ones to the writer."),
    ]),
    announcement('Announcement at a swimming pool', 'Listen to an announcement at a university sports center.', [
      ['ukf', "May I have your attention, please? The large pool will close in fifteen minutes for a swimming competition. The small pool and the gym will stay open until ten as usual. If you'd like to watch the competition, seats are free, but please enter through the main hall, and not through the locker rooms. Thank you."],
    ], [
      q("Why is the large pool going to close?", ["An event will take place there.", "It needs to be cleaned.", "The center closes early today.", "Too many people are using it."], "It will close for a swimming competition."),
      q("What should people do if they want to watch?", ["Use the main hall entrance", "Buy a ticket", "Wait in the locker rooms", "Go to the small pool"], "They should enter through the main hall. The seats are free."),
    ]),
    talk('Talk about canned food', 'Listen to a talk in a history class.', [
      ['usm', "Today, a can of soup is about the least exciting thing in a kitchen. But preserving food in this way was once a real breakthrough, and it began with an army. Around eighteen hundred, France was at war, and feeding soldiers was a huge problem. So the government offered a prize for a new way to keep food fresh."],
      ['usm', "The winner was a cook and candy maker, Nicolas Appert. After years of experiments, he put food into glass bottles, closed them tightly, and heated them in boiling water. The food stayed good for months. Appert couldn't explain why. Nobody knew yet that tiny living things make food go bad, and that heat kills them. That came about fifty years later, with Louis Pasteur."],
      ['usm', "Glass breaks easily, of course, so others soon began to use metal cans. Those early cans were strong. Perhaps too strong. The can opener wasn't invented until decades later. Until then, people were told to use a hammer and a chisel."],
      ['usm', "At first, canned food was expensive, and mostly sailors and soldiers ate it. How did it end up in every kitchen? That's our next question."],
    ], [
      q("What is the main topic of the talk?", ["The early history of a way to preserve food", "The diet of French soldiers", "The discovery of tiny living things in our food", "The advantages of glass over metal"], "The talk follows the method from Appert's bottles to metal cans. Soldiers and Pasteur are only parts of that story."),
      q("What does the speaker say about Appert?", ["He did not know why his method worked.", "He was a soldier in the French army.", "He learned the method from Pasteur.", "He invented the metal can."], "Appert couldn't explain why the food stayed good. The explanation came about fifty years later."),
      q("Why does the speaker mention a hammer?", ["To show that early cans were difficult to open", "To explain how metal cans were made in those days", "To describe a tool that Appert used", "To show why bottles were dangerous"], "There was no can opener yet, so people were told to use a hammer and a chisel."),
      q("What will the speaker most likely discuss next?", ["How canned food became common in homes", "How sailors cooked their meals during long trips", "How the can opener was invented", "Why wars lead to inventions"], "How did it end up in every kitchen? That's our next question."),
    ]),
    talk('Talk about Roman concrete', 'Listen to a talk in an engineering class.', [
      ['ukf', "Modern concrete is strong, but it doesn't last forever. In sea water, it can start to fall apart within fifty years. And yet there are Roman harbors that have been standing in the sea for two thousand years. What did the Romans know that we don't?"],
      ['ukf', "Part of the answer is their recipe. The Romans mixed lime with volcanic ash, and added pieces of rock. When sea water enters this mixture, it reacts with the ash, and new crystals slowly grow inside. So the water that destroys our concrete can actually make theirs stronger."],
      ['ukf', "There may be another secret. Roman concrete is full of small white lumps of lime. For a long time, people thought they were a sign of careless mixing. But a study published in twenty twenty-three suggests that they repair the material. When a small crack appears and water gets in, the lime dissolves, and then hardens again and fills the crack."],
      ['ukf', "So why don't we simply use the Roman recipe? Well, it hardens slowly, and we like to build fast. And it wouldn't hold up a skyscraper."],
    ], [
      q("What is the talk mainly about?", ["Why Roman concrete has lasted so long", "How the Romans built harbors around the sea", "Why modern buildings are expensive", "How volcanic ash is collected"], "The speaker asks what the Romans knew and explains the recipe and the lumps of lime."),
      q("What happens when sea water enters Roman concrete?", ["New crystals form inside it.", "The volcanic ash is washed out.", "It hardens more quickly.", "It becomes white."], "The water reacts with the ash, and new crystals slowly grow, which can make the material stronger."),
      q("Why does the speaker mention careless mixing?", ["To describe an earlier belief that may be wrong", "To explain why some harbors were destroyed", "To warn young engineers about a common mistake", "To criticize the way concrete is made today"], "People used to think that the white lumps came from careless mixing. A newer study suggests that they are useful."),
      q("What does the speaker imply about the Roman recipe?", ["It does not suit many modern projects.", "It has been completely lost.", "It is cheaper than modern concrete.", "It should be used for tall buildings."], "It hardens slowly and wouldn't hold up a skyscraper."),
    ]),
  ],
  upper: [
    respond('ukm', "I was wondering if you'd had a chance to look at my draft.", ["It's at the top of my pile.", "There's a cold draft in here.", "I looked for it everywhere.", "Yes, it was pure chance."], "This is a polite way to ask if the draft has been read. At the top of my pile means not yet, but it is next."),
    respond('usf', "You wouldn't know who left this here, would you?", ["It was here when I came in.", "He left the office at about six.", "Yes, turn right here.", "I'd leave a bit earlier."], "The speaker wants to know the owner. The reply means that the person has no idea."),
    respond('caf', "Not exactly the weather they promised us.", ["And I left my coat at home.", "I'll keep my promise.", "It doesn't matter whether he comes.", "Exactly a week ago."], "The speaker is complaining about bad weather. The reply agrees by adding a complaint."),
    respond('aum', "How on earth did you finish that so quickly?", ["Leah gave me a hand.", "It's two miles by bicycle.", "Around the world in a year.", "I'd rather finish it later."], "How on earth shows surprise. Give a hand means help, which explains the speed."),
    conversation('Conversation about an apartment', 'Listen to a conversation between two friends.', [
      ['usf', "So, are you going to take the apartment?"],
      ['ukm', "I was ready to sign. Then I went back in the evening."],
      ['usf', "And?"],
      ['ukm', "It turns out there's a music school downstairs. Drums on Tuesdays, trumpets on Thursdays."],
      ['usf', "Ouch. Still, you're at the library most evenings anyway."],
      ['ukm', "That's what I keep telling myself. And I won't find that kitchen anywhere else at that price."],
      ['usf', "Sounds to me like you've already decided."],
      ['ukm', "Ask me again on a Thursday."],
    ], [
      q("What did the man find out in the evening?", ["The building can be noisy.", "The kitchen is very small.", "The rent is higher than he thought.", "The library is too far away."], "There is a music school downstairs, with drums and trumpets in the evening."),
      q("What does the man imply at the end?", ["He is still not completely sure.", "He will sign on Thursday.", "He wants the woman to come with him.", "He has decided against the apartment."], "Thursday is the day of the trumpets. He means that he may think differently when he hears them."),
    ]),
    conversation('Conversation during office hours', 'Listen to a conversation between a student and a professor.', [
      ['caf', "Professor Hale, do you have a minute? It's about my grade for the case study."],
      ['usm', "Sure. I thought it was well researched."],
      ['caf', "Thank you. It's just that I lost ten points, and I don't see a comment."],
      ['usm', "Ah. How many pages did you hand in?"],
      ['caf', "Nine."],
      ['usm', "And the limit was?"],
      ['caf', "Six. But everything in there seemed important."],
      ['usm', "I'm sure it did. In a company, though, nobody would read page seven. Deciding what to leave out is part of the exercise."],
      ['caf', "Could I shorten it and hand it in again?"],
      ['usm', "Not this one. But you have another case study in March."],
    ], [
      q("Why did the student lose points?", ["Her paper was too long.", "Her research was weak.", "She handed in her work late.", "She chose an unimportant topic."], "She handed in nine pages, and the limit was six."),
      q("Why does the professor mention another case study?", ["To suggest that she can do better next time", "To explain why he has no time now", "To tell her that the page limit will soon change", "To compare her work with that of others"], "She cannot hand this one in again, but she can use the advice in March."),
    ]),
    talk('Talk about placebos', 'Listen to a talk in a health science class.', [
      ['usf', "When researchers test a new drug, they usually give some patients a pill with nothing in it. That's a placebo. Strangely, many of those patients feel better too. This is known as the placebo effect, and it tells us something important about expectations."],
      ['usf', "It's strongest for things that we feel, such as pain or tiredness. In studies of pain, the brain has been shown to release its own natural painkillers when people expect relief. But don't misunderstand me. A placebo doesn't shrink a tumor or cure an infection."],
      ['usf', "Small details matter. In some studies, two pills worked better than one, and injections worked better than pills. The more it feels like serious medicine, the more we expect."],
      ['usf', "You'd think that the whole thing depends on not telling the patient. That's what researchers believed as well. Then, in a study from twenty ten, people with stomach problems were told openly that their pills contained no medicine. Even so, they reported more improvement than people who got no pills. It was a small study, but others have followed. Why would a pill work when you know that it's empty? Let's look at some possible explanations."],
    ], [
      q("What is the main topic of the talk?", ["How expecting to feel better can have an effect", "How new drugs are developed", "Why patients should not trust pills that look new", "Why some painkillers stop working"], "All parts of the talk are about the placebo effect and expectations."),
      q("According to the speaker, what do placebos affect most?", ["Things that people feel, such as pain", "The size of tumors and other growths", "The speed at which infections heal", "The way that other medicines work"], "The effect is strongest for things that we feel, such as pain or tiredness. A placebo doesn't shrink a tumor or cure an infection."),
      q("Why does the speaker mention the study from twenty ten?", ["To question the idea that patients must not know", "To show that the effect has become weaker", "To give an example of a dangerous experiment", "To explain why injections work better"], "The patients knew that the pills were empty, and still reported improvement. This goes against what researchers believed."),
      q("What will the speaker probably discuss next?", ["Why placebos may work even when people know about them", "How researchers choose the patients who take part in a study", "How to treat stomach problems", "Which drugs contain natural painkillers"], "The speaker asks why a pill would work when you know that it's empty, and wants to look at explanations."),
    ]),
    talk('Talk about city heat', 'Listen to a talk in a geography class.', [
      ['aum', "If you cycle from a village into a big city on a summer evening, you can feel the air getting warmer. Cities are often several degrees hotter than the countryside around them. Geographers call this an urban heat island."],
      ['aum', "What causes it? Partly the materials. Dark roofs and roads take in sunlight all day, and store it. Partly the lack of plants. When water evaporates from leaves, it cools the air, so a street without trees loses a natural air conditioner. And then there are the machines. Real air conditioners cool the rooms, but they push the heat out into the street."],
      ['aum', "Now, when do you think the difference is greatest? Most students say at noon. In fact, it's usually at night. The countryside cools down quickly after sunset, while the walls and roads of the city are still giving back the heat of the day. That matters for health. During a heat wave, people need cool nights to recover."],
      ['aum', "Some cities have started to paint their roofs white, and others are planting trees along the hottest streets. I'll show you some results in a minute, and not all of them are what the planners had hoped for."],
    ], [
      q("What is the talk mainly about?", ["Why cities are warmer than the areas around them", "Why so many people move from villages to large cities", "How to cycle safely in hot weather", "How air conditioners were developed"], "The speaker defines the urban heat island and explains its causes."),
      q("What does the speaker say about air conditioners?", ["They make the streets warmer.", "They are less useful at night.", "They work better near trees.", "They use too much water."], "They cool the rooms, but push the heat out into the street."),
      q("Why does the speaker mention what most students say?", ["To introduce a fact that may be surprising", "To complain about the answers that students give", "To show that opinions have changed", "To explain how the data was collected"], "Most students say noon. The real answer, at night, is the opposite of what people expect."),
      q("What will the speaker most likely discuss next?", ["How well some solutions have worked", "How heat waves are predicted", "How to choose a color for a house", "How villages can grow into cities"], "The speaker will show results of white roofs and new trees, and says that some are disappointing."),
    ]),
  ],
  lower: [
    respond('usf', "Where's the nearest post office?", ["Just around the corner.", "It opens at nine.", "I sent it yesterday morning.", "Two stamps, please."], "Where asks for a place."),
    respond('usm', "How old is this building?", ["About a hundred years.", "It has six floors in all.", "My son is ten.", "It's very tall."], "How old asks for an age. My son's age is not about the building."),
    respond('ukf', "I'm really thirsty.", ["Here, have some water.", "It's Thursday today.", "I'm not hungry.", "He's thirty years old."], "The speaker needs a drink. Thursday and thirty only sound similar."),
    respond('caf', "Can I open the window?", ["Yes, it's warm in here.", "The shop is open.", "It's a small room.", "I closed my book."], "This is a request for permission. The reply gives it with a reason."),
    respond('ukm', "Do you play any sports?", ["I swim twice a week.", "It's a new sports center.", "I saw a play last night.", "The game was canceled."], "The reply gives an example instead of saying yes."),
    respond('aum', "Who took my pen?", ["Sorry, I thought it was mine.", "It's a red pen with a blue cap.", "On the desk.", "Take two of these."], "Who asks for a person. The reply admits that it was the speaker."),
    respond('usm', "Our bus is late again.", ["Let's walk instead.", "It's a yellow bus.", "I ate lunch late.", "The bus stop is new."], "The speaker is unhappy about waiting. The reply suggests a solution."),
    respond('usm', "Would you like some fruit?", ["No thanks, I've just eaten.", "Yes, I really like the color.", "They grow on trees.", "It was very cheap."], "This is an offer. The reply refuses politely and gives a reason."),
    conversation('Conversation about a lost bag', 'Listen to a conversation at a cafe.', [
      ['caf', "Excuse me, did you find a small green bag? I was here an hour ago."],
      ['ukm', "Where were you sitting?"],
      ['caf', "By the window. It has my glasses in it."],
      ['ukm', "Let me ask in the kitchen. My colleague cleaned the tables."],
      ['caf', "Thank you. I can't read anything without them."],
    ], [
      q("What is the woman's problem?", ["She has lost her bag.", "She has broken her glasses.", "She has to wait for a table.", "She cannot read the menu."], "She is looking for a small green bag. Her glasses are in it."),
      q("What will the man do next?", ["Talk to a colleague", "Clean the tables", "Look under the window", "Bring her a menu"], "He says let me ask in the kitchen, because his colleague cleaned the tables."),
    ]),
    conversation('Conversation about the weekend', 'Listen to a conversation between two students.', [
      ['usf', "Are you going home this weekend?"],
      ['aum', "No, my parents are coming here. They've never seen the campus."],
      ['usf', "How nice! Take them to the lake. It's beautiful right now."],
      ['aum', "Good idea. Do you know a place where we could have lunch?"],
      ['usf', "The little fish restaurant next to the boats. But call them first. It's always full on Saturdays."],
    ], [
      q("What will happen this weekend?", ["The man's parents will visit him.", "The man will travel home.", "The students will go to the lake together.", "The woman will show her family the campus."], "His parents are coming, because they have never seen the campus."),
      q("What does the woman suggest that the man do?", ["Call the restaurant before going", "Rent a boat on the lake", "Have lunch on campus", "Avoid the lake on Saturday morning"], "The restaurant is always full on Saturdays, so he should call first."),
    ]),
    announcement('Announcement about a lost and found table', 'Listen to an announcement in a student center.', [
      ['usf', "Hello, everyone. Our lost and found box is full. We have eleven umbrellas, a lot of gloves, and one very nice guitar. Everything is on a table next to the front desk this week. If something is yours, please take it before Friday. After that, we'll give everything to charity."],
    ], [
      q("What is the main purpose of the announcement?", ["To ask students to pick up their things", "To sell some old umbrellas", "To introduce the new staff at the front desk", "To invite students to a concert"], "The lost things are on a table, and their owners should take them."),
      q("What will happen after Friday?", ["The things will be given away.", "The front desk will be closed.", "The box will be moved to a table.", "Students will have to pay."], "After Friday, everything goes to charity."),
    ]),
    announcement('Announcement in a cooking class', 'Listen to an announcement in a classroom.', [
      ['ukm', "Before you go, one thing about next week. We're going to make bread, and bread takes time. So class will start one hour earlier than usual, at four o'clock. You don't need to bring any food, but please bring a clean towel and a box, so you can take your bread home."],
    ], [
      q("Why will the class start earlier next week?", ["Making bread takes a long time.", "The room is needed in the evening.", "The teacher has another class.", "The students asked for more lessons."], "Bread takes time, so class starts one hour earlier."),
      q("What should students bring?", ["Something to carry their bread in", "Enough food for the whole class", "A recipe from home", "Money for the towels"], "They should bring a towel and a box for the bread. They do not need to bring food."),
    ]),
  ],
};

const test2 = {
  router: [
    respond('usf', "When do you move into your new place?", ["As soon as the paint dries.", "It's a lovely place.", "On Market Street.", "I'm moving the table over there."], "When asks for a time. The reply gives a condition instead of a date."),
    respond('usm', "Is anyone using this chair?", ["No, go ahead.", "It's made of wood.", "I usually stand.", "Yes, it's useful."], "The speaker would like to take the chair. Go ahead gives permission."),
    respond('aum', "I think I've caught a cold.", ["You should get some rest.", "I caught the last bus.", "It's cold outside.", "Close the fridge, please."], "The speaker feels ill. The reply gives advice."),
    respond('usf', "How was the food at the new cafeteria?", ["Better than I'd expected.", "Next to the bookstore.", "Between twelve and two.", "With a student card."], "How was asks for an opinion. The other replies answer where, when and how to pay."),
    respond('caf', "Can you explain this formula to me?", ["Which part is confusing you?", "It's a plain shirt with no pattern.", "I took part in it.", "Yes, it's too formal."], "This is a request. The reply agrees by asking what the problem is."),
    respond('ukm', "Didn't Laura use to live in Canada?", ["Yes, before she came here.", "She's used it before.", "I live with two friends.", "No, it's in Europe."], "Used to live is about the past. The reply confirms it."),
    respond('usf', "What's the fastest way to the airport?", ["That depends on the traffic.", "The flight takes an hour.", "He drives much too fast.", "It's bigger than the old one."], "There is no single answer, so the reply says what it depends on."),
    respond('usm', "Let's take a break after this chapter.", ["I was about to say the same.", "The plate is already broken.", "It has twelve chapters.", "I took it to the kitchen."], "This is a suggestion. The person had the same idea, so the reply agrees."),
    respond('ukf', "My laptop isn't connecting to the internet.", ["Mine isn't working either.", "It's a very light laptop.", "I'll connect you to him.", "We met online."], "The reply shows that the problem is probably the network, and not one computer."),
    respond('caf', "Whose turn is it to do the dishes?", ["I did them yesterday.", "Turn off the tap.", "They're clean and dry.", "The blue ones are mine."], "Whose turn asks for a person. I did them yesterday means that it's the other person's turn."),
    respond('aum', "Do you know if Professor Diaz has office hours today?", ["There's a schedule on her door.", "I think it takes about two hours.", "Her office is quite small.", "Yes, I know her well."], "The person does not know, but says where to find the information."),
    conversation('Conversation about a language exchange', 'Listen to a conversation between two students.', [
      ['ukm', "How's your Japanese coming along?"],
      ['usf', "I can read a menu now. But when people talk to me, I freeze."],
      ['ukm', "You need someone to practice with. There's a language exchange in the student center on Mondays."],
      ['usf', "I have band practice on Mondays."],
      ['ukm', "Then put a note on their website. My friend found a partner in two days that way."],
      ['usf', "I'll do that tonight."],
    ], [
      q("What does the woman find difficult?", ["Speaking with people", "Reading a menu", "Learning new characters", "Finding time to study"], "When people talk to her, she freezes. She can already read a menu."),
      q("What will the woman probably do tonight?", ["Look for a partner online", "Go to the student center", "Practice with her band", "Meet the man's friend"], "She will put a note on the website of the language exchange."),
    ]),
    conversation('Conversation at a bicycle shop', 'Listen to a conversation at a bicycle shop.', [
      ['caf', "Hi, I'm here for my bike. The name's Reed."],
      ['ukm', "Ah, yes. I haven't started on it yet, I'm afraid. I tried to call you."],
      ['caf', "I changed my number last month. Is something wrong?"],
      ['ukm', "The brakes are easy. But the back wheel is bent, and a new one costs more than the bike is worth."],
      ['caf', "Really? It was my grandfather's. I don't mind paying."],
      ['ukm', "In that case, I'll order the wheel today. Come back on Friday."],
    ], [
      q("Why didn't the man begin the repair?", ["He wanted to talk to the woman first.", "He had no time this week.", "He could not find the right brakes.", "He did not know whose bicycle it was."], "The repair costs more than the bike is worth, so he tried to call her first."),
      q("What does the woman imply about the bicycle?", ["It has personal value for her.", "It is not very old.", "She wants to sell it.", "She rides it to work every day."], "It was her grandfather's, and she doesn't mind paying more than it is worth."),
    ]),
    conversation('Conversation about a photograph', 'Listen to a conversation between two friends.', [
      ['usf', "Is that you in the newspaper?"],
      ['aum', "Page four. Don't laugh."],
      ['usf', "You look terrified. What were you doing?"],
      ['aum', "Holding an eagle. I volunteer at the bird hospital, and they needed someone tall."],
      ['usf', "I didn't know you liked birds."],
      ['aum', "I didn't either. I only went there because my roommate was sick and asked me to take his place. That was in March."],
      ['usf', "And you're still there!"],
    ], [
      q("Why does the man say “Don't laugh”?", ["He knows that he looks funny in the picture.", "He is worried about the eagle.", "He thinks the news is serious.", "He did not want anybody to know that he was ill."], "He expects the woman to laugh at the photograph, in which he looks terrified."),
      q("Why did the man first go to the bird hospital?", ["To replace his roommate", "To write a newspaper article", "To bring in an injured bird", "To apply for a job"], "His roommate was sick and asked him to take his place."),
    ]),
    announcement('Announcement about a study room', 'Listen to an announcement in a university library.', [
      ['usm', "Good evening. From next Monday, you'll be able to book the group study rooms online. You can reserve a room for up to two hours, and up to one week in advance. Please don't forget to cancel if your plans change. If nobody arrives within fifteen minutes, the room will be given to another group. Until Monday, please sign up at the front desk, as before."],
    ], [
      q("What is the main purpose of the announcement?", ["To explain a new way of booking rooms", "To say that some rooms will be closed", "To ask students to be quiet in study rooms", "To announce longer opening hours"], "From Monday, students can book the group study rooms online."),
      q("What will happen if a group is fifteen minutes late?", ["It will lose the room.", "It will have to pay.", "It can stay for two more hours.", "It must sign up at the front desk."], "If nobody arrives within fifteen minutes, the room goes to another group."),
    ]),
    announcement('Announcement in a music class', 'Listen to an announcement in a classroom.', [
      ['ukf', "Now, about the spring concert. We have fourteen violins, six flutes, and only one person who can play the drums. And he'll be in Spain that week. So if you've ever played the drums, even in a garage with your friends, please speak to me after class. We have three weeks, and the part isn't difficult. I promise."],
    ], [
      q("What does the professor need?", ["Someone to play the drums", "More violins for the concert", "A new date for the concert", "Help with carrying instruments"], "The only drummer will be in Spain, so the professor is looking for another one."),
      q("Why does the professor mention a garage?", ["To show that no serious training is needed", "To say where the spring concert will take place", "To explain where the drums are stored", "To describe how she learned to play"], "Many people play with friends in a garage. She means that this much experience is enough."),
    ]),
    announcement('Announcement about winter weather', 'Listen to an announcement on a campus radio station.', [
      ['caf', "This is a message for all students. Heavy snow is expected tonight, and the university will open two hours late tomorrow. That means that eight o'clock and nine o'clock classes are canceled. All classes from ten o'clock will take place as usual. The campus buses will run, but only on the main roads, so please allow extra time and wear good boots."],
    ], [
      q("What is the announcement mainly about?", ["A change to tomorrow's schedule", "A new bus route", "A winter sports event", "The closing of the main roads"], "Because of the snow, the university opens two hours late and early classes are canceled."),
      q("What are students advised to do?", ["Allow more time for the trip", "Stay at home all day", "Drive only on the main roads", "Call their professors"], "The speaker says please allow extra time, because of the snow and because the buses only use the main roads."),
    ]),
    talk('Talk about the honeybee dance', 'Listen to a talk in a biology class.', [
      ['ukf', "When a honeybee finds a good field of flowers, she doesn't keep it to herself. She flies home and dances. It's called the waggle dance, and it's really a set of directions."],
      ['ukf', "It works like this. Inside the dark hive, on a vertical wall, the bee runs in a straight line, shaking her body from side to side. Then she circles back and does it again. The direction of the line tells the others where to fly. If she runs straight up, it means fly toward the sun. If she runs a little to the right of that, fly a little to the right of the sun."],
      ['ukf', "And the distance? That's in the time. The longer she shakes, the farther away the food is. About one second stands for roughly a kilometer."],
      ['ukf', "The scientist who worked this out was Karl von Frisch. He marked bees with tiny spots of paint, so that he could follow each one. Some people didn't believe him at first. An insect with a language? But later, researchers built a small robot bee that danced. And real bees flew where the robot told them to."],
    ], [
      q("What is the main topic of the talk?", ["How bees tell each other where food is", "How bees build a hive", "How bees choose the flowers with the best food", "How robots can replace insects"], "The waggle dance is a set of directions, and the talk explains how it works."),
      q("What does a longer dance show?", ["The food is farther away.", "There are more flowers.", "The sun is lower in the sky.", "The bee is tired."], "The longer she shakes, the farther away the food is."),
      q("Why did von Frisch put paint on the bees?", ["To recognize single bees", "To attract them to flowers", "To see them in the dark hive", "To test whether they see colors"], "He wanted to follow each one."),
      q("Why does the speaker mention a robot?", ["To give evidence that the dance has a meaning", "To show how modern technology often copies nature", "To explain why bees are in danger", "To describe how von Frisch did his work"], "Real bees flew where the robot told them to, so they understood the dance. This answered people's doubts."),
    ]),
    talk('Talk about railway time', 'Listen to a talk in a history class.', [
      ['usm', "Two hundred years ago, every town had its own time. When the sun was highest, it was noon. So noon in one town could be ten minutes earlier than noon in the next. Nobody cared, because nobody could travel fast enough to notice."],
      ['usm', "Then came the railroads, and suddenly it was a real problem. How do you write a schedule when every station has a different clock? It wasn't just confusing. Two trains on a single track needed to agree on the time, or they could crash."],
      ['usm', "In Britain, railway companies began to use London time in the eighteen forties. Some towns didn't like it. For a while, the clock on the Exchange in Bristol had two minute hands. One showed local time, and the other showed London time, about ten minutes ahead."],
      ['usm', "In the United States, the distances were far greater, so one time for the whole country wasn't practical. In November eighteen eighty-three, the railroads divided the country into zones instead. The government didn't make those zones law until nineteen eighteen. But what about the rest of the world? For that, we have to go to a meeting in Washington."],
    ], [
      q("What is the talk mainly about?", ["How railroads led to shared time", "Why trains were often late", "How the first clocks were built", "Why towns competed for train stations"], "Before the railroads, each town had its own time. The talk explains how that changed."),
      q("Why does the speaker mention a clock with two minute hands?", ["To show that some towns kept their local time", "To explain how early clocks were repaired", "To prove that the time in London was often wrong", "To describe a clock made for trains"], "Some towns didn't like London time. The clock in Bristol showed both."),
      q("What does the speaker say about the United States?", ["Railroads created time zones before the government did.", "The whole country began to use the time in Washington.", "Its railroads were built before those in Britain.", "Local time was used until recently."], "The railroads made the zones in 1883, and they became law in 1918."),
      q("What will the speaker most likely discuss next?", ["How countries agreed on time around the world", "How the railroad companies paid for all the new lines", "How Washington became the capital", "How trains became faster"], "The speaker asks about the rest of the world, and says that a meeting in Washington is the answer."),
    ]),
  ],
  upper: [
    respond('usf', "I don't suppose you're going past the pharmacy.", ["I am, actually. What do you need?", "It's past midnight.", "She passed her exam.", "I suppose they're twins."], "I don't suppose introduces a very polite request. The reply understands it and offers to help."),
    respond('ukm', "That lecture went right over my head.", ["I had to read the chapter twice myself.", "The ceiling is rather low.", "It ended right on time.", "Turn right when you get to the lecture hall."], "Go over your head means that you didn't understand. The reply shows sympathy: it was difficult for me too."),
    respond('caf', "Shouldn't we have heard from the landlord by now?", ["I'll give him another call.", "The land is very dry.", "I heard it on the radio.", "He's standing by the door."], "The speaker is worried because no answer has come. The reply takes action."),
    respond('usm', "I could've sworn I put my passport in this drawer.", ["Have you checked your coat?", "You shouldn't use such words.", "Passport photos cost ten dollars.", "I'll draw you a picture."], "I could've sworn means I was sure. The speaker can't find the passport, and the reply suggests another place."),
    conversation('Conversation about a gym', 'Listen to a conversation between two friends.', [
      ['caf', "You're not coming to the gym tonight either?"],
      ['usm', "I've given it up. I was paying forty dollars a month to feel guilty."],
      ['caf', "So no more exercise?"],
      ['usm', "Actually, more than before. I sold my car, so now I cycle everywhere."],
      ['caf', "Even in this rain?"],
      ['usm', "Let's just say I've learned to keep a spare pair of socks at the office."],
      ['caf', "Hm. My membership runs out at the end of the month."],
      ['usm', "Do you want to come and look at some bikes on Saturday?"],
    ], [
      q("What does the man imply about his gym membership?", ["He paid for it but rarely went.", "He could not really afford the gym.", "He was unkind to the people at the gym.", "He exercised too much."], "He paid each month and felt bad because he didn't go."),
      q("What does the woman imply when she mentions her membership?", ["She may stop going to the gym as well.", "She wants the man to pay for it.", "She has to go more often this month.", "She will give it to the man."], "She doesn't say that she will renew it. The man understands, and invites her to look at bikes."),
    ]),
    conversation('Conversation about a research interview', 'Listen to a conversation between two students.', [
      ['ukf', "How did your interviews for sociology go?"],
      ['aum', "I talked to twelve people in the park. They all told me that they read a book every week."],
      ['ukf', "All twelve? That's hard to believe."],
      ['aum', "That's what my professor said. She thinks people were telling me what they wanted to be true."],
      ['ukf', "So what are you going to do?"],
      ['aum', "She said I should ask a different question. Not how often do you read, but what are you reading at the moment."],
      ['ukf', "Clever. That's a lot harder to make up on the spot."],
    ], [
      q("What was the problem with the man's interviews?", ["The answers were probably not honest.", "Too few people wanted to talk.", "The people did not understand him.", "The questions were about private matters."], "It is hard to believe that all twelve read a book every week. The professor thinks that they said what they wanted to be true."),
      q("Why does the woman think that the new question is better?", ["It is difficult to invent an answer quickly.", "It takes less time to answer.", "It is easier to understand.", "It is more interesting for the professor."], "Make up on the spot means invent immediately. Naming a book is harder than giving a number."),
    ]),
    talk('Talk about choices', 'Listen to a talk in a business class.', [
      ['caf', "Most stores believe that more choice is better. In two thousand, two psychologists, Sheena Iyengar and Mark Lepper, published a study that seemed to say the opposite."],
      ['caf', "They set up a table with jam in a supermarket in California. Part of the time, there were twenty-four kinds, and the rest of the time, only six. The big display attracted more people. Sixty percent stopped, compared with forty percent at the small one. But then look at the sales. Of those who stopped at the small table, thirty percent bought a jar. At the big one, just three percent."],
      ['caf', "The idea became famous as choice overload. With too many options, the theory goes, we get tired, or we're afraid of choosing the wrong one. So we choose nothing."],
      ['caf', "It's a wonderful story, and you'll find it in hundreds of business books. But when other researchers looked at fifty similar experiments together, the average effect was close to zero. Sometimes more choice hurt sales, and sometimes it helped. So the useful question isn't whether choice is bad. It's when. And that's what I'd like us to work out now, starting with your own experience."],
    ], [
      q("What is the talk mainly about?", ["Whether having many options stops people from buying", "How to arrange products in a supermarket so that they sell", "Why people prefer cheap products", "How psychologists choose their topics"], "The jam study suggests that many options reduce sales, and later research makes the picture less clear."),
      q("What did the jam study find about the big display?", ["Many people looked, but few bought.", "It attracted fewer people than the small one.", "It sold more expensive jam.", "People tasted every kind."], "Sixty percent stopped at the big display, but only three percent of them bought a jar."),
      q("Why does the speaker mention fifty similar experiments?", ["To show that the famous result is not always true", "To prove that the authors of the jam study were dishonest", "To explain why business books sell well", "To show how popular jam is"], "Together, their average effect was close to zero, so the famous story is too simple."),
      q("What will the class probably do next?", ["Discuss when too much choice is a problem", "Repeat the experiment with jam", "Read a chapter from a famous business book", "Calculate the sales of a store"], "The useful question is when choice is bad, and the speaker wants the class to work that out."),
    ]),
    talk('Talk about deep sea vents', 'Listen to a talk in an ocean science class.', [
      ['aum', "Until nineteen seventy-seven, every biology book said the same thing. All life depends on sunlight. Plants use it to grow, animals eat the plants, and other animals eat them. Then a team went down to the sea floor near the Galapagos Islands, two and a half kilometers below the surface, and found something that nobody had expected."],
      ['aum', "They were geologists, by the way, looking for hot springs. There wasn't a single biologist on board. They found the springs. But around them, in total darkness, was a crowded community of clams, crabs and giant worms, some of them taller than a person."],
      ['aum', "What were they living on? Not light. The hot water carries a chemical that smells of rotten eggs, hydrogen sulfide. For most animals, it's poison. But certain bacteria can use it as a source of energy, just as plants use the sun."],
      ['aum', "The giant worms take this a step further. An adult has no mouth and no stomach. Instead, billions of these bacteria live inside its body, and feed it from within."],
      ['aum', "This discovery changed how we think about life elsewhere. If it doesn't need sunlight here, perhaps it doesn't need it on other worlds. Let's turn to one of those now, an icy moon of Jupiter."],
    ], [
      q("What is the main topic of the talk?", ["A community of living things that does not need sunlight", "The history of the people who explored the Galapagos Islands", "The way that hot springs are formed", "The dangers of exploring the deep sea"], "The discovery in 1977 showed that life around hot springs gets its energy from chemicals."),
      q("Why does the speaker say that there was no biologist on board?", ["To show how unexpected the discovery was", "To criticize the way the team was chosen", "To explain why some animals died", "To suggest that the report was not correct"], "The team was looking for hot springs, not for living things."),
      q("What is unusual about the giant worms?", ["They cannot eat.", "They live alone.", "They can produce light.", "They avoid the hot water."], "They have no mouth and no stomach. Bacteria inside their bodies feed them."),
      q("What will the speaker discuss next?", ["The possibility of life beyond Earth", "The use of deep sea bacteria in medicine", "The food of deep sea crabs", "The first trip to the moon"], "The speaker turns to an icy moon of Jupiter, where life might exist without sunlight."),
    ]),
  ],
  lower: [
    respond('caf', "What color is your car?", ["Dark blue.", "It's very fast.", "In the garage.", "I drive to work."], "What color asks for a color."),
    respond('usf', "I can't find my glasses.", ["They're on your head.", "I'd like some milk.", "The class is already full.", "I can see him."], "The speaker is looking for something. The reply says where it is."),
    respond('ukm', "Are you ready to go?", ["Just give me one minute.", "I went there only last week.", "It's a red car.", "She goes by bus."], "One minute means almost, but not quite."),
    respond('ukf', "Could you speak more slowly, please?", ["Oh, of course. Sorry.", "I speak Spanish.", "It's a slow train.", "He called me yesterday."], "This is a request, and the reply agrees and apologizes."),
    respond('usm', "How do you spell your last name?", ["With two Ls.", "It's a nice name.", "This is the last one.", "My sister is Emma."], "How do you spell asks for the letters. With two Ls gives the difficult part."),
    respond('caf', "It's my first day at work.", ["Good luck!", "It works well.", "On the first floor.", "Two days ago."], "The speaker shares some news. Good luck is the natural answer."),
    respond('aum', "Where did you buy those shoes?", ["They were a present.", "They're size nine.", "I bought them in May.", "They hurt a little."], "The speaker asks for a shop. The reply explains that someone else bought them."),
    respond('usf', "Is it raining outside?", ["Yes, take an umbrella.", "I'm inside the house.", "It's a train station.", "No, I'm not cold."], "The reply answers yes and gives advice."),
    conversation('Conversation about dinner', 'Listen to a conversation between two roommates.', [
      ['ukm', "What's for dinner?"],
      ['caf', "Nothing yet. I forgot to go shopping."],
      ['ukm', "We still have rice and some eggs."],
      ['caf', "And there are two tomatoes. We could make fried rice."],
      ['ukm', "Great. I'll cut the tomatoes if you cook."],
    ], [
      q("What did the woman forget to do?", ["Buy food", "Cook the rice", "Wash the tomatoes", "Call her roommate"], "She forgot to go shopping."),
      q("What does the man offer to do?", ["Cut the vegetables", "Go to the store", "Cook the eggs", "Clean the kitchen"], "He says that he will cut the tomatoes if she cooks."),
    ]),
    conversation('Conversation about a doctor', 'Listen to a conversation between a patient and a receptionist.', [
      ['usf', "Good morning. I have an appointment with Doctor Lee at ten."],
      ['ukf', "Good morning. I'm afraid he's running a little late today. You may have to wait half an hour."],
      ['usf', "Oh. I have a class at eleven."],
      ['ukf', "Doctor Shah is free right now, if you don't mind seeing her."],
      ['usf', "That's fine. Thank you."],
    ], [
      q("What does the receptionist say about Doctor Lee?", ["He is behind schedule.", "He is ill today.", "He is teaching a class.", "He has gone home."], "Running a little late means that his appointments are behind schedule."),
      q("What will the patient probably do next?", ["See a different doctor", "Wait for thirty minutes", "Come back after class", "Make an appointment for tomorrow"], "She says that's fine when she hears that Doctor Shah is free."),
    ]),
    announcement('Announcement about a movie night', 'Listen to an announcement at a student club.', [
      ['aum', "Hi, everyone. Our movie night is this Friday at seven, in room twelve. We'll watch a comedy from France, with English words on the screen. It's free for members, and friends pay two dollars. The chairs in that room are quite hard, so bring something soft to sit on. See you there!"],
    ], [
      q("What is the announcement mainly about?", ["A film screening", "A trip to France", "A French class", "A new room for the club"], "The club will watch a French comedy on Friday."),
      q("What should people bring?", ["A cushion", "A chair", "Two friends", "A dictionary"], "The chairs are hard, so people should bring something soft to sit on."),
    ]),
    announcement('Announcement about an elevator', 'Listen to an announcement in an office building.', [
      ['caf', "Good morning. The elevator on the north side of the building is not working today. A technician is on the way, and it should be running again this afternoon. Until then, please use the stairs or the elevator on the south side, next to the cafeteria. We're sorry for the trouble."],
    ], [
      q("What is the main purpose of the announcement?", ["To tell people about a broken elevator", "To introduce a new technician", "To say that the cafeteria will be closed", "To ask people to leave the building"], "The north elevator is not working today."),
      q("What should people do until the afternoon?", ["Use the other elevator or the stairs", "Wait next to the elevator for the technician", "Stay on the south side", "Call the office"], "They can take the stairs or the elevator on the south side."),
    ]),
  ],
};

export const LISTENING_TESTS = [test(1, test1), test(2, test2)];
