import { daily, insert, mc, passage, words } from './build.js';

const dunes = words('t3.w1', 'Desert dunes',
  `Desert dunes are hills of sand that are shaped and moved by the wind. Sand begins to collect when something blocks the wind, such as a large rock or a dry plant. The wind slows down and drops the grains that it was carrying. As the pile grows, it blocks more wind and traps even more sand. Grains are pushed up the gentle side and then slide down the steep one, so the whole dune slowly travels forward, sometimes by many meters a year.`,
  [
    '“Sand” is singular here, so the verb ends in -s. It means “starts”.',
    'A verb meaning “come together in one place”. Double l.',
    'An unknown object that stands in the way: some + thing.',
    'The wind was already named in the first sentence, so it takes the definite article.',
    '“Such as” introduces examples. It ends in -ch.',
    'The opposite of “small”. It ends in -ge, with a soft g.',
    'This short word joins two examples and offers a choice between them.',
    'The adjective fits a desert, where there is little water.',
    'A new sentence starts here, so the article needs a capital letter.',
    'With “down”, this verb means “goes less fast”. It ends in -ows, plus the -s for “the wind”.',
  ]);

const stamps = words('t3.w2', 'The first postage stamp',
  `Before 1840, the cost of a letter in Britain was usually paid by the person who received it. Officials charged more for long distances and counted each sheet of paper, so many families could not afford to write. Rowland Hill, a teacher and reformer, proposed a single low rate, paid in advance by the sender. The Penny Black, the first adhesive stamp for public mail, appeared in May 1840. It carried a portrait of Queen Victoria, and within a few decades most other countries had copied the idea.`,
  [
    'A past verb meaning “asked for money”. Do not confuse it with “changed”.',
    'You charge money “for” something.',
    'A plural noun: how far the letters traveled. It ends in -ances.',
    'A past verb: the officials looked at the number of pages. Keep the u: count + ed.',
    'One flat piece of paper. Double e.',
    'The material on which letters were written.',
    'A word for a large number, used before a plural noun.',
    'The past form of “can”. The l is silent.',
    'It means “have enough money for”. Double f.',
    'The families could not pay for letters, so they did not do this. The w is silent.',
  ]);

const infants = words('t3.w3', 'How infants learn sounds',
  `Newborn infants can distinguish nearly all the speech sounds that occur in the world’s languages. This remarkable sensitivity, however, does not persist indefinitely. Between approximately six and twelve months, most infants become increasingly skilled at recognizing contrasts in their native language while gradually losing sensitivity to unfamiliar ones. Japanese infants, for instance, initially discriminate between the English sounds r and l, yet they perform noticeably worse by their first birthday. Researchers interpret this decline not as a failure but as evidence of specialization: the brain commits its resources to distinctions that carry meaning in the surrounding environment.`,
  [
    'An adjective meaning “surprising and worth noticing”: remark + able.',
    'It stands between commas and signals a contrast with the first sentence.',
    '“Does” needs this word to make the verb negative.',
    'An adverb meaning “without an end”. It contains the word “finite”: in + definite + ly.',
    'An adverb meaning “about”, used before numbers. Double p, and it ends in -ately.',
    '“Between” one number “and” another is a fixed pattern.',
    'The unit for the age of a baby. It is plural, and the th stays before the s.',
    'The subject of the whole paragraph: very young children.',
    'An adverb meaning “more and more”: increasing + ly.',
    'The preposition that follows “skilled” and “good”.',
  ]);

const bread = words('t3.w4', 'Making bread',
  `Bread is made from a few simple things: flour, water, salt and yeast. First, the baker mixes them together to make a thick dough. Then the dough is pressed and folded by hand until it feels soft. After that, it rests in a warm place for an hour or two. The yeast makes small bubbles of gas, so the dough grows bigger. Finally, the bread goes into a hot oven, where it turns brown and the kitchen fills with a wonderful smell.`,
  [
    'The article is needed before “baker”.',
    'The baker puts the things into one mass. After x, add -es.',
    'The flour, water, salt and yeast become one: to + get + her.',
    'After “to” the verb is in its base form. The first sentence has the past form, “made”.',
    'The opposite of “thin”. It ends in -ck.',
    'This word shows the next step. Watch the vowel: “than” is used to compare.',
    'The mixture of flour and water. The gh is silent.',
    '“Is” + past participle makes a passive. It means “pushed hard”. Double s.',
    'A second past participle after “and”: one part was laid over another, as with paper.',
    '“By hand” means “without a machine”.',
  ]);

const elevatorNotice = daily('t3.d1', 'Elevator repair notice', {
  kind: 'notice',
  heading: 'Marlow Hall: Elevator Repairs',
  body: [
    'The main elevator will be out of service from Monday, October 6, to Thursday, October 9, while its motor is replaced. The small elevator at the east entrance will keep running, but it holds only four people. Please take the stairs if you are able to.',
    'Furniture and other large items cannot be delivered during the repairs. If you are expecting a delivery, ask the company for a date after October 9. For help with heavy shopping bags, call the front desk between 8 a.m. and 6 p.m.',
  ],
}, [
  mc('detail', 'What should a resident do if a sofa is due to arrive on October 7?', [
    ['Ask the company to deliver it after October 9', 'The notice says to ask the company “for a date after October 9”.'],
    ['Call the front desk for help with carrying it', 'The front desk helps with heavy shopping bags. Large items cannot be delivered at all.'],
    ['Have it brought to the east entrance', 'The small elevator is there, but the ban on large deliveries has no exception.'],
    ['Ask the workers to use the main elevator', 'The main elevator will be out of service on that date.'],
  ]),
  mc('inference', 'Why are residents asked to take the stairs?', [
    ['The elevator still in use has little room.', 'The request follows the statement that the small elevator “holds only four people”.'],
    ['Both elevators will be switched off.', 'The small elevator “will keep running” during the repairs.'],
    ['The east entrance will be closed to residents.', 'Nothing says that the entrance closes. An elevator there stays in use.'],
    ['The small elevator is unsafe for heavy bags.', 'Safety is not mentioned, and help with bags is offered for a different reason.'],
  ]),
]);

const volunteer = daily('t3.d2', 'Email about a volunteer shift', {
  kind: 'email',
  fields: [
    ['To', 'Nadia Brooks'],
    ['From', 'Owen Tran, Volunteer Coordinator'],
    ['Subject', 'Saturday’s open day'],
  ],
  body: [
    'Dear Nadia,',
    'Thank you for offering to help at the animal shelter’s open day. You are on the list for the welcome table from nine to noon.',
    'Unfortunately, the student who was going to lead the afternoon dog walks has hurt her ankle. Since you completed our dog-handling course in May, would you be willing to take her place? The walks run from one to three. You would not have to work all day, because I can find someone else for the welcome table.',
    'Please reply by noon on Thursday, as I am printing the schedule that afternoon. Whichever shift you do, come fifteen minutes early to collect your badge.',
    'Many thanks,',
    'Owen',
  ],
}, [
  mc('purpose', 'What is the main purpose of the email?', [
    ['To ask a volunteer to change to a different shift', 'Owen asks Nadia to lead the afternoon walks instead of working at the welcome table.'],
    ['To thank a volunteer for her work at a past event', 'The open day has not happened yet. He thanks her for “offering to help”.'],
    ['To invite a volunteer to take a dog-handling course', 'Nadia already “completed our dog-handling course in May”.'],
    ['To tell a volunteer that an event has been canceled', 'The event will take place on Saturday. Only one helper has dropped out.'],
  ]),
  mc('inference', 'Why does Owen choose Nadia for the dog walks?', [
    ['She has been trained to work with dogs.', 'He introduces the request with “Since you completed our dog-handling course in May”.'],
    ['She is free for the whole of Saturday.', 'He does not know this, and he says that she “would not have to work all day”.'],
    ['She has led the walks at earlier events.', 'He mentions a course, not earlier walks.'],
    ['She asked for work outside the building.', 'She is on the list for the welcome table. No request from her is mentioned.'],
  ]),
  mc('detail', 'If Nadia agrees to lead the walks, when should she arrive on Saturday?', [
    ['At 12:45', 'The walks begin at one, and helpers should “come fifteen minutes early”.'],
    ['At 8:45', 'This would be right for the welcome table, which opens at nine.'],
    ['At 12:00', 'Noon is when the welcome table shift ends, and also the time limit for her reply on Thursday.'],
    ['At 1:00', 'The walks start at one, but she has to collect a badge before that.'],
  ]),
]);

const bats = passage('t3.a1', 'Hunting by Echo', 'Biology', [
  'Most small bats hunt at night, when eyes are of limited use. They produce rapid pulses of sound, usually too high for humans to hear, and listen to the echoes that return. The delay before an echo arrives reveals how far away an object is, while differences in pitch and strength provide clues to its size and movement. The common belief that bats are blind is mistaken: all species can see, and many large fruit bats depend mainly on vision and smell.',
  'A hunting bat adjusts its calls. While searching, it may call only about ten times a second. Once it detects an insect, however, the calls become shorter and closer together, until just before capture they merge into a buzz of more than 150 calls a second. This rate supplies fresh information when the target’s position matters most. It would be of little use at long range, because each new call would leave before the echo of the previous one had returned.',
  'Some insects have evolved defenses. Certain moths have simple ears that respond to the calls of bats, and they turn away or drop toward the ground when they hear one. A few tiger moths go further and answer with clicks. In some species the clicks warn that the moth tastes unpleasant; in at least one, they interfere with the bat’s echoes, so that the attacker misses.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['How bats use sound to hunt and how some insects defend themselves', 'Paragraphs 1 and 2 explain hunting by echo, and paragraph 3 describes the defenses of insects.'],
    ['How the hearing of bats compares with that of human beings', 'Human hearing is mentioned only to say that the calls are usually too high for it.'],
    ['Why bats that hunt at night have gradually lost their sight', 'Paragraph 1 says that the belief that bats are blind is mistaken.'],
    ['Why tiger moths are safer from bats than all other insects', 'Tiger moths are one example in paragraph 3, and no such comparison is made.'],
  ]),
  mc('vocabulary', 'The word “merge” in paragraph 2 is closest in meaning to', [
    ['blend', 'The calls come so close together that they are heard as one continuous buzz.'],
    ['fade', 'The calls become faster, and nothing suggests that they become too quiet to hear.'],
    ['vanish', 'The calls do not disappear. They are still heard, as a buzz.'],
    ['crash', 'This suggests a violent accident. The calls simply run together.'],
  ]),
  mc('relationship', 'According to paragraph 2, why would a very fast rate of calling not help a bat to find distant insects?', [
    ['Calls would be sent out before earlier echoes came back.', 'The paragraph says that “each new call would leave before the echo of the previous one had returned”.'],
    ['Insects would hear the calls and have more time to escape.', 'The hearing of insects is discussed in paragraph 3, not as a reason for the rate of calling.'],
    ['Short calls would be too high in pitch to travel any distance.', 'The paragraph says nothing about the pitch of the fast calls.'],
    ['The bat would become too tired to continue hunting that night.', 'Tiredness is not mentioned in the passage.'],
  ]),
  mc('negative', 'According to paragraph 3, all of the following are ways in which moths avoid being eaten EXCEPT', [
    ['staying silent when a bat is close', 'No moth in the passage protects itself by silence. Tiger moths do the opposite and click.'],
    ['signaling that they taste bad', 'The clicks of some species “warn that the moth tastes unpleasant”.'],
    ['disturbing the echoes that a bat receives', 'In at least one species, the clicks “interfere with the bat’s echoes”.'],
    ['changing direction when they hear a call', 'Certain moths “turn away or drop toward the ground”.'],
  ]),
  mc('purpose', 'Why does the author mention large fruit bats?', [
    ['To correct a false idea about the eyesight of bats', 'They support the statement that “all species can see”, against the belief that bats are blind.'],
    ['To give an example of a bat with an unusually loud call', 'The loudness of calls is not discussed, and these bats “depend mainly on vision and smell”.'],
    ['To show that larger bats are better hunters than small ones', 'The hunting success of large and small bats is never compared.'],
    ['To explain why some bats have stopped hunting at night', 'The passage does not say when fruit bats are active.'],
  ]),
]);

const elevators = passage('t3.a2', 'The Elevator and the Tall Building', 'History of technology', [
  'Machines for lifting goods are ancient, but for centuries few people were willing to ride in them, since a broken rope meant a deadly fall. [A] In 1854 the American inventor Elisha Otis addressed this fear in front of a crowd in New York. Standing on a raised platform, he ordered the only rope to be cut. [B] The platform dropped a few inches and then stopped, held by a safety device that gripped the rails on either side. [C] Three years later, a store on Broadway installed one of his passenger elevators. [D]',
  'The invention altered the value of height. In buildings without elevators, the top floors were usually the least desirable, because every visit meant a tiring climb, and owners rented them cheaply. Few buildings for offices or apartments rose above six floors. Once a machine did the climbing, the same floors offered light, quiet and a view, and rents rose accordingly.',
  'The elevator alone did not create the skyscraper. A very tall building of stone or brick needed walls so thick at the base that little space remained inside. Only when engineers in the 1880s began to support buildings on a metal frame did great height become practical. Yet the frame would have been of little use without a way to carry tenants to the top. Each invention made the other worth having.',
], [
  insert('When it came to rest, the spectators, who had feared a disaster, heard him announce that he was safe.', {
    A: 'Neither the crowd nor Otis has been introduced yet, so “the spectators” and “him” would refer to nobody.',
    B: 'At this point the rope has only just been cut. The platform has not yet dropped, so it cannot have come to rest.',
    C: '“It” is the platform, which has just stopped in the sentence before. The announcement ends the scene before the text moves on three years.',
    D: 'The text has now moved to a store three years later, so a return to the crowd would break the order of events.',
  }, 'C'),
  mc('vocabulary', 'The word “addressed” in paragraph 1 is closest in meaning to', [
    ['dealt with', 'Otis took action to remove the fear that a broken rope would mean death.'],
    ['spoke to', 'This is another meaning of “address”, but a person speaks to a crowd, not to a fear.'],
    ['sent out', 'A letter can be addressed and sent, but this does not fit with “fear”.'],
    ['gave in to', 'This is nearly the opposite. Otis showed that the fear could be overcome.'],
  ]),
  mc('detail', 'According to paragraph 2, why were top floors cheap in buildings without elevators?', [
    ['They took too much effort to reach.', 'The paragraph says that “every visit meant a tiring climb”.'],
    ['They were darker than lower floors.', 'The paragraph says that high floors “offered light, quiet and a view”.'],
    ['They were too small for offices.', 'The size of the top floors is not mentioned.'],
    ['They were thought to be unsafe.', 'Safety is discussed in connection with early lifting machines, not with top floors.'],
  ]),
  mc('inference', 'What can be inferred about the metal frame from paragraph 3?', [
    ['It allowed tall buildings to have thinner walls.', 'Stone or brick needed very thick walls at the base, and the frame removed that need by supporting the building.'],
    ['It was developed by the same people as the elevator.', 'The frame is credited to “engineers in the 1880s”, and no link to Otis is made.'],
    ['It made buildings cheaper than those made of stone.', 'The passage does not compare building costs.'],
    ['It was first used in buildings of fewer than six floors.', 'The passage connects the frame with great height and does not describe its first use.'],
  ]),
  mc('main-idea', 'Which of the following best states the main idea of the passage?', [
    ['A safe elevator changed how high floors were valued and helped to make skyscrapers possible.', 'This covers all three paragraphs: the safe elevator, the value of height, and the skyscraper.'],
    ['The elevator was the only invention that builders needed in order to construct skyscrapers.', 'Paragraph 3 says that “the elevator alone did not create the skyscraper”.'],
    ['Elisha Otis became famous because he was the first person to build a machine for lifting goods.', 'The first sentence says that such machines “are ancient”.'],
    ['People in the nineteenth century preferred tall buildings because they were quieter than streets.', 'Quiet is only one advantage of high floors, and general preferences are not discussed.'],
  ]),
]);

const queues = passage('t3.a3', 'Keeping One’s Place in Line', 'Social science', [
  'In many countries, people arriving at a ticket window form a line without being told to. No law obliges them, and no official is present to punish those who push ahead. Such behavior is governed by social norms: shared expectations about what people ordinarily do, and ought to do, in a given situation. Norms are sometimes dismissed as mere habit, yet habit alone cannot explain why a stranger who violates one provokes indignation.',
  'In a study published in 1986, Stanley Milgram and his colleagues had assistants step into over a hundred waiting lines in New York. Physical action against the intruder was rare, and many intrusions met no objection at all. When someone did protest, it was usually a person behind the point of entry, most often the one immediately behind, although everybody farther back had been delayed just as much. Defending the line was apparently regarded as that person’s responsibility.',
  'Silence need not indicate indifference. Confronting an offender risks embarrassment or a quarrel, and anyone who steps out of line to do so may forfeit a place. A norm can nevertheless survive imperfect enforcement as long as most people comply voluntarily. They do so partly to avoid disapproval, and partly because they consider the rule fair: it treats the wealthy and the poor alike. When some customers can pay to be served first, that sense of fairness is strained.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['Why an unwritten rule survives even though offenders are seldom challenged', 'The passage explains what norms are, shows how rarely intruders are stopped, and gives reasons why the norm survives.'],
    ['Why waiting lines are better organized in some countries than in others', 'The passage says that lines form “in many countries” but never compares countries.'],
    ['How the staff at ticket windows can prevent customers from pushing ahead', 'The passage describes the behavior of customers and gives no advice to staff.'],
    ['How a famous experiment proved that people are indifferent to social norms', 'Paragraph 3 says that “silence need not indicate indifference”.'],
  ]),
  mc('purpose', 'Why does the author mention “indignation” in paragraph 1?', [
    ['To show that norms include a judgment about what is right', 'Anger at a stranger shows that a norm is about what people “ought to do”, not only about what they usually do.'],
    ['To suggest that strangers are less polite than they used to be', 'No comparison with the past is made.'],
    ['To explain why officials are needed wherever lines are formed', 'The paragraph stresses that people form lines although “no official is present”.'],
    ['To argue that habits are harder to change than written laws', 'The paragraph does not compare how easily habits and laws can be changed.'],
  ]),
  mc('inference', 'What does paragraph 2 suggest about people who stood far behind the intruder?', [
    ['They left the task of objecting to somebody else.', 'They “had been delayed just as much”, but defending the line was seen as the responsibility of the person immediately behind.'],
    ['They lost less time than those near the front.', 'The paragraph says that they “had been delayed just as much” as the person directly behind.'],
    ['They were mostly unaware of what had happened.', 'The author explains their silence by responsibility and never says that they failed to notice.'],
    ['They were the most likely to use physical force.', 'Physical action was rare, and the protests came mostly from the person immediately behind.'],
  ]),
  mc('vocabulary', 'The word “forfeit” in paragraph 3 is closest in meaning to', [
    ['lose', 'A person who steps out of line may no longer have the place as a result.'],
    ['defend', 'Stepping out of line puts the place at risk. It does not protect it.'],
    ['exchange', 'Nothing is received in return for the place.'],
    ['offer', 'The place is not given away on purpose. Its loss is a risk of leaving the line.'],
  ]),
  mc('relationship', 'How does the last sentence of the passage relate to the sentence before it?', [
    ['It gives a case in which one of the reasons for complying becomes weaker.', 'Fairness is a reason to comply, and paying to be served first means that “that sense of fairness is strained”.'],
    ['It offers evidence that wealthy people are less likely to break rules.', 'The wealthy are mentioned only because the rule treats them and the poor alike.'],
    ['It repeats the claim that people comply in order to avoid disapproval.', 'Disapproval is the first of the two reasons. The last sentence concerns the second one, fairness.'],
    ['It describes a solution to the problem of people who push ahead in line.', 'Paying to go first is presented as a strain on the norm, not as a solution.'],
  ]),
]);

const laundry = daily('t3.d3', 'Laundry service sign', {
  kind: 'notice',
  heading: 'Quick Clean Laundry Service',
  rows: [
    ['Shirts', '$3 each'],
    ['Coats', '$12 each'],
    ['Blankets', '$15 each'],
  ],
  body: [
    'Bring your shirts before 10 a.m. and collect them after 5 p.m. the same day.',
    'Coats and blankets are ready two days later.',
    'Please check your pockets first. We cannot look for lost items.',
    'Closed on Sundays.',
  ],
}, [
  mc('detail', 'A customer brings in a coat on Tuesday morning. When will it be ready?', [
    ['On Thursday', 'The sign says that “coats and blankets are ready two days later”.'],
    ['On Tuesday evening', 'Only shirts are ready on the same day.'],
    ['On Wednesday', 'This would be one day. Coats need two.'],
    ['On Sunday', 'The service is closed on Sundays.'],
  ]),
  mc('detail', 'What are customers asked to do before they leave their clothes?', [
    ['Make sure the pockets are empty', 'The sign says “Please check your pockets first”.'],
    ['Pay for the cleaning in advance', 'The sign gives prices but does not say when to pay.'],
    ['Write their names on the clothes', 'Names are not mentioned.'],
    ['Put shirts and coats in separate bags', 'The sign says nothing about bags.'],
  ]),
]);

const birthday = daily('t3.d4', 'Text messages about a birthday dinner', {
  kind: 'chat',
  messages: [
    ['Sofia', '3:20 p.m.', 'Hi Ben! Leo’s birthday dinner is on Friday at seven, at Luna Restaurant. Can you come?'],
    ['Ben', '3:24 p.m.', 'I’d love to! I work until 6:30, so I may be a little late.'],
    ['Sofia', '3:25 p.m.', 'That’s fine. Ten of us are coming, and we won’t order before 7:30. Could you pick up the cake on your way? I’ve already paid for it.'],
    ['Ben', '3:27 p.m.', 'Sure. Is it at the bakery on Hill Street?'],
    ['Sofia', '3:28 p.m.', 'Yes. They close at seven, so go there first. And not a word to Leo! He thinks it’s just him and me.'],
  ],
}, [
  mc('detail', 'Why might Ben be late for the dinner?', [
    ['He has work until 6:30.', 'He writes “I work until 6:30, so I may be a little late”.'],
    ['He lives far away.', 'Ben does not say where he lives.'],
    ['He has to buy a present.', 'No present is mentioned in the messages.'],
    ['He is meeting Leo first.', 'Leo must not know about the plan, and no such meeting is mentioned.'],
  ]),
  mc('detail', 'What does Sofia ask Ben to do on Friday?', [
    ['Collect a cake', 'She writes “Could you pick up the cake on your way?”'],
    ['Pay for a cake', 'She has “already paid for it”.'],
    ['Order the food', 'She says that the group will not order before 7:30. She does not ask Ben to do it.'],
    ['Drive Leo to dinner', 'She does not ask anyone to bring Leo.'],
  ]),
  mc('inference', 'What does Leo not know?', [
    ['That a group of friends will be there', 'Ten people are coming, but Leo “thinks it’s just him and me”, that is, only Sofia and himself.'],
    ['That he is going out with Sofia on Friday', 'He knows this. He thinks that the two of them will be alone.'],
    ['That the restaurant closes at seven', 'The bakery closes at seven, not the restaurant.'],
    ['That Ben has a new job at the bakery', 'Ben only collects the cake there. His job is not described.'],
  ]),
]);

export default {
  id: 'test3',
  title: 'Timed test 3',
  module1: [dunes, elevatorNotice, bats, stamps, volunteer, elevators],
  upper: [infants, queues],
  lower: [bread, laundry, birthday],
};
