import { daily, insert, mc, passage, words } from './build.js';

const salmon = words('t4.w1', 'How salmon return home',
  `Salmon begin their lives in small streams and later swim out to the open sea. After several years in the ocean, adult fish travel hundreds of miles to return to the stream where they were born. Scientists believe that salmon first use the magnetic field of the Earth to find the right coast. Near the river, they rely on their sense of smell, because each stream has its own special scent. Young salmon remember this smell before they leave, and it guides them home.`,
  [
    'A word for more than two but not very many. It ends in -eral.',
    'The preposition used for being inside a large area of water.',
    'Another word for the open sea in the first sentence. The c sounds like “sh”.',
    'The general word for animals such as salmon. The plural usually has the same form.',
    'With “of” after it, this number takes a plural -s. Watch the order of the letters: -reds.',
    'A unit of distance, in the plural. One of them is about 1.6 kilometers.',
    'A verb meaning “go back”. The second half has a u: -urn.',
    'The stream is a particular one, so it needs the definite article.',
    'This relative word refers to a place: the stream in which they were born.',
    'The past form of “be” for a plural subject. “Be born” is passive in English.',
  ]);

const coffee = words('t4.w2', 'The spread of coffee houses',
  `Coffee was first widely drunk in Yemen, where it helped worshippers stay awake during long evening prayers. By the sixteenth century, coffee houses had opened in cities such as Cairo and Istanbul. People went there to talk, play chess and hear the latest news. The custom later spread to Europe, and by 1700 London alone had hundreds of coffee houses. For the price of a cup, customers could read newspapers and discuss politics, and some houses became important centers of business.`,
  [
    'Ordinal numbers such as “sixteenth” need the definite article.',
    'A period of one hundred years. It ends in -tury, with a u.',
    'With “coffee”, this names the places where people met to drink it. The plural adds only -s.',
    '“Had” is followed by a past participle. Do not double the n: the stress is on the first syllable.',
    'Cairo and Istanbul are examples of this. In the plural, y changes to ies.',
    '“Such” is followed by this word to introduce examples.',
    'A linking word that joins the two examples.',
    'The subject of “went”. Remember the o in the middle: peo-.',
    'It refers back to the coffee houses as a place. Do not confuse it with “their”.',
    'After “to”, a base verb begins a list with “play” and “hear”. The l is silent.',
  ]);

const ocean = words('t4.w3', 'Sound in the ocean',
  `Sound travels through seawater more than four times faster than through air and loses far less energy along the way. Its speed, however, varies with temperature and pressure. At intermediate depths, both influences interact to create a layer in which sound moves most slowly, and waves entering this channel are continually bent back toward its center. Consequently, low-frequency signals may remain detectable across entire ocean basins. Oceanographers have exploited this phenomenon to monitor underwater earthquakes and to estimate gradual changes in ocean temperature.`,
  [
    'The noun that matches “faster” in the first sentence. Double e.',
    'The subject is singular, so a verb ending in -y takes -ies. It means “changes”.',
    'How warm or cold the water is. Say all the syllables when you spell it: tem-per-a-ture.',
    'The force of the water above, which grows with depth. Double s, then -ure.',
    'An adjective for something between two extremes, here between shallow and deep. It ends in -ediate.',
    'It refers to exactly two things: temperature and pressure.',
    'A plural subject takes the base form. The verb means “act on each other”: inter + act.',
    'After “to”, a base verb meaning “produce”.',
    'A level of material that lies between others. It ends in -yer.',
    'After the preposition “in”, this relative pronoun refers to the level of water just named.',
  ]);

const windmills = words('t4.w4', 'Windmills',
  `Windmills use the power of the wind to do work. In the past, farmers brought their grain to a mill to make flour. The wind turned the large sails, and the sails moved a heavy stone inside the building. This stone broke the grain into fine powder. In some countries, people also used windmills to pump water out of wet land. Today, modern wind turbines look different, but they use the same idea to make electricity for homes.`,
  [
    'A set phrase about time: in ... past. It needs the definite article.',
    'People who grow food. The ending -er names a person who does the work.',
    'A possessive word: the grain belonged to the farmers. Remember that e comes before i.',
    'You bring something ... a place.',
    'The building where grain is broken. It has a double letter at the end.',
    'After “to”, use a base verb. It means “produce”.',
    'The wind has been named already, so it takes the definite article.',
    'A regular past-tense verb: the sails went around because of the wind.',
    'An adjective meaning “big”. It ends in -rge.',
    'A linking word that joins two actions.',
  ]);

const alarm = daily('t4.d1', 'Notice about a fire alarm test', {
  kind: 'notice',
  heading: 'Maple Hall: Fire Alarm Test',
  body: [
    'The fire alarm will be tested on Tuesday, October 8, between 10:00 and 10:30 a.m. It will ring three times, for about one minute each time. You do not need to leave the building during the test.',
    'If the alarm rings at any other time, go outside at once by the nearest stairs. Do not use the elevators.',
    'The sound is very loud. If you would like to avoid it, the study room in Grove Hall will open two hours early that morning.',
  ],
}, [
  mc('detail', 'What should people in Maple Hall do if the alarm rings at 2 p.m. on October 8?', [
    ['Take the stairs and leave', 'The test ends at 10:30, so 2 p.m. is “any other time”: people should “go outside at once by the nearest stairs”.'],
    ['Stay in their rooms and wait', 'People may stay inside only during the test in the morning.'],
    ['Go to the study room in Grove Hall', 'That room is offered to people who want to avoid the noise of the test.'],
    ['Take the elevator to the ground floor', 'The notice says “Do not use the elevators”.'],
  ]),
  mc('inference', 'What can be inferred about the study room in Grove Hall?', [
    ['It normally opens later in the day.', 'It “will open two hours early that morning”, so its usual opening time is later.'],
    ['It has a quieter alarm than other rooms.', 'Its own alarm is not mentioned. The noise is in Maple Hall.'],
    ['It will be tested after Maple Hall.', 'No test in Grove Hall is announced.'],
    ['It is reserved for residents of Grove Hall.', 'People from Maple Hall are invited to use it.'],
  ]),
]);

const dentist = daily('t4.d2', 'Email about a dental appointment', {
  kind: 'email',
  fields: [
    ['To', 'Marcus Bell'],
    ['From', 'Linden Dental Clinic'],
    ['Subject', 'Your checkup on May 14'],
  ],
  body: [
    'Dear Mr. Bell,',
    'Dr. Sato will be at a conference on Tuesday, May 14, so she cannot see you at 9:30 a.m. as planned. She could see you on Thursday, May 16, at the same time, or on Monday, May 20, at 4:15 p.m. If you would rather keep your original appointment, Dr. Flores is free that morning and could do the checkup instead.',
    'Please let us know your choice by Friday, May 10. After that, we will offer the open times to other patients.',
    'Whichever day you choose, please come ten minutes early. Your last visit was more than a year ago, and we need you to update your medical form.',
    'Kind regards,',
    'Linden Dental Clinic',
  ],
}, [
  mc('purpose', 'Why did the clinic write to Mr. Bell?', [
    ['His dentist is not available at the arranged time.', 'Dr. Sato will be at a conference, “so she cannot see you at 9:30 a.m. as planned”.'],
    ['His medical form from last year was filled in incorrectly.', 'The form has to be updated because it is old. No mistake is mentioned.'],
    ['He asked to see a different dentist.', 'The clinic suggests Dr. Flores. Mr. Bell has not asked for anyone.'],
    ['He did not come to his last appointment.', 'His last visit was more than a year ago. Nothing says that he missed one.'],
  ]),
  mc('detail', 'What would happen if Mr. Bell kept his appointment on May 14?', [
    ['Dr. Flores would do the checkup.', 'If he keeps the original time, “Dr. Flores is free that morning and could do the checkup instead”.'],
    ['Dr. Sato would see him in the afternoon.', 'Dr. Sato is at a conference that day. The afternoon time is on May 20.'],
    ['He would not have to update the form.', 'The form is needed “whichever day you choose”.'],
    ['The checkup would begin at 4:15 p.m.', 'That time belongs to the appointment on May 20.'],
  ]),
  mc('inference', 'What is suggested about the times on May 16 and May 20?', [
    ['They may be gone if he answers after May 10.', 'After May 10 the clinic “will offer the open times to other patients”.'],
    ['They are shorter than a normal appointment.', 'The length of the appointments is not mentioned.'],
    ['They are reserved for patients with a new form.', 'The form is a separate matter, and it applies to every day.'],
    ['They have already been refused by other patients.', 'Other patients will be offered these times later, not before.'],
  ]),
]);

const seeds = passage('t4.a1', 'Seeds That Wait for Fire', 'Biology', [
  'In many dry landscapes, fire is not simply a disaster. It is a recurring event to which plants have adapted over long periods. Some trees, such as the lodgepole pine of western North America, can keep their seeds in cones that are sealed with resin. The cones may stay closed for years, until the heat of a fire melts the resin. The seeds then fall onto ground that has been cleared of competing plants.',
  'Other species store their seeds in the soil. Many of these seeds have hard coats that keep water out, and strong heat cracks the coats so that water can enter. For certain plants, however, heat is not the signal at all. In 1990, researchers in South Africa reported that the seeds of a rare shrub sprouted after being treated with smoke. Smoke can affect seeds that the flames never touch, and gardeners now use it to grow plants that were once considered almost impossible to raise.',
  'Adaptation to fire has its limits. Plants need time between fires to produce new seeds, and if fires come too often, the supply may run out. If fires are prevented for too long, on the other hand, these plants may be crowded out by species that grow better in shade. In some areas, land managers therefore set small, controlled fires in an attempt to copy the natural rhythm.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['How some plants depend on fire to reproduce', 'The passage describes seeds released or awakened by fire and the timing that these plants need.'],
    ['How forest fires can be prevented in dry areas', 'Preventing fires appears only in paragraph 3, and as a possible problem.'],
    ['Why pine trees survive fires better than shrubs', 'The two are not compared. Each is an example of a different method.'],
    ['Why smoke is more harmful to plants than heat', 'Smoke is described as a helpful signal for some seeds.'],
  ]),
  mc('vocabulary', 'The word “recurring” in paragraph 1 is closest in meaning to', [
    ['repeated', 'Fire returns again and again, which is why plants could adapt to it.'],
    ['sudden', 'A fire can be sudden, but the word describes how often it happens.'],
    ['dangerous', 'The sentence before says that fire is “not simply a disaster”.'],
    ['recent', 'Plants have adapted over long periods, so fire is not something new.'],
  ]),
  mc('detail', 'According to paragraph 1, what does the heat of a fire do to the cones of the lodgepole pine?', [
    ['It melts the material that keeps them shut.', 'The cones stay closed “until the heat of a fire melts the resin”.'],
    ['It cracks the hard coats of the seeds inside.', 'This happens to seeds stored in the soil, in paragraph 2.'],
    ['It makes the cones grow more quickly.', 'The growth of the cones is not discussed.'],
    ['It covers them with a layer of resin.', 'The resin is there before the fire, and the heat removes it.'],
  ]),
  mc('purpose', 'Why does the author mention the research in South Africa?', [
    ['To show that some seeds respond to something other than heat', 'The study follows the statement that for certain plants “heat is not the signal at all”.'],
    ['To suggest that fires are more common there than in North America', 'The number of fires in the two regions is not compared.'],
    ['To explain why the hard coats of some seeds are cracked by strong heat', 'That fact comes earlier. The research was about smoke.'],
    ['To give an example of a plant that was destroyed by smoke', 'The seeds sprouted after the smoke treatment.'],
  ]),
  mc('relationship', 'According to paragraph 3, what may happen when there are no fires for a very long time?', [
    ['Plants that like shade may replace those that need fire.', 'The plants “may be crowded out by species that grow better in shade”.'],
    ['Plants may use up all the seeds that they have kept in the soil.', 'This is the result of fires that “come too often”.'],
    ['Seeds in the soil may lose their hard coats.', 'The passage says that heat cracks the coats. It does not say that time does.'],
    ['Land managers may stop setting controlled fires.', 'They set such fires for the opposite reason: to replace missing natural ones.'],
  ]),
]);

const photographs = passage('t4.a2', 'The First Photographs', 'History of technology', [
  'In 1826 or 1827, the French inventor Nicéphore Niépce pointed a simple camera at the view from an upstairs window. [A] Inside it was a metal plate coated with a kind of asphalt that hardened where light struck it. [B] After an exposure of at least several hours, he washed away the soft parts and was left with a faint image of rooftops. [C] This plate is the oldest surviving photograph made with a camera. [D]',
  'After Niépce died in 1833, his partner, Louis Daguerre, continued the work, and in 1839 a much faster process was made public. Daguerre’s images, formed on copper plates with a polished silver surface, were astonishingly sharp, and portrait studios soon opened in many cities. Each plate, however, was unique. Since the process produced no negative, there was no simple way to make further copies.',
  'In England, William Henry Fox Talbot had been developing a method of his own that used paper. In his negatives, light and dark were reversed, but any number of positive prints could be made from a single one. The fibers of the paper blurred the details slightly, and at first the public preferred Daguerre’s plates. Yet Talbot’s principle proved the more fruitful: photography relied mainly on negatives until digital cameras replaced film.',
], [
  insert('Because the sun crossed the sky during this time, the buildings seem to be lit from both sides.', {
    A: 'No period of time has been mentioned yet, so “during this time” would have nothing to refer to.',
    B: 'The sentence before is about the coating on the plate. The long exposure comes only in the next sentence.',
    C: '“During this time” refers to the exposure of several hours, and “the buildings” refers to the rooftops in the image.',
    D: 'The sentence before is about the plate as the oldest surviving photograph, so “during this time” would not clearly refer to the exposure.',
  }, 'C'),
  mc('vocabulary', 'The word “faint” in paragraph 1 is closest in meaning to', [
    ['unclear', 'The image was weak and hard to see.'],
    ['dizzy', 'This is another meaning of “faint”, but it describes how a person feels.'],
    ['miniature', 'The word describes how strong the image was, not how large it was.'],
    ['false', 'The image showed a real view from the window.'],
  ]),
  mc('detail', 'According to paragraph 2, what was a disadvantage of Daguerre’s process?', [
    ['It was difficult to reproduce a finished picture.', 'There was no negative, so “there was no simple way to make further copies”.'],
    ['It required an even longer exposure than Niépce’s.', 'The paragraph calls it “a much faster process”.'],
    ['It could not show small details.', 'The images were “astonishingly sharp”. The blurred details belong to Talbot’s paper method.'],
    ['It was unsuitable for pictures of people.', 'Portrait studios opened in many cities because of it.'],
  ]),
  mc('negative', 'According to the passage, all of the following are true of Talbot’s method EXCEPT:', [
    ['It produced sharper images than Daguerre’s plates.', 'The paper fibers “blurred the details slightly”, so his images were less sharp.'],
    ['It used paper to record the image.', 'Paragraph 3 says that his method “used paper”.'],
    ['It allowed many copies of one picture.', 'Paragraph 3 says that “any number of positive prints could be made from a single one”.'],
    ['It showed light areas as dark in the negative.', 'Paragraph 3 says that in his negatives “light and dark were reversed”.'],
  ]),
  mc('inference', 'What does the author imply by calling Talbot’s principle “the more fruitful”?', [
    ['It had more influence on later photography.', 'The explanation follows at once: “photography relied mainly on negatives until digital cameras replaced film”.'],
    ['It earned more money for its inventor.', 'The passage says nothing about money.'],
    ['It was more popular when it first appeared.', 'The opposite is stated: “at first the public preferred Daguerre’s plates”.'],
    ['It was easier for amateurs to learn.', 'How hard either method was to learn is not discussed.'],
  ]),
]);

const taste = passage('t4.a3', 'Tasting What We Expect', 'Psychology', [
  'We tend to regard taste as a report delivered by the tongue. Experiments suggest that it is closer to an interpretation assembled by the brain from several sources, among them what a person has been led to expect. In a study published in 2008, volunteers sampled wines while their brains were scanned. Unknown to them, some of the wines were served twice, once with a low price attached and once with a high one. Participants rated the supposedly costlier samples as more pleasant, and activity in a brain region associated with pleasure rose accordingly.',
  'Expectation does not, however, improve whatever it accompanies. In another experiment, researchers served a frozen food flavored with smoked salmon. Participants who were told that it was ice cream found it unpleasantly salty, whereas those given a more fitting description judged it acceptable. A label, it seems, sets a standard, and a food that departs sharply from it is penalized. When the gap is small, by contrast, the experience tends to be drawn toward the prediction.',
  'None of this means that our judgments are worthless. Expectation allows the brain to interpret uncertain signals rapidly, much as a reader recognizes a smudged word from the rest of the sentence. It does explain why professional tasters often work without seeing labels, and why a restaurant that describes its dishes with care is, in a sense, already seasoning them.',
], [
  mc('main-idea', 'Which of the following best states the main idea of the passage?', [
    ['What people believe about a food helps to shape how it tastes to them.', 'Both experiments and the final paragraph support this: taste is partly built from expectation.'],
    ['People enjoy food more when they know nothing about it.', 'A high price made a wine more pleasant, so information can also increase enjoyment.'],
    ['Restaurants and producers often mislead customers about the quality of their food.', 'The passage does not accuse anyone of misleading customers. It describes how labels work.'],
    ['Brain scans are a more reliable guide to flavor than the opinions of professional tasters.', 'Scans are part of one experiment. They are never compared with professional tasters.'],
  ]),
  mc('inference', 'What does the brain activity described in paragraph 1 suggest?', [
    ['Participants were not merely pretending to prefer the expensive samples.', 'Activity in a region linked with pleasure “rose accordingly”, so the difference was in the experience and not only in the ratings.'],
    ['Participants had realized that some wines were being served twice.', 'The passage says that this was “unknown to them”.'],
    ['The more expensive wine contained ingredients that affect the brain.', 'The wines were the same both times. Only the price was different.'],
    ['Pleasure in tasting depends on the tongue and not on the brain.', 'The passage argues that the brain assembles taste from several sources.'],
  ]),
  mc('vocabulary', 'The word “departs” in paragraph 2 is closest in meaning to', [
    ['differs', 'A food that is very unlike what the label promised is judged harshly.'],
    ['leaves', 'This is the usual meaning of “departs” for a train or a traveler, but nothing is going anywhere here.'],
    ['benefits', 'The food is “penalized”, so it does not gain anything.'],
    ['results', 'The sentence is about a mismatch with the standard, not about being caused by it.'],
  ]),
  mc('relationship', 'How does the experiment in paragraph 2 relate to the one in paragraph 1?', [
    ['It shows that expectation can also make an experience worse.', 'The high price made the wine seem better, while the words “ice cream” made the salmon dish seem unpleasant.'],
    ['It repeats the first experiment with a different group of tasters.', 'The food, the question and the result are all different.'],
    ['It proves that the results of the first experiment were mistaken.', 'The author accepts both results and uses the second to limit a general claim.'],
    ['It explains why price has a stronger effect than a description.', 'The two effects are not compared in strength.'],
  ]),
  mc('purpose', 'Why does the author mention “a smudged word” in paragraph 3?', [
    ['To suggest that expectation can be useful as well as misleading', 'A reader’s expectation helps with an unclear word, just as it helps the brain “interpret uncertain signals rapidly”.'],
    ['To show that restaurant menus are often difficult to read', 'The smudged word is a comparison. It is not on a menu.'],
    ['To argue that reading and tasting take place in the same region of the brain', 'The comparison is about using context. No shared region is claimed.'],
    ['To explain why professional tasters avoid looking at labels', 'They avoid labels so that expectation does not influence them, not because labels are unclear.'],
  ]),
]);

const recycling = daily('t4.d3', 'Recycling rules', {
  kind: 'notice',
  heading: 'Recycling at Park View Apartments',
  rows: [
    ['Blue bin', 'Paper and cardboard'],
    ['Green bin', 'Glass bottles and jars'],
    ['Yellow bin', 'Cans and plastic bottles'],
  ],
  body: [
    'Please wash jars, bottles and cans first.',
    'Pizza boxes cannot be recycled. Put them in the regular trash.',
    'The bins are emptied every Wednesday morning.',
  ],
}, [
  mc('detail', 'Where should people put an empty glass jar?', [
    ['In the green bin', 'The green bin is for “glass bottles and jars”.'],
    ['In the blue bin', 'The blue bin is for paper and cardboard.'],
    ['In the yellow bin', 'The yellow bin is for cans and plastic bottles, not glass.'],
    ['In the regular trash', 'Only pizza boxes are sent to the regular trash.'],
  ]),
  mc('detail', 'What does the sign say about pizza boxes?', [
    ['They do not go in any of the three bins.', 'Pizza boxes “cannot be recycled”, so they go in the regular trash.'],
    ['They should be washed before recycling.', 'Washing is for jars, bottles and cans.'],
    ['They are collected on Wednesday mornings.', 'Wednesday is the day when the recycling bins are emptied.'],
    ['They belong in the bin for paper and cardboard.', 'They are made of cardboard, but the sign says to put them in the regular trash.'],
  ]),
]);

const sofa = daily('t4.d4', 'Text messages about a sofa', {
  kind: 'chat',
  messages: [
    ['Carla', '6:15 p.m.', 'Hi Ben! I bought a used sofa. Can you help me carry it on Saturday?'],
    ['Ben', '6:18 p.m.', 'Sure, but it won’t fit in my car.'],
    ['Carla', '6:19 p.m.', 'That’s OK. My uncle is lending me his van.'],
    ['Ben', '6:21 p.m.', 'Great. I work until 1:00. Is 2:00 all right?'],
    ['Carla', '6:22 p.m.', 'Perfect. There’s one problem. The elevator in my building is broken, and I live on the fourth floor.'],
    ['Ben', '6:24 p.m.', 'Now you tell me! You owe me a pizza.'],
  ],
}, [
  mc('detail', 'How will the sofa be moved to Carla’s building?', [
    ['In a van that belongs to her uncle', 'Carla writes “My uncle is lending me his van”.'],
    ['In Ben’s car after he finishes work', 'Ben says that the sofa will not fit in his car.'],
    ['In a van from the store', 'No store is mentioned. The van is borrowed.'],
    ['In a taxi that Carla has ordered', 'Nobody mentions a taxi.'],
  ]),
  mc('inference', 'What will Carla and Ben probably have to do on Saturday?', [
    ['Carry the sofa up the stairs', 'The elevator is broken and Carla lives on the fourth floor, so the stairs are the only way.'],
    ['Repair the elevator in the building', 'They will move a sofa. Nothing suggests that they can repair an elevator.'],
    ['Wait for Carla’s uncle to finish work', 'Ben is the person who is working that day.'],
    ['Return the sofa to its owner', 'Carla has just bought it and wants to bring it home.'],
  ]),
  mc('vocabulary', 'What does Ben mean when he writes “You owe me a pizza”?', [
    ['Carla should buy him a pizza to thank him.', 'This is a friendly way to say that a big favor deserves something in return.'],
    ['Carla did not pay for the last pizza.', 'This takes “owe” literally. No earlier pizza is mentioned.'],
    ['He is too hungry to help her now.', 'The help is planned for Saturday, and he has already agreed.'],
    ['He would prefer to go to a restaurant instead.', 'He is joking about the hard work, not changing the plan.'],
  ]),
]);

export default {
  id: 'test4',
  title: 'Timed test 4',
  module1: [salmon, alarm, seeds, coffee, dentist, photographs],
  upper: [ocean, taste],
  lower: [windmills, recycling, sofa],
};
