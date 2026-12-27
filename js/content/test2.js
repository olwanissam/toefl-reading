import { daily, insert, mc, passage, words } from './build.js';

const bees = words('t2.w1', 'The waggle dance',
  `Honeybees share information about food by performing a movement known as the waggle dance. A returning forager, always a female, runs in a straight line while shaking her body, then circles back and repeats the pattern. The angle of the run indicates the direction of the flowers in relation to the sun, and its length signals their distance. Other workers follow the dancer closely in the dark hive, using touch and vibration to interpret the message before they fly out to search.`,
  [
    'An adjective describing a bee that is coming back: return + ing.',
    'An adverb meaning “in every case”. It has one l: always.',
    'The sentence describes the sex of the bee: fe + male.',
    '“In a straight line” takes this preposition.',
    '“A straight line”: the silent gh comes after “strai”.',
    '“While shaking” shows two actions at the same time. Remember the h: while.',
    'The text says “her body”, because the forager is female.',
    '“Then” introduces the next step. “Than” is only for comparisons.',
    '“Circles back” means that she returns to the start. It ends in -ck.',
    'The verb is parallel to “runs” and “circles”, so it also ends in -s.',
  ]);

const bicycle = words('t2.w2', 'The bicycle and society',
  `The bicycle had a surprising influence on society in the late nineteenth century. For the first time, ordinary workers could travel long distances without buying a train ticket or feeding horses. Women in particular gained greater freedom of movement, and clothing styles became more practical as a result. Cyclists also campaigned for better roads, and these improvements later benefited the drivers of early automobiles. Several famous car makers began their careers in small bicycle workshops.`,
  [
    '“For the first time” is a fixed phrase.',
    '“For the first time” is a fixed phrase, ending with “time”.',
    '“Ordinary workers”: people with jobs. The word ends in -ers.',
    'After “could” the verb is in its base form: “travel”, with one l at the end.',
    'What people travel: “long distances”. It ends in -ances.',
    'After “without” the verb takes -ing. Keep the y: buying.',
    '“A train ticket”: another way to travel long distances.',
    '“Buying ... or feeding ...” joins two alternatives.',
    'The animals people rode before bicycles. Do not forget the e: horses.',
    '“In particular” is a fixed phrase meaning “especially”.',
  ]);

const glass = words('t2.w3', 'The nature of glass',
  `Glass has puzzled physicists because it behaves like a solid while lacking the orderly structure of a crystal. When most liquids cool, their molecules arrange themselves into regular, repeating patterns. Molten glass, however, becomes increasingly thick until its molecules are effectively trapped in random positions. The popular belief that old cathedral windows are thicker at the bottom because the glass has slowly flowed downward is mistaken. Medieval manufacturing techniques simply produced uneven sheets, and builders usually installed the heavier edge at the base.`,
  [
    '“Most liquids” means the majority, in contrast with glass.',
    'A verb for losing heat. Double o.',
    'The particles that make up a liquid. It ends in -cules.',
    'A reflexive pronoun: the molecules arrange “themselves”. The f of “self” becomes v.',
    'It is paired with “repeating”, so it means “following a fixed order”. It ends in -ular.',
    'What molecules form in a crystal: “repeating patterns”. Double t.',
    '“Molten” means melted. The paragraph is about glass, with a double s.',
    'Singular subject, present tense: “becomes”, with one m.',
    'As it cools, glass flows less easily: it becomes “thick”.',
    'A possessive, “the molecules of the glass”, so there is no apostrophe: its.',
  ]);

const sleep = words('t2.w4', 'Why sleep matters',
  `Sleep is important for both the body and the mind. During the night, the brain stores new memories and removes waste that builds up during the day. People who sleep well usually learn faster and make fewer mistakes at work. Children need more sleep than adults because their bodies are still growing. Doctors suggest going to bed at the same time each evening and keeping phones out of the bedroom.`,
  [
    '“During the night” is a fixed phrase.',
    'We say “the brain” when speaking of it in general.',
    'The brain “stores” (keeps) memories. Singular subject, so add -s.',
    'The plural of “memory”: y changes to ies.',
    'The second verb, parallel to “stores”: “removes”.',
    '“Waste that builds up”: a relative pronoun.',
    '“Builds up” means collects over time.',
    '“During the day” is a fixed phrase.',
    'The plural of “person”. Remember the o: people.',
    'The topic of the paragraph. Double e.',
  ]);

const chat = daily('t2.d1', 'Text messages about a presentation', {
  kind: 'chat',
  messages: [
    ['Marcus', '9:14 a.m.', 'Bad news. The projector in Room 210 is broken, and we present at two.'],
    ['Aiko', '9:16 a.m.', 'Again? Could we swap with the group in 305?'],
    ['Marcus', '9:17 a.m.', 'I asked. They present at two as well.'],
    ['Aiko', '9:20 a.m.', 'Then let’s print the slides. There are only fifteen people in the class. The copy shop opens at ten.'],
    ['Marcus', '9:21 a.m.', 'Good thinking. I’ll go, since you did the slides. Send me the file?'],
    ['Aiko', '9:22 a.m.', 'It’s in your inbox.'],
  ],
}, [
  mc('inference', 'What can be inferred about the projector in Room 210?', [
    ['It has had problems before.', 'Aiko’s reply, “Again?”, shows that this is not the first time.'],
    ['It will be repaired by two o’clock.', 'They make another plan because they do not expect a repair.'],
    ['It was moved to Room 305.', 'Room 305 is a different room with its own class.'],
    ['It was damaged by another group.', 'Nobody says how it was broken.'],
  ]),
  mc('detail', 'What will Marcus most likely do next?', [
    ['Have copies of the slides made', 'He says “I’ll go” in reply to the idea of printing slides at the copy shop.'],
    ['Ask another group to exchange rooms', 'He has already asked, and the exchange is impossible.'],
    ['Prepare new slides for the class', 'Aiko has already made the slides and sent the file.'],
    ['Tell the class that the presentation is canceled', 'They plan to present with printed slides.'],
  ]),
]);

const garden = daily('t2.d2', 'Community garden post', {
  kind: 'post',
  author: 'Elm Street Community Garden',
  body: [
    'What a season! Thanks to our volunteers, we gave more than 400 kilos of vegetables to the neighborhood food bank, nearly double last year’s total.',
    'Now it is time to get ready for winter. Join us on Saturday, October 19, from 9 to noon. We will be clearing the beds, planting garlic and repairing the fence that blew down in last month’s storm. Tools and gloves are provided, but sturdy shoes are a must. Rain or shine!',
    'New this year: anyone who helps on the 19th can put their name down for a spring plot of their own before the list opens to the public in January. Plots went in two days last time, so don’t sit on the fence!',
  ],
}, [
  mc('purpose', 'What is the main purpose of the post?', [
    ['To invite people to a day of work in the garden', 'The post asks readers to “join us” on October 19 and explains what will be done.'],
    ['To ask neighbors for gifts of vegetables for a food bank', 'The garden has already given vegetables. It is not asking for any.'],
    ['To report on damage caused by a storm', 'The storm explains only one of the jobs.'],
    ['To announce that all the plots have been taken', 'Plots for the spring have not been given out yet.'],
  ]),
  mc('detail', 'What should people bring with them on October 19?', [
    ['Strong shoes', '“Sturdy shoes are a must.”'],
    ['Gardening tools', 'Tools are provided.'],
    ['A pair of gloves', 'Gloves are provided.'],
    ['Garlic to plant', 'Garlic will be planted, but people are not asked to bring it.'],
  ]),
  mc('inference', 'Why might someone who wants a plot decide to help on October 19?', [
    ['Helpers can sign up earlier than other people.', 'Helpers can put their names down before the list opens to the public, and plots go quickly.'],
    ['Helpers will pay less for a plot.', 'Prices are not mentioned.'],
    ['Plots will be given out only to people who repaired the fence.', 'Any help on the day counts, and the list later opens to the public.'],
    ['The list for the public closes on October 19.', 'The public list opens in January.'],
  ]),
]);

const octopus = passage('t2.a1', 'A Different Kind of Mind', 'Life science', [
  'An octopus has about five hundred million neurons, roughly as many as are found in the cerebral cortex of a dog. Their arrangement, however, is strikingly unlike our own. [A] About two thirds of them lie not in the brain but in the eight arms, where they control the muscles and suckers directly. [B] In laboratory tests, an arm separated from the body can still react to touch and pull away from harmful substances.',
  'This arrangement may be a consequence of the animal’s body. [C] An arm without bones or joints can bend at any point and in any direction, so controlling every movement from a central brain would demand an enormous flow of information. Leaving the details to the arms reduces that burden. [D] The brain appears to choose a goal, such as reaching into a crevice for a crab, while the arm works out how to achieve it.',
  'Octopuses are of particular interest because their last common ancestor with vertebrates, probably a simple wormlike creature, lived more than five hundred million years ago. Their intelligence, which allows them to open jars and find their way through mazes, must therefore have evolved separately from ours. For researchers who wonder which features of a mind are essential and which are accidents of history, the octopus offers something rare: an independent case for comparison.',
], [
  mc('detail', 'According to paragraph 1, where are most of an octopus’s neurons?', [
    ['In its arms', '“About two thirds of them lie not in the brain but in the eight arms.”'],
    ['In its brain', 'The passage says that most are not in the brain.'],
    ['Around its eyes', 'The eyes are not mentioned.'],
    ['Evenly spread through its body', 'Two thirds are concentrated in the arms, which is not an even spread.'],
  ]),
  insert('Each arm, in other words, has enough nerve cells of its own to act without constant instructions.', {
    A: 'The neurons in the arms have not been introduced yet, so “in other words” has nothing to restate.',
    B: 'The sentence restates the idea that neurons in the arms control them directly, and the laboratory test that follows is evidence for it.',
    C: 'This would separate “the animal’s body” from the explanation of the boneless arm that follows.',
    D: 'The sentence before is about reducing the brain’s burden and says nothing about nerve cells. A restatement about them belongs right after they are described.',
  }, 'B'),
  mc('vocabulary', 'The word “burden” in paragraph 2 is closest in meaning to', [
    ['load', 'The “enormous flow of information” is a heavy load for the brain, and it is reduced.'],
    ['weight of the arms', 'The burden is information, not physical weight.'],
    ['danger', 'The brain would be overworked, not placed in danger.'],
    ['speed', 'The amount of information is at issue, not its speed.'],
  ]),
  mc('relationship', 'According to paragraph 2, how do the brain and the arms work together?', [
    ['The brain sets an aim, and the arm decides how to move.', 'The brain “appears to choose a goal ... while the arm works out how to achieve it”.'],
    ['The brain controls each joint of the arm in turn.', 'The arm has no joints, and the brain leaves the details to it.'],
    ['The arms choose a goal and then inform the brain.', 'This reverses the roles.'],
    ['The brain takes over whenever an arm meets a problem.', 'No such exchange of control is described.'],
  ]),
  mc('inference', 'Why does the author call the octopus “an independent case for comparison”?', [
    ['Its intelligence developed without a shared intelligent ancestor.', 'The common ancestor was a simple wormlike creature, so intelligence evolved separately in the two lines.'],
    ['It usually lives alone rather than in groups.', '“Independent” describes its evolution here, not its social life.'],
    ['It performs better in mazes than vertebrates do.', 'The passage says that it can find its way through mazes but makes no ranking.'],
    ['Its arms can continue to react after they have been separated from its body.', 'This point in paragraph 1 is about control of the arms, not about evolution.'],
  ]),
]);

const container = passage('t2.a2', 'The Box That Changed Trade', 'Business and economics', [
  'Until the middle of the twentieth century, loading a cargo ship was slow and costly. Goods arrived in barrels, sacks and crates of every size, and teams of dockworkers packed them by hand. A vessel might spend as long in port as it did at sea, and theft was common.',
  'In 1956 Malcom McLean, who had built up an American trucking company, sent fifty-eight metal boxes from New Jersey to Texas aboard a converted oil tanker. The boxes could be lifted from truck to ship without being opened. The idea of using containers was not itself new; what distinguished McLean was his understanding that ships, cranes, trucks and ports all had to be designed around the box. The full savings appeared only after international agreements in the 1960s fixed standard dimensions, so that any container could travel on any carrier.',
  'The consequences reached far beyond the docks. Ports that lacked space for cranes and storage, including parts of London and New York, declined, while newly built ones flourished. Because transport now added little to the price of most goods, manufacturers no longer needed to be near their customers, and production could be divided among several countries. Few inventions so plain have rearranged the world’s economy so thoroughly.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['How a standard box transformed the transport of goods', 'The passage describes shipping before containers, their introduction and their wide effects.'],
    ['How an American trucking company became successful', 'McLean’s company is mentioned only as the source of the idea.'],
    ['Why the ports of London and New York were rebuilt', 'These ports are examples of decline, not of rebuilding, and only a detail.'],
    ['How dockworkers improved conditions in ports', 'Dockworkers appear only in the description of the older system.'],
  ]),
  mc('detail', 'According to paragraph 2, what set McLean apart from others who had used containers?', [
    ['He saw that the whole transport system had to fit the box.', 'He understood that ships, cranes, trucks and ports “all had to be designed around the box”.'],
    ['He was the first person to pack goods in metal boxes.', 'The passage says that the idea “was not itself new”.'],
    ['He persuaded governments to agree on standard sizes for boxes.', 'The agreements came in the 1960s, and he is not said to have arranged them.'],
    ['He built the first ship designed only for containers.', 'He used a converted oil tanker.'],
  ]),
  mc('vocabulary', 'The word “plain” in paragraph 3 is closest in meaning to', [
    ['simple', 'The author contrasts an ordinary metal box with its enormous effects.'],
    ['obvious', 'An invention that is “plain” here is basic in form. Its importance was not obvious to all.'],
    ['flat', 'This relates to “plain” as an area of land.'],
    ['unattractive', '“Plain” can mean this when describing looks, but appearance is not the point of the contrast.'],
  ]),
  mc('negative', 'The passage mentions all of the following as effects of the container EXCEPT', [
    ['a rise in the wages of dockworkers', 'Wages are never mentioned.'],
    ['the decline of certain older ports', 'Paragraph 3 says that parts of London and New York declined.'],
    ['the division of production among countries', 'Paragraph 3 says that production could be divided among several countries.'],
    ['greater distance between factories and customers', 'Paragraph 3 says that manufacturers no longer needed to be near customers.'],
  ]),
  mc('inference', 'What does paragraph 2 suggest about the period before the 1960s agreements?', [
    ['Containers of different sizes limited the benefits of the system.', 'The full savings came only when standard dimensions let “any container ... travel on any carrier”, so differences had been a barrier.'],
    ['Containers were used only for transporting oil.', 'The oil tanker had been converted to carry boxes.'],
    ['Shipping companies generally refused to work together with trucking companies.', 'No refusal is described. McLean himself combined the two.'],
    ['Most ports had already bought the new cranes.', 'The passage gives no such information, and some ports never adapted.'],
  ]),
]);

const traffic = passage('t2.a3', 'Jams Without a Cause', 'Physical science', [
  'Drivers who crawl through a traffic jam naturally expect to discover its cause, perhaps an accident or a closed lane, and are often baffled when the road simply clears. Such “phantom” jams arise when the number of vehicles on a road passes a critical density. Below it, small variations in speed fade away. Above it, they grow. One driver brakes slightly; the next, reacting a moment late, brakes harder; and some distance behind, vehicles come to a complete halt.',
  'In 2008 a team of Japanese researchers demonstrated this under controlled conditions. They placed twenty-two cars on a circular track and asked the drivers to maintain a steady speed. Within minutes a cluster of stationary cars had formed, although nothing obstructed the track. The cluster also moved backward, against the direction of travel, as cars left it at the front and others joined it at the rear. The speed of this wave closely matched measurements taken on real highways.',
  'The phenomenon resembles the sudden freezing of a liquid cooled below its freezing point, in which a minor disturbance is enough to trigger a change throughout the whole. The analogy has practical value. It suggests that jams are better prevented by keeping density below the threshold, for instance by controlling the flow of vehicles onto a highway, than by urging individuals to drive more skillfully.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['Why traffic can stop even when nothing blocks the road', 'All three paragraphs explain “phantom” jams: their mechanism, a demonstration and how to prevent them.'],
    ['How accidents and closed lanes lead to traffic jams on highways', 'These are the causes that drivers expect and do not find.'],
    ['Why Japanese highways are especially crowded', 'The Japanese study took place on a test track and says nothing about how crowded the highways are.'],
    ['How liquids behave when they are cooled rapidly', 'Freezing appears only as a comparison in paragraph 3.'],
  ]),
  mc('relationship', 'According to paragraph 1, what happens when traffic is above the critical density?', [
    ['A small change in one car’s speed becomes larger as it passes back.', '“Above it, they grow”: each driver brakes harder than the one ahead.'],
    ['Drivers begin to react more quickly to the cars ahead.', 'The drivers react “a moment late”.'],
    ['Differences in speed between cars gradually disappear.', 'This is what happens below the critical density.'],
    ['Cars at the front of the line come to a complete halt before those behind.', 'The first driver only brakes slightly; the complete halt happens farther back.'],
  ]),
  mc('detail', 'In the 2008 experiment, how did the cluster of stationary cars behave?', [
    ['It traveled in the opposite direction to the cars.', 'It “moved backward, against the direction of travel”.'],
    ['It stayed at the point where it first formed.', 'The cluster moved as cars left at the front and joined at the rear.'],
    ['It broke up as soon as the drivers noticed it.', 'No such break-up is described.'],
    ['It moved forward at the same speed as the cars on the track.', 'It moved backward, not forward.'],
  ]),
  mc('purpose', 'Why does the author compare traffic to a cooled liquid?', [
    ['To illustrate how a small event can change an entire system', 'In both cases “a minor disturbance is enough to trigger a change throughout the whole”.'],
    ['To warn that cold weather makes driving dangerous', 'Temperature matters only to the liquid in the comparison.'],
    ['To suggest that the 2008 experiment was too simple', 'The author notes that the experiment matched real highways and does not criticize it.'],
    ['To show that traffic flows like water around an obstacle', 'The comparison concerns sudden freezing, and phantom jams involve no obstacle.'],
  ]),
  mc('inference', 'With which statement would the author most likely agree?', [
    ['Limiting how many cars enter a highway is more useful than driver training.', 'Paragraph 3 says that jams are better prevented by controlling flow than by urging people to drive more skillfully.'],
    ['Phantom jams would disappear if drivers kept a steady speed.', 'The drivers in the experiment were asked to keep a steady speed, and a jam still formed.'],
    ['Jams can be prevented only by building wider roads.', 'Wider roads are not discussed. Controlling the flow is the example given.'],
    ['Results obtained on a circular test track tell us very little about real roads.', 'The wave “closely matched measurements taken on real highways”.'],
  ]),
]);

const cafe = daily('t2.d3', 'Café menu', {
  kind: 'menu',
  heading: 'Corner Café: Lunch',
  rows: [
    ['Soup of the day, with bread', '$6'],
    ['Cheese sandwich', '$7'],
    ['Chicken salad', '$9'],
    ['Tea or coffee', '$3'],
  ],
  body: [
    'Lunch is served from 11:30 to 2:30.',
    'Students get a free tea or coffee with any salad. Please show your card.',
    'We cannot accept cash.',
  ],
}, [
  mc('detail', 'How much will a student with a card pay for a chicken salad and a coffee?', [
    ['$9', 'The salad costs $9, and the coffee is free for students who buy a salad.'],
    ['$3', 'This is the normal price of the coffee alone.'],
    ['$12', 'This is what a customer without a student card would pay.'],
    ['$6', 'This is the price of the soup.'],
  ]),
  mc('inference', 'What does the menu suggest about paying?', [
    ['Payment must be cashless.', '“We cannot accept cash” means that payment must be made in another way.'],
    ['Customers must pay before 11:30.', '11:30 is when lunch begins.'],
    ['Only students can pay by card.', 'The card in the offer is a student card used as proof, not for payment.'],
    ['Bread costs extra with the soup.', 'The soup comes “with bread” in the price.'],
  ]),
]);

const lostBag = daily('t2.d4', 'Email about a lost bag', {
  kind: 'email',
  fields: [
    ['To', 'City Bus Lost and Found'],
    ['From', 'Karim Nasser'],
    ['Subject', 'Black backpack'],
  ],
  body: [
    'Hello,',
    'I left my backpack on the number 12 bus on Tuesday morning. I got on at Park Street at 8:10 and got off at the university. It is a small black bag with a red key ring on it. There is a blue notebook inside with my name on the cover.',
    'If you find it, please call me at 555-0142. I am in class every morning, so the afternoon is best. I can come to your office on any day except Friday.',
    'Thank you,',
    'Karim',
  ],
}, [
  mc('purpose', 'Why did Karim write the email?', [
    ['To ask for help in finding his bag', 'He describes the bag he left on a bus and asks to be called if it is found.'],
    ['To complain about a late bus', 'He gives the time of his bus but says nothing about delays.'],
    ['To return a notebook he found', 'The notebook is his own and is inside the lost bag.'],
    ['To ask for the bus timetable', 'He does not ask about times.'],
  ]),
  mc('detail', 'What is inside the backpack?', [
    ['A blue notebook', '“There is a blue notebook inside.”'],
    ['A red key ring', 'The key ring is on the outside of the bag.'],
    ['A black phone', 'The bag is black. No phone in it is mentioned.'],
    ['A bus ticket', 'A ticket is not mentioned.'],
  ]),
  mc('detail', 'When is the best time to call Karim?', [
    ['In the afternoon', 'He is in class every morning, “so the afternoon is best”.'],
    ['At 8:10 in the morning', 'This is the time when he got on the bus.'],
    ['Before his first class', 'He says that mornings are not good.'],
    ['Only on Friday', 'Friday is the day when he cannot come to the office.'],
  ]),
]);

export default {
  id: 'test2',
  title: 'Timed test 2',
  module1: [bees, chat, octopus, bicycle, garden, container],
  upper: [glass, traffic],
  lower: [sleep, cafe, lostBag],
};
