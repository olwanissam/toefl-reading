import { daily, insert, mc, passage, words } from './build.js';

const coral = words('t1.w1', 'Coral reefs',
  `Coral reefs are among the most productive ecosystems on Earth. They cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Most reef-building corals depend on tiny algae that live inside their tissues. The algae use sunlight to make sugars, which feed the coral, and in return they receive shelter. When the water becomes too warm, corals expel these partners and turn white, a process known as bleaching.`,
  [
    'The sentence needs a verb after “They”: reefs “cover” an area.',
    '“Less” is followed by “than” in a comparison. Watch the vowel: “then” is about time.',
    '“Less than one percent”: one word in American spelling, ending in -cent.',
    '“The” points to a specific ocean floor.',
    '“Ocean floor” is a fixed phrase for the sea bed. Double o.',
    'A plural pronoun that refers back to the reefs.',
    'An adverb meaning “about”. The gh is silent: rough + ly.',
    '“A quarter of” means 25 percent. Remember the r before the t: quar-ter.',
    '“A quarter of all” species: the total group.',
    '“Marine species”. The singular and plural are the same, and it is spelled c-i-e-s.',
  ]);

const paper = words('t1.w2', 'Parchment and paper',
  `Before paper became common, European scribes wrote mainly on parchment, which was made from animal skins. A single large book could require the skins of several hundred sheep. Paper, which arrived through trade with the Islamic world, was cheaper and easier to produce. Mills turned old linen rags into smooth sheets that absorbed ink well. By the time printing began in the fifteenth century, paper was already widely available, and without it the new technology would have spread far more slowly.`,
  [
    '“A single” stresses that only one book is meant. It ends in -gle.',
    'The first sentence is about writing, so the object made from skins is a “book”.',
    'After “could” the verb is in its base form: “require”, with a silent final e.',
    'The previous sentence says that parchment was made from animal “skins”.',
    '“Several hundred” is a set phrase for an uncertain number. It ends in -eral.',
    'The animal whose skin was used. “Sheep” has no separate plural form.',
    'A relative pronoun after a comma that refers to paper. Remember the first h: which.',
    'Paper arrived by means of trade: “through”. Do not confuse it with “though”.',
    '“Trade with” someone: the noun takes this preposition.',
    'An adjective describing the world from which paper came: Islam + ic.',
  ]);

const framing = words('t1.w3', 'How choices are framed',
  `Economists once assumed that people make decisions by calmly weighing costs against benefits. Experimental evidence gradually undermined this assumption, demonstrating that judgments frequently depend upon the way choices are presented. Patients, for example, respond more favorably to a treatment described as having a ninety percent survival rate than to one with a ten percent mortality rate, although the two descriptions are equivalent. Such findings encouraged researchers to combine psychology with economic theory, and governments have since applied their conclusions to public policy.`,
  [
    '“Experimental” is an adjective, so a noun follows. It ends in -ence, not -ance.',
    'A past-tense verb meaning “weakened”: under + mined.',
    'The noun from “assumed” in the first sentence. The p appears only in the noun: assumption.',
    '“Demonstrating that” introduces a full clause.',
    'An adverb describing “depend”: frequent + ly. Keep the t.',
    '“Depend upon” is a more formal version of “depend on”.',
    '“The way choices are presented” means how they are presented.',
    'The plural subject “choices” needs “are” before “presented”.',
    'People who receive a treatment. It ends in -ients, from “patient”.',
    '“For example” is a fixed phrase set between commas.',
  ]);

const rivers = words('t1.w4', 'Rivers and land',
  `Rivers change the shape of the land over time. Water carries small pieces of rock and soil from the mountains to the sea. When a river moves quickly, it can cut deep valleys into the ground. When it slows down, it drops the material that it was carrying. Over many years, this material can build up and form new land near the coast. Farmers often choose these areas because the soil is rich and easy to work.`,
  [
    'Water is singular, so “carry” becomes “carries”: y changes to ies.',
    '“Small pieces of”: i before e in “piece”.',
    'A hard material found in mountains.',
    '“Rock and soil”: the earth in which plants grow.',
    '“The mountains” refers to a particular place where rivers start.',
    '“From ... to ...” shows the start and end of a journey.',
    'Rivers end in the “sea”.',
    'The topic of the paragraph, named in the first sentence.',
    'An adverb describing “moves”. Keep the ck: quick + ly.',
    '“It can cut”: a modal verb before a base verb.',
  ]);

const library = daily('t1.d1', 'Library notice', {
  kind: 'notice',
  heading: 'Hartwell Library: Third Floor Closed',
  body: [
    'The third floor will be closed from March 4 to March 15 while new lighting is installed. Books from this floor can still be borrowed. Place a request online before noon and collect your items at the front desk the same afternoon.',
    'Group study rooms on the second floor remain open. Because we expect them to be busy, each booking is limited to one hour during this period.',
  ],
}, [
  mc('detail', 'How can students get a book from the third floor on March 10?', [
    ['By ordering it online and picking it up at the front desk', 'The notice says to place a request online and collect items at the front desk.'],
    ['By asking a librarian to take them to the third floor', 'The floor is closed, and no escorted visits are mentioned.'],
    ['By waiting until the lighting work has been completed', 'The notice says books “can still be borrowed” during the work, so there is no need to wait.'],
    ['By visiting the third floor in person at any time before noon', 'Noon is the deadline for the online request, not a time when the floor opens.'],
  ]),
  mc('inference', 'What can be inferred about the group study rooms?', [
    ['They can normally be booked for longer than one hour.', 'The one-hour limit applies “during this period”, which implies that the usual limit is longer.'],
    ['They are getting new lighting as well.', 'The lighting work is on the third floor. The rooms are on the second.'],
    ['They will be used to store books from the third floor.', 'Nothing is said about moving books into the rooms.'],
    ['They are usually closed in March.', 'The rooms “remain open”; nothing suggests they usually close.'],
  ]),
]);

const internship = daily('t1.d2', 'Email about an internship', {
  kind: 'email',
  fields: [
    ['To', 'Daniel Osei'],
    ['From', 'Priya Raman, Career Center'],
    ['Subject', 'Your internship application'],
  ],
  body: [
    'Dear Daniel,',
    'Thank you for sending your application for the summer program at Lowell Engineering. Your résumé is strong, but the company asks for two letters of recommendation and we have received only the one from Professor Lind.',
    'The company’s deadline is Friday, April 12. Since we need a day to check each file before we forward it, please make sure that the second letter reaches us by Wednesday evening. The person who writes it should email it to me directly rather than giving it to you.',
    'If this will be difficult, let me know today. I may be able to ask for a short extension, though I cannot promise one.',
    'Best wishes,',
    'Priya',
  ],
}, [
  mc('purpose', 'What is the main purpose of the email?', [
    ['To point out that an application is incomplete', 'The key message is that one of two required letters is missing and how to supply it.'],
    ['To offer Daniel a place in a summer program', 'The application has not even been sent to the company yet.'],
    ['To suggest ways of improving a résumé', 'The résumé is described as strong. No changes are requested.'],
    ['To announce that the company has moved its deadline', 'An extension is only a possibility that Priya “cannot promise”.'],
  ]),
  mc('detail', 'Who should send the second letter to Priya?', [
    ['The person who writes it', 'The email says the writer “should email it to me directly”.'],
    ['Daniel', 'The writer should send it “rather than giving it to you”, that is, to Daniel.'],
    ['Professor Lind', 'The letter from Professor Lind has already arrived.'],
    ['A member of staff at Lowell Engineering', 'The company receives the letters; it does not write them.'],
  ]),
  mc('inference', 'Why does Priya ask for the letter by Wednesday evening?', [
    ['Her office must review the file on Thursday.', 'The office needs a day to check a file before forwarding it, and the deadline is Friday, so that day is Thursday.'],
    ['The company closes early on Fridays.', 'Friday is the deadline, but no closing time is mentioned.'],
    ['She will be away at the end of the week.', 'Nothing is said about her being absent.'],
    ['Daniel has already missed the original deadline.', 'The deadline is still ahead, on Friday, April 12.'],
  ]),
]);

const treeRings = passage('t1.a1', 'Reading Tree Rings', 'Earth science', [
  'In regions with distinct seasons, a tree usually adds one layer of wood each year. The pale wood formed in spring and the darker wood formed in late summer together make a visible ring. Because growth depends on conditions, a ring also preserves a modest record of its year: in dry areas, wide rings generally indicate generous rainfall, while narrow ones indicate drought.',
  'A single trunk covers only the lifetime of one tree. Researchers extend the record by a method called cross-dating. Trees in the same area experience the same weather and therefore share the same sequence of wide and narrow rings. If the early rings of a living tree match the late rings of a beam in an old house, the two sequences can be joined. By repeating this step with ever older timber, scientists have built continuous chronologies that reach back more than ten thousand years.',
  'These chronologies serve purposes that early researchers did not foresee. Archaeologists use them to date buildings, sometimes to the exact year in which the timber was cut. Chemists measure radioactive carbon in rings of known age and use the results to correct radiocarbon dates, which would otherwise be inaccurate. A technique that began with the study of climate has thus become a standard against which other methods are checked.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['How tree rings are used to build records of the past', 'All three paragraphs deal with ring records: what they show, how they are extended and what they are used for.'],
    ['Why trees in dry regions grow more slowly than others', 'Dry conditions are only an example of what a ring can show.'],
    ['How archaeologists preserve timber from old houses', 'Old beams are dated, not preserved, and they are only one part of the passage.'],
    ['Why radiocarbon dating has replaced older methods', 'The passage says the reverse: tree rings are used to correct radiocarbon dates.'],
  ]),
  mc('vocabulary', 'The word “modest” in paragraph 1 is closest in meaning to', [
    ['limited', 'A single ring gives a small amount of information about its year: a limited record.'],
    ['humble', 'This is another meaning of “modest”, but it describes people, not records.'],
    ['precise', 'A ring shows only whether a year was generally wet or dry, which is not precise.'],
    ['hidden', 'The ring is described as “visible”.'],
  ]),
  mc('relationship', 'According to paragraph 2, why can the rings of two different trees be joined into one sequence?', [
    ['Trees that grew in the same area during the same years share a pattern of rings.', 'The paragraph says that trees in the same area “share the same sequence” because they had the same weather.'],
    ['Trees of the same species always grow at the same speed.', 'Species is not mentioned; shared weather is the cause.'],
    ['Old houses were normally built from trees that were still young.', 'The age of the trees used for building is not discussed.'],
    ['Most living trees already contain a complete set of rings that are thousands of years old.', 'A single trunk covers only one lifetime, which is why joining is necessary.'],
  ]),
  mc('negative', 'According to the passage, tree-ring chronologies are used for all of the following EXCEPT', [
    ['predicting how much rain will fall in coming years', 'Rings record past rainfall. The passage never mentions prediction.'],
    ['finding out when a building’s timber was cut', 'Paragraph 3 says archaeologists date timber, sometimes to the exact year.'],
    ['making radiocarbon dates more accurate', 'Paragraph 3 says chemists use rings to correct these dates.'],
    ['learning about droughts in the past', 'Paragraph 1 says that narrow rings indicate drought.'],
  ]),
  mc('purpose', 'Why does the author mention “a beam in an old house”?', [
    ['To give an example of wood that can extend a chronology further back', 'The beam illustrates how cross-dating links a living tree to older timber.'],
    ['To show that old houses were stronger than modern ones', 'The strength of houses is not discussed.'],
    ['To explain why some trees produce especially narrow rings', 'Narrow rings are explained by drought in paragraph 1, not by the beam.'],
    ['To argue that old buildings should not be dated by means of their timber', 'Paragraph 3 presents dating buildings by timber as a success.'],
  ]),
]);

const ultramarine = passage('t1.a2', 'The Price of Blue', 'Art history', [
  'Among the pigments available to European painters in the fourteenth and fifteenth centuries, none was more prized than ultramarine. It was made from lapis lazuli, a blue stone mined in what is now Afghanistan, and its name, meaning “beyond the sea”, reflects the long route by which it arrived. [A] Turning the stone into paint was laborious. Simply grinding it produced a dull gray powder, so workers kneaded the powder in a mixture of wax, resin and oil until the pure blue particles separated. [B]',
  'The cost influenced what appeared on the panel. [C] Contracts between artists and patrons sometimes specified the quality of ultramarine to be used, and painters tended to reserve it for the most important figures, especially the robes of the Virgin Mary. [D] A viewer of the time would have recognized the color as a sign of both devotion and wealth.',
  'This situation ended in the 1820s, when a French society offered a prize for an affordable substitute. Chemists soon produced an artificial version that was nearly identical in composition and far cheaper. Painters could now cover an entire sky with a color that their predecessors had measured out by the gram. Yet as the pigment became ordinary, blue lost much of the special meaning that scarcity had given it.',
], [
  mc('detail', 'According to paragraph 1, why was the powder kneaded with wax, resin and oil?', [
    ['To separate the blue particles from the rest of the stone', 'The workers kneaded the mixture “until the pure blue particles separated”.'],
    ['To make the paint last longer on a panel', 'How long the paint lasted is not mentioned.'],
    ['To reduce the amount of stone that had to be imported', 'The process is described as slow work, not as a way of saving stone.'],
    ['To turn the blue stone into a gray powder', 'Gray powder came from simple grinding, before the kneading.'],
  ]),
  mc('vocabulary', 'The word “reserve” in paragraph 2 is closest in meaning to', [
    ['keep', 'Painters kept the costly pigment for the most important figures.'],
    ['book', '“Reserve” can mean “book” for a table or a seat, but not for paint used on a figure.'],
    ['hide', 'The color was displayed on central figures, so it was not hidden.'],
    ['purchase', 'The sentence is about how the pigment was used, not about buying it.'],
  ]),
  insert('For this reason, the decision to use it was rarely left to the artist alone.', {
    A: 'The text here is about the origin of the stone. Nothing yet explains why anyone else would control its use.',
    B: 'This would follow the description of workers separating particles, which gives no reason for sharing a decision.',
    C: '“For this reason” refers to the cost in the sentence before, and the next sentence, on contracts with patrons, shows who else decided.',
    D: 'By this point the contracts have already been described, so the general statement would come too late.',
  }, 'C'),
  mc('inference', 'What can be inferred about paintings made before the 1820s?', [
    ['Large areas of ultramarine would have been very expensive to paint.', 'Only the cheap artificial version let painters cover “an entire sky”; earlier painters measured the pigment by the gram.'],
    ['Most of them contained no blue at all.', 'The passage calls ultramarine the most prized pigment, not the only blue one.'],
    ['Their colors have faded much more than those of works painted in later centuries.', 'Fading is never mentioned.'],
    ['Artists usually paid for the pigment themselves.', 'Contracts with patrons suggest that others were involved in the cost, and the passage never says that artists paid.'],
  ]),
  mc('relationship', 'What is the relationship between paragraph 2 and paragraph 3?', [
    ['Paragraph 3 describes how the conditions explained in paragraph 2 came to an end.', 'Paragraph 2 explains the effects of high cost; paragraph 3 begins “This situation ended”.'],
    ['Paragraph 3 gives further examples of the contracts described in paragraph 2.', 'Paragraph 3 does not mention contracts.'],
    ['Paragraph 3 questions the evidence presented in paragraph 2.', 'No evidence is challenged. The two paragraphs describe different periods.'],
    ['Paragraph 3 explains how the pigment in paragraph 2 was first discovered.', 'It covers a later artificial substitute, not the original discovery.'],
  ]),
]);

const weakTies = passage('t1.a3', 'The Strength of Weak Ties', 'Social science', [
  'It seems reasonable to assume that the people closest to us are the most useful when we need something. In 1973, however, the sociologist Mark Granovetter published an influential paper that complicated this view. Interviewing people who had recently changed jobs, he found that those who had learned of their position through a personal contact had often heard about it from an acquaintance whom they saw only occasionally, not from a close friend.',
  'Granovetter’s explanation concerned the structure of social networks rather than the generosity of individuals. Close friends tend to know one another and to move in the same circles; consequently, much of what they know is redundant. An acquaintance, by contrast, belongs partly to a different circle and can act as a bridge along which unfamiliar information travels. A person with few such bridges may enjoy warm support and yet remain cut off from news originating elsewhere.',
  'The argument has since been refined. Strong ties appear to matter more when the information is complex or sensitive, since sharing it demands time and trust. A large experiment on a professional networking site, published in 2022, suggested that moderately weak ties were the most helpful in finding work, while the very weakest offered less. The original insight nevertheless survives: the value of a relationship depends partly on where it leads.',
], [
  mc('main-idea', 'Which of the following best states the main idea of the passage?', [
    ['Casual contacts can provide information that close friends are unlikely to have.', 'This is Granovetter’s finding, explained in paragraph 2 and largely confirmed in paragraph 3.'],
    ['Close friendships are becoming less common in modern professional life.', 'The passage does not discuss any change in how common friendships are.'],
    ['People who want to do well should replace close friends with a larger number of acquaintances.', 'The passage makes no such recommendation and notes that strong ties have their own value.'],
    ['Online networks have made personal contacts unnecessary for finding work.', 'The 2022 experiment studied contacts on a site and found that they were useful.'],
  ]),
  mc('vocabulary', 'The word “redundant” in paragraph 2 is closest in meaning to', [
    ['repeated', 'Friends who share the same circles know the same things, so what they say adds nothing new.'],
    ['unemployed', 'This is a British meaning of the word when applied to workers, not to information.'],
    ['unreliable', 'The information may be perfectly true; the problem is that it is already known.'],
    ['private', 'Privacy is not the point here. Shared circles make the knowledge common.'],
  ]),
  mc('inference', 'What does the passage suggest about a person whose friends all know one another?', [
    ['The person may hear little news from outside the group.', 'Paragraph 2 says that someone with few bridges may “remain cut off from news originating elsewhere”.'],
    ['The person is likely to receive little emotional support.', 'Such a person “may enjoy warm support”, so the opposite is suggested.'],
    ['The person probably changes jobs more often than others.', 'The frequency of job changes is not connected to the type of network.'],
    ['The person will find it easy to form new acquaintances.', 'The passage does not discuss how easily acquaintances are made.'],
  ]),
  mc('purpose', 'Why does the author mention the experiment published in 2022?', [
    ['To show how later research has made the original claim more exact', 'It supports the statement that the argument “has since been refined”: moderately weak ties helped most.'],
    ['To prove that Granovetter’s original interviews had been carried out badly', 'The author says that the original insight “survives”, so the interviews are not attacked.'],
    ['To argue that strong ties are always the most valuable', 'The experiment favored moderately weak ties, not strong ones.'],
    ['To explain how professional networking sites earn money', 'The site is only the setting of the experiment.'],
  ]),
  mc('detail', 'According to paragraph 3, when are strong ties especially important?', [
    ['When the information to be shared requires trust', 'Strong ties matter more when information is “complex or sensitive”, because sharing it demands trust.'],
    ['When a person is looking for a job in a new city', 'Moving to a new city is not mentioned.'],
    ['When acquaintances belong to the same circle', 'Shared circles are discussed in paragraph 2 as a feature of close friends.'],
    ['When information has to travel over long distances', 'Distance is not a factor in the passage.'],
  ]),
]);

const gym = daily('t1.d3', 'Swimming pool sign', {
  kind: 'notice',
  heading: 'Riverside Pool',
  rows: [
    ['Monday to Friday', '7 a.m. to 9 p.m.'],
    ['Saturday', '9 a.m. to 6 p.m.'],
    ['Sunday', 'Closed'],
  ],
  body: [
    'Children under 10 must be with an adult at all times.',
    'Please shower before you swim. Food is not allowed near the water.',
    'Last entry is 45 minutes before closing.',
  ],
}, [
  mc('detail', 'What is the latest time a person can enter the pool on Saturday?', [
    ['5:15 p.m.', 'The pool closes at 6 p.m. on Saturday, and last entry is 45 minutes earlier.'],
    ['6:00 p.m.', 'This is the closing time, not the time of last entry.'],
    ['8:15 p.m.', 'This would be the last entry from Monday to Friday, when the pool closes at 9 p.m.'],
    ['9:00 p.m.', 'This is the closing time from Monday to Friday.'],
  ]),
  mc('detail', 'What must swimmers do before they enter the water?', [
    ['Take a shower', 'The sign says “Please shower before you swim”.'],
    ['Eat a light meal', 'Food is mentioned only because it is not allowed near the water.'],
    ['Show a membership card', 'Membership is not mentioned on the sign.'],
    ['Speak to an adult', 'Only children under 10 must be with an adult.'],
  ]),
]);

const roommate = daily('t1.d4', 'Text messages between roommates', {
  kind: 'chat',
  messages: [
    ['Lena', '4:05 p.m.', 'Hi Tom! My train is late. I won’t be home until about eight.'],
    ['Tom', '4:07 p.m.', 'No problem. Do you want me to save you some dinner?'],
    ['Lena', '4:08 p.m.', 'Yes, please! Also, a package is coming between five and six. Could you sign for it?'],
    ['Tom', '4:10 p.m.', 'I have class until 5:30. I’ll ask Mrs. Webb next door.'],
    ['Lena', '4:11 p.m.', 'You’re a lifesaver. It’s a birthday present for my sister.'],
  ],
}, [
  mc('detail', 'Why will Lena be home late?', [
    ['Her train is delayed.', 'She writes “My train is late”.'],
    ['She has a class.', 'Tom is the one who has a class.'],
    ['She is visiting her sister.', 'Her sister is mentioned only because the present is for her.'],
    ['She is waiting for a package.', 'The package is coming to the house while she is away.'],
  ]),
  mc('inference', 'What will Tom probably ask Mrs. Webb to do?', [
    ['Receive a package', 'Tom cannot be home for the whole delivery time, so he will ask the neighbor to sign for the package.'],
    ['Cook dinner for Lena', 'Tom offers to save dinner himself.'],
    ['Buy a birthday present', 'The present has already been bought. It is in the package.'],
    ['Meet Lena at the station', 'Nobody asks for Lena to be met.'],
  ]),
  mc('vocabulary', 'What does Lena mean when she writes “You’re a lifesaver”?', [
    ['She is grateful for Tom’s help.', 'This informal expression thanks someone who has solved a problem.'],
    ['She thinks that Tom is a good swimmer.', 'This takes the expression literally. Nothing in the messages is about swimming.'],
    ['She is worried about Tom’s health.', 'Nothing suggests that Tom is ill.'],
    ['She wants Tom to be more careful.', 'The tone is thankful, not critical.'],
  ]),
]);

export default {
  id: 'test1',
  title: 'Timed test 1',
  module1: [coral, library, treeRings, paper, internship, ultramarine],
  upper: [framing, weakTies],
  lower: [rivers, gym, roommate],
};
