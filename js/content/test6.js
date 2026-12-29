// Not part of any mock. See test5.js for how the mix of questions was chosen.
import { daily, insert, mc, passage, words } from './build.js';

const bridges = words('t6.w1', 'Bridges',
  `People have built bridges for thousands of years to cross rivers and valleys. The first bridges were probably fallen trees or flat stones. Later, Roman builders used stone arches, and some of their bridges are still in use today. In the nineteenth century, iron and steel made much longer bridges possible. Modern engineers also have to think about wind, because strong wind can make a long bridge move. They test small models before the real work begins.`,
  [
    'The ordinal number for one: the earliest of all.',
    'The past form of “be” for a plural subject.',
    'The trees were lying on the ground. It is the past participle of “fall”.',
    'It joins two possibilities.',
    'Pieces of rock. There is a silent e before the plural -s.',
    'The adjective for people from ancient Rome.',
    'A regular past-tense verb. Add only -d.',
    'Curved shapes that carry weight. After ch, the plural ends in -es.',
    'Not all, but a number of them. It ends in a silent e.',
    'A possessive word: the bridges of the Romans. Remember that e comes before i.',
  ]);

const walking = words('t6.w2', 'Learning to walk',
  `Most children take their first steps at around the age of one. Before this, they usually learn to sit, crawl and stand while holding on to furniture. Walking demands strong muscles and good balance, and it takes a great deal of practice. One study found that small children fall about seventeen times an hour while they are playing. These falls rarely hurt them, because they are light and close to the ground. Each attempt teaches them something new.`,
  [
    'It points back to the first steps in the sentence before.',
    'An adverb that means in most cases. Double l.',
    '“Learn” is followed by this word and a base verb.',
    'Move on hands and knees. It ends in -wl.',
    'Be on your feet. The base verb follows “sit” and “crawl”.',
    'Keeping something in the hand: hold + ing.',
    'It belongs to “on”: they hold on ... furniture.',
    'The activity as the subject of the sentence: walk + ing.',
    'The opposite of weak. It ends in -ng.',
    'It joins the two things that walking demands.',
  ]);

const boredom = words('t6.w3', 'The value of boredom',
  `Boredom is commonly dismissed as an unpleasant state that ought to be avoided. Some psychologists, however, argue that it performs a useful function. By signaling that the present activity lacks meaning, it encourages individuals to seek alternatives. In certain experiments, participants who had completed a tedious task subsequently produced more original ideas than those who had not. The evidence remains mixed, and chronic boredom is associated with serious problems. Nevertheless, brief periods without stimulation may benefit creative thinking.`,
  [
    'Experts who study the mind. The word starts with a silent p and ends in -logists.',
    'Give reasons for an opinion. “Psychologists” is plural, so there is no -s.',
    'A pronoun for boredom.',
    'Helpful: use + ful, with one l at the end.',
    'With an -ing form, this preposition shows how something is done.',
    'It introduces what is being signaled.',
    'Happening now. It ends in -sent.',
    'Does not have. “Activity” is singular, so the verb ends in -s.',
    'A pronoun that refers to boredom again.',
    'Single people. The word is long: in-di-vid-u-als.',
  ]);

const markets = words('t6.w4', 'Markets',
  `In many towns, people can buy fresh food at an outdoor market. Farmers bring fruit, vegetables and eggs early in the morning. They put them on long tables and wait for the first customers. The food is often cheaper than in a store, and you can ask the farmer how it was grown. Some markets also sell bread, flowers and hot meals. Many people go there to meet their friends and enjoy the day.`,
  [
    'Carry something to a place. “Farmers” is plural, so there is no -s.',
    'Plants such as carrots and beans. Do not forget the e in the middle: vege-.',
    'Hens produce them. Double g.',
    'The preposition used with “the morning”.',
    'The first part of the day. It ends in -ning.',
    'Place something somewhere. The past tense looks the same.',
    'A preposition for a surface.',
    'Pieces of furniture with a flat top. It ends in -les.',
    'Stay until something happens. The vowels are ai.',
    'The article in front of “first”.',
  ]);

const library = daily('t6.d1', 'Email about a library book', {
  kind: 'email',
  fields: [
    ['To', 'Daniel Cho'],
    ['From', 'University Library'],
    ['Subject', 'A book you requested'],
  ],
  body: [
    'Dear Mr. Cho,',
    'The book that you requested, “A History of Glass”, has been returned and is waiting for you at the front desk. We will hold it until Friday, November 14. After that, it will go to the next person on the list.',
    'Because other readers are waiting, this book can be borrowed for one week only and cannot be renewed. Please bring your library card.',
    'University Library',
  ],
}, [
  mc('detail', 'What should Mr. Cho do by November 14?', [
    ['Pick up a book', 'The library will hold the book for him until that day.'],
    ['Return a book', 'Another reader has returned the book. Mr. Cho does not have it yet.'],
    ['Renew his library card', 'He only has to bring his card. The word “renewed” is used for the book.'],
    ['Add his name to a list', 'His request has already been made, and now it is his turn.'],
  ]),
  mc('inference', 'What is suggested about other books in the library?', [
    ['They can usually be borrowed for longer than a week.', 'The one-week limit has a special reason: other readers are waiting for this book.'],
    ['They are kept at the front desk.', 'Only the book that he requested is waiting there.'],
    ['They can be borrowed without a card.', 'Nothing suggests that the rule about cards is special.'],
    ['They are less popular because most of them are very old.', 'The age of the books is not mentioned.'],
  ]),
]);

const office = daily('t6.d2', 'Email about moving offices', {
  kind: 'email',
  fields: [
    ['To', 'All staff, second floor'],
    ['From', 'Irene Walsh'],
    ['Subject', 'Moving to the fourth floor'],
  ],
  body: [
    'Dear colleagues,',
    'Our move to the fourth floor will take place on Thursday, September 18. The movers will arrive at 7 a.m., so everything must be ready on Wednesday evening.',
    'You will find boxes and labels in the copy room. Please write your name and new room number on every box. The movers will carry the boxes, desks and chairs. Computers are different: the IT team will move them on Wednesday after 5 p.m., so please save your work and shut yours down before then.',
    'Since there will be noise all day on Thursday, I recommend that you work from home. If you have plants, please take them with you, as they do not travel well.',
    'Thank you for your help,',
    'Irene',
  ],
}, [
  mc('purpose', 'What is the main purpose of the email?', [
    ['To tell staff how to prepare for a move', 'It explains what must be packed, labeled and shut down, and when.'],
    ['To introduce a new moving company', 'The movers are mentioned, but the email is not about their company.'],
    ['To announce that an office will close', 'The office moves to another floor. It does not close.'],
    ['To ask staff to choose their new rooms on the fourth floor', 'They already have new room numbers, which they should write on the boxes.'],
  ]),
  mc('detail', 'What will the IT team do?', [
    ['Move the computers on Wednesday evening', 'The team will move them on Wednesday after 5 p.m.'],
    ['Carry the desks and chairs upstairs', 'This is the job of the movers.'],
    ['Put labels on the boxes in the copy room', 'The staff should write on the boxes themselves.'],
    ['Save everybody’s work before Thursday', 'Staff members should save their own work.'],
  ]),
  mc('inference', 'What does Ms. Walsh imply about plants?', [
    ['They could be damaged during the move.', 'They do not travel well, so she asks people to take them home.'],
    ['They are not allowed on the fourth floor.', 'She gives another reason, and she does not mention such a rule.'],
    ['They should be placed in a separate box.', 'People should take them with them and not pack them.'],
    ['They will be watered by the movers.', 'The movers only carry boxes, desks and chairs.'],
  ]),
]);

const blinking = passage('t6.a1', 'Why We Blink So Often', 'Psychology', [
  'An average adult blinks fifteen to twenty times a minute. Each blink spreads a thin film of tears that keeps the eye clean and moist. Yet researchers estimate that two to four blinks a minute would be enough for this purpose. The remaining ones must have some other explanation.',
  'One clue comes from the timing. In 2009, a team of Japanese researchers filmed the faces of people who were watching a comedy without sound. The viewers tended to blink at the same moments, usually when a scene ended or when the main character left the picture. No such pattern appeared when they watched a video of a landscape, in which there was no story to follow.',
  'The same researchers later examined what happens in the brain. During a blink, activity briefly fell in regions responsible for attention and rose in a network that is active when the mind is at rest. A blink, they proposed, may give the brain a tiny pause before it turns to new information. This would also account for the fact that people blink less while reading a sentence and more when they come to its end.',
], [
  mc('detail', 'According to paragraph 1, what do researchers believe about blinking?', [
    ['People blink more often than their eyes need.', 'Two to four blinks a minute would be enough, but adults blink fifteen to twenty times.'],
    ['People blink less often as they grow older.', 'Only average adults are mentioned. Different ages are not compared.'],
    ['Blinking makes the eyes dry and tired.', 'A blink spreads tears that keep the eye moist.'],
    ['Blinking has no effect on the health of the eye.', 'It keeps the eye clean, so it does have an effect.'],
  ]),
  mc('detail', 'When did the viewers of the comedy usually blink?', [
    ['When there was a break in the action', 'They blinked when a scene ended or when the main character left the picture.'],
    ['When the main character said something funny', 'The film had no sound.'],
    ['When the picture suddenly became brighter', 'The light in the film is not mentioned.'],
    ['When they noticed that they were being filmed', 'The passage does not say that this influenced them.'],
  ]),
  mc('purpose', 'Why does the author mention a video of a landscape?', [
    ['To show that the shared timing depends on following a story', 'The pattern did not appear when there was no story to follow.'],
    ['To suggest that natural scenes are good for the eyes', 'The health of the eyes is not the topic of the experiment.'],
    ['To explain why the researchers removed the sound from the comedy', 'The missing sound is not connected with the landscape.'],
    ['To give an example of a video that makes people blink more', 'The difference was in the timing, not in the number of blinks.'],
  ]),
  mc('vocabulary', 'The phrase “account for” in paragraph 3 is closest in meaning to', [
    ['explain', 'The idea of a tiny pause gives a reason for what happens when people read.'],
    ['count', 'This is related to the literal meaning of “account”, but nothing is being counted here.'],
    ['prevent', 'The idea does not stop people from blinking.'],
    ['pay for', 'Money has nothing to do with the sentence.'],
  ]),
  mc('inference', 'What can be inferred about a person who is reading a long sentence?', [
    ['The person is likely to blink when the sentence is finished.', 'People blink less while reading a sentence and more when they come to its end.'],
    ['The person will not be able to blink at all.', 'People blink less, which does not mean never.'],
    ['The person’s brain is mostly at rest.', 'The brain needs attention to read. The rest comes with the blink.'],
    ['The person’s eyes produce fewer tears than they usually would.', 'The passage does not connect reading with the production of tears.'],
  ]),
]);

const salt = passage('t6.a2', 'The Power of Salt', 'Economic history', [
  'For most of history, salt was far more than a seasoning. Before refrigeration, it was one of the few reliable means of preserving food. Meat and fish packed in salt could be stored for months, which allowed people to survive winters and sailors to make long voyages. Any region that produced salt therefore held a valuable resource.',
  '[A] Governments were quick to see the opportunity. [B] Venice built much of its early wealth on controlling the salt trade in the Adriatic Sea. [C] In France, a tax on salt known as the gabelle was collected for centuries. [D] In some provinces, people were even required to buy a fixed amount each year. Smuggling was common, and resentment of the tax was among the grievances that led to the French Revolution.',
  'The importance of salt declined in the nineteenth and twentieth centuries. New mines and better drilling methods made it cheap, while canning and refrigeration offered other ways to keep food fresh. Today, only a small share of the salt produced in the world is eaten. Much larger amounts are used by the chemical industry and, in cold countries, to melt ice on the roads.',
], [
  mc('detail', 'According to paragraph 1, how did salt help sailors?', [
    ['It kept their food from going bad.', 'Meat and fish packed in salt could be stored for months.'],
    ['It could be exchanged for fresh water.', 'Fresh water is not mentioned.'],
    ['It protected their ships from ice in winter.', 'Melting ice is a modern use of salt, on roads.'],
    ['It made it easier for them to find new regions.', 'It made long voyages possible, but not by helping sailors find their way.'],
  ]),
  insert('It was especially unpopular because the rate differed greatly from one province to another.', {
    A: 'A paragraph cannot begin with “it” when no tax has been mentioned yet.',
    B: 'The sentence before is about governments in general, so “it” would have no tax to refer to.',
    C: 'The sentence before is about Venice, and its control of trade is not a rate.',
    D: '“It” refers to the gabelle in the sentence before, and the next sentence adds another reason, beginning with “in some provinces”.',
  }, 'D'),
  mc('vocabulary', 'The word “grievances” in paragraph 2 is closest in meaning to', [
    ['complaints', 'People felt that the tax was unfair, and this anger helped to cause the revolution.'],
    ['celebrations', 'People who resent a tax have no reason to celebrate it.'],
    ['agreements', 'The word describes what people were angry about, not what they agreed on.'],
    ['expenses', 'The tax was an expense, but the sentence is about the anger that it caused.'],
  ]),
  mc('negative', 'According to paragraph 3, all of the following made salt less important EXCEPT', [
    ['the growth of the chemical industry', 'This industry uses large amounts of salt, so it did not make salt less important.'],
    ['the invention of refrigeration', 'Refrigeration offered another way to keep food fresh.'],
    ['improved methods of drilling for salt', 'Better drilling methods made salt cheap.'],
    ['the preservation of food in cans', 'Canning is named as another way to keep food fresh.'],
  ]),
  mc('detail', 'What does the passage say about the use of salt today?', [
    ['Most of it is not used as food.', 'Only a small share of the salt produced in the world is eaten.'],
    ['Most of it is used to melt ice.', 'This is one large use, but it is not said to be more than half.'],
    ['It is still one of the main sources of tax.', 'The tax is described as a thing of the past.'],
    ['It is no longer used to preserve food.', 'There are other ways now. The passage does not say that salting has stopped.'],
  ]),
]);

const baselines = passage('t6.a3', 'Forgetting What Was There', 'Environmental science', [
  'In 1995, the fisheries scientist Daniel Pauly drew attention to a curious weakness in his field. Each generation of experts, he observed, tended to accept as normal the stocks of fish that existed at the beginning of their own careers. When numbers fell, the loss was measured against that starting point. The next generation then began from a lower one. In this way, an enormous decline could take place without anyone recognizing its full extent. Pauly called the phenomenon the shifting baseline.',
  'Evidence for such declines sometimes turns up in unexpected places. One researcher examined old photographs taken in Key West, Florida, where tourists had posed beside the fish that they had caught on day trips. In pictures from the 1950s, many of the fish were as long as the people were tall. By 2007, the average fish weighed roughly a tenth as much. The smiles, however, had not changed at all.',
  'The concept has since spread well beyond fisheries. People who grow up with few insects, polluted rivers or treeless hills may regard them as the natural condition of a place. Restoring a landscape therefore requires more than money and labor. It also requires a decision about which past is worth returning to, and records that allow us to imagine it.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['Why long-term losses in nature can go unnoticed', 'All three paragraphs deal with people who take a reduced state of nature as normal.'],
    ['How tourists have damaged the coast of Florida', 'Tourists appear only as the people in the old photographs.'],
    ['How fisheries scientists are trained at the beginning of their careers', 'The beginning of a career matters only because it becomes the starting point for comparison.'],
    ['Why old photographs are more reliable than scientific studies', 'The photographs are used as evidence in a study. The two are not compared.'],
  ]),
  mc('vocabulary', 'The word “extent” in paragraph 1 is closest in meaning to', [
    ['size', 'Nobody saw how large the whole decline really was.'],
    ['cause', 'The sentence is about how much was lost, not why.'],
    ['speed', 'The decline was slow, but the word does not refer to speed.'],
    ['benefit', 'A decline in the number of fish is not described as something good.'],
  ]),
  mc('detail', 'According to paragraph 1, what did each new generation of experts do?', [
    ['It used the situation at the start of its own career for comparison.', 'Losses were measured against the stocks that existed when their careers began.'],
    ['It rejected the figures that earlier experts had published.', 'They did not reject them. They simply began from a lower starting point.'],
    ['It counted fewer kinds of fish than the generation before.', 'The passage speaks of the amount of fish, not of how many kinds were counted.'],
    ['It warned the public about the rapid decline in the number of fish.', 'The full decline was not even recognized.'],
  ]),
  mc('purpose', 'Why does the author mention the smiles in the photographs?', [
    ['To suggest that people were satisfied with much smaller fish', 'The fish had become far smaller, but the tourists looked just as happy. They did not notice the change.'],
    ['To show that the photographs were not taken by scientists', 'Nobody doubts who took the pictures, and the smiles are not used as proof.'],
    ['To argue that fishing trips had become more enjoyable', 'The smiles had not changed at all, so there is no increase.'],
    ['To explain why the researcher chose photographs from Key West', 'Her reasons for choosing the place are not given.'],
  ]),
  mc('inference', 'What does the author imply about restoring a landscape?', [
    ['It involves a choice about what the landscape should be like.', 'Someone has to decide which past is worth returning to.'],
    ['It is impossible when there are no old photographs of the area.', 'Records help, but the author does not say that they must be photographs.'],
    ['It should be left to the people who grew up in the area.', 'Such people may regard a damaged state as natural.'],
    ['It costs less than most people think.', 'Money is needed, but the amount is not discussed.'],
  ]),
]);

const busStop = daily('t6.d3', 'Notice at a bus stop', {
  kind: 'notice',
  heading: 'Bus 14: New Stop',
  body: [
    'From Monday, May 5, Bus 14 will not stop here because of work on the road. Please use the stop on Hill Street, in front of the bank. It is a three-minute walk.',
    'The bus times will stay the same. The work will take four weeks.',
  ],
}, [
  mc('detail', 'Where should people get on Bus 14 from May 5?', [
    ['In front of a bank', 'The stop on Hill Street is in front of the bank.'],
    ['At this bus stop', 'The bus will not stop here during the work.'],
    ['At the end of the road', 'The notice names Hill Street, and not the end of the road.'],
    ['Next to the bus office', 'No bus office is mentioned.'],
  ]),
  mc('inference', 'What will probably happen in June?', [
    ['Bus 14 will stop here again.', 'The work begins on May 5 and takes four weeks, so it should be finished in June.'],
    ['Bus 14 will run at different times.', 'The notice says that the times will stay the same.'],
    ['The bank on Hill Street will move.', 'The bank only shows where the other stop is.'],
    ['The work on the road will begin.', 'The work begins in May.'],
  ]),
]);

const picnic = daily('t6.d4', 'Text messages about a picnic', {
  kind: 'chat',
  messages: [
    ['Mei', '9:02 a.m.', 'Good morning! Is everybody ready for the picnic at 12?'],
    ['Lucas', '9:05 a.m.', 'I made potato salad. A lot of it.'],
    ['Priya', '9:07 a.m.', 'I have fruit and plates. Has anyone looked out the window?'],
    ['Mei', '9:08 a.m.', 'Oh no. Those clouds are really dark.'],
    ['Lucas', '9:10 a.m.', 'We could eat at my place. My roommates are away, and I have a big table.'],
    ['Mei', '9:11 a.m.', 'You’re the best. Same time? I’ll bring the drinks.'],
    ['Priya', '9:12 a.m.', 'See you there!'],
  ],
}, [
  mc('inference', 'Why does Priya ask if anyone has looked out the window?', [
    ['She thinks that it may rain.', 'Mei understands at once and answers that the clouds are really dark.'],
    ['She is waiting for a visitor.', 'Nobody is expected at the window.'],
    ['She wants to know if Lucas has arrived.', 'It is morning, and the friends meet at 12.'],
    ['She has lost something outside.', 'She does not mention that anything is missing.'],
  ]),
  mc('detail', 'Where will the friends eat?', [
    ['At Lucas’s home', 'Lucas offers his place, and the others agree.'],
    ['In the park, as planned', 'This was probably the first plan, but the weather is bad.'],
    ['At a restaurant', 'Nobody suggests a restaurant.'],
    ['At Mei’s home', 'Mei will bring drinks to the place where Lucas lives.'],
  ]),
  mc('detail', 'What will Mei bring?', [
    ['Something to drink', 'She writes that she will bring the drinks.'],
    ['Potato salad', 'Lucas made the potato salad.'],
    ['Some fruit and plates', 'Priya has the fruit and the plates.'],
    ['A big table', 'The table is already at the home of Lucas.'],
  ]),
]);

export default {
  id: 'test6',
  title: 'Timed test 6',
  module1: [bridges, library, blinking, walking, office, salt],
  upper: [boredom, baselines],
  lower: [markets, busStop, picnic],
};
