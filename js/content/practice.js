// Untimed practice sets. None of these texts appear in the timed tests.
import { daily, insert, mc, passage, words } from './build.js';

export const practiceWords = [
  words('p.w1', 'Volcanic soils',
    `Volcanic soils are some of the most fertile in the world. When ash and lava break down, they release minerals such as potassium and phosphorus, which plants need to grow. The process can take thousands of years, but thin layers of ash may improve the land much sooner. As a result, farmers have often settled on the slopes of active volcanoes, accepting the danger in exchange for excellent harvests year after year.`,
    ['The powder that a volcano produces.', 'Hot liquid rock from a volcano: “ash and lava”.', '“Break down” means to separate into smaller parts.', 'After “they” the verb has no -s: “release”, with ea and a silent final e.', '“Such as” introduces examples.', 'A mineral ending in -ium, with a double s: potassium.', 'A mineral ending in -orus: phosphorus. The ph sounds like f both times.', 'The living things that need minerals to grow.', '“Need to” is followed by a base verb.', '“The process” is the one described in the previous sentence.']),
  words('p.w2', 'Galileo and the telescope',
    `The invention of the telescope transformed the study of the night sky. Although earlier astronomers had recorded planetary positions with remarkable accuracy, they relied entirely on their eyes. In 1609, Galileo improved an existing design and discovered mountains on the Moon and four objects circling Jupiter. These observations challenged the traditional belief that everything in the heavens moved around the Earth, and they gradually changed how scholars understood the universe.`,
    ['A comparative: “early” becomes “earlier”, y to i.', '“Had recorded” is the past perfect, for an earlier time.', 'An adjective from “planet”: planet + ary.', '“With accuracy” describes how something is done.', 'A noun from “accurate”. Double c and only one r: accuracy.', '“Rely” becomes “relied”, y to i.', '“Rely on” always takes this preposition.', 'What people used before telescopes.', 'The Italian astronomer, named here with the year 1609.', '“An” before a vowel sound: “an existing design”.']),
  words('p.w3', 'Disappearing languages',
    `Languages disappear when parents stop passing them on to their children. Linguists estimate that nearly half of the languages currently spoken could vanish within this century. Economic pressure is usually responsible, because families believe that knowledge of a dominant language will provide their children with better opportunities. Some communities have successfully reversed the decline by establishing schools in which young children are taught entirely in the local language by fluent older speakers.`,
    ['A plural subject takes “estimate”, without -s. One t, one m.', 'An adverb meaning “almost”: near + ly.', '“Half of the” takes “of”.', 'The topic. Note the order u-a: languages.', 'The past participle of “speak”: spoken.', 'After “could”, a base verb meaning “disappear”: vanish.', '“Within this century” means before it ends.', 'The adjective “economic” describes pressure. It has one c in the middle.', 'Singular subject “pressure”, so “is”.', 'An adjective ending in -ible, not -able: responsible.']),
  words('p.w4', 'How birds navigate',
    `Many birds travel thousands of kilometers each year between their breeding and feeding grounds. Scientists believe that they navigate using several different methods, including the position of the sun and stars. Experiments suggest that some species can also sense the magnetic field of the Earth. Young birds of certain species complete their first journey without any adults, which indicates that at least part of this ability is inherited rather than learned.`,
    ['i before e: believe.', 'A plural pronoun that refers to the birds.', '“Navigate using” explains the means. Drop the e: using.', 'Double f, then -erent: different.', 'It introduces examples: include drops its e before -ing.', '“The position of the sun”: posi + tion.', 'We say “the sun”.', 'It joins “sun” and “stars”.', 'Scientific tests: experi + ments. The second vowel is e, not i.', '“Suggest that” introduces a clause.']),
  words('p.w5', 'Greek theaters',
    `Theaters in ancient Greece were built into hillsides so that large audiences could see and hear clearly. The curved rows of stone seats reflected voices upward, allowing listeners at the back to follow the performance without difficulty. Actors wore large masks that showed the age and emotion of each character. Because only a few performers were permitted on stage, the masks also made it possible for one person to play several different roles.`,
    ['An adjective from “curve”: curved.', '“Rows of seats” takes “of”.', 'What people sit on. The vowels are ea.', 'The sound of actors speaking. It is spelled with c: voices.', '“Allow” takes a double l: allowing.', '“At the back” is a fixed phrase.', 'The far end, where hearing is hardest.', '“Allow someone to follow”. Double l, then ow.', 'What an audience watches: perform + ance. It is “per”, not “pre”.', 'A noun after “without”. Double f: difficulty.']),
  words('p.w6', 'How vaccines work',
    `Vaccines prepare the immune system to fight a disease before it is encountered. They usually contain a weakened or inactive form of the organism responsible for the illness, or simply a fragment of it. The body recognizes this material as foreign and produces antibodies against it. Special memory cells remain in the blood afterward, sometimes for many years or even decades, and they enable a rapid response if the genuine infection ever appears.`,
    ['usual + ly gives a double l: usually.', '“Made weaker”: weak + en + ed.', 'The opposite of “active”: in + active.', '“A form of” takes “of”.', 'A living thing: organism, ending in -ism.', '“Responsible for” takes this preposition.', 'ill + ness: keep the double l and end in a double s.', 'simple becomes simply: the final e changes to y.', 'A small piece: frag + ment.', '“A fragment of it” refers to the organism.']),
  words('p.w7', 'Warm cities',
    `Cities are often several degrees warmer than the countryside that surrounds them. Dark surfaces such as roads and roofs absorb heat throughout the day and release it slowly after sunset. Tall buildings block the wind, and there are fewer trees to provide shade or moisture. Planners can reduce this effect by painting roofs white, planting gardens, and preserving open spaces. Such measures also lower the amount of electricity needed for cooling.`,
    ['The outer parts of things: sur + faces.', '“Such as” introduces examples.', 'It joins “roads” and “roofs”.', 'To take in heat. It ends in b: absorb. The noun is “absorption”.', '“During all of”: through + out.', '“Throughout the day”, in contrast with “after sunset”.', 'The opposite of “absorb” here. The vowels are ea: release.', 'An adverb: slow + ly.', 'The time when the day ends: sun + set.', '“Tall buildings”. Remember the silent u: building.']),
  words('p.w8', 'The origins of money',
    `Money has taken many different forms throughout human history. Early societies exchanged useful goods directly, but the arrangement succeeded only when each person wanted what the other possessed. Shells, salt, and pieces of metal eventually became accepted as payment because they were durable and relatively scarce. Coins with an official stamp appeared in the kingdom of Lydia, in modern Turkey, and removed the necessity of weighing metal for every transaction.`,
    ['The plural of “society”: y becomes ies. Note ie after c.', 'use + ful, with one l at the end.', 'direct + ly: keep the t.', '“The arrangement” is the direct exchange that was just mentioned.', 'Double c and double e: succeeded.', '“Only when” gives the condition. Remember the h.', '“Each” takes a singular noun: person.', '“Wanted what the other possessed” means the thing that the other had.', '“The other” is the second person in the exchange.', 'Objects from the sea that were used as money. Double l.']),
];

export const practiceDaily = [
  daily('p.d1', 'Bike rental sign', {
    kind: 'notice',
    heading: 'Campus Bikes: How It Works',
    body: [
      'Unlock any bike with the app. The first 30 minutes are free. After that, you pay $1 for every additional half hour.',
      'Return your bike to any green station. Bikes left elsewhere cost $10 to collect, and the fee will be charged to your account.',
      'Flat tire? Press the wrench icon in the app and take another bike. Your time starts again from zero.',
    ],
  }, [
    mc('detail', 'How much does a 90-minute ride cost if the bike is returned to a green station?', [
      ['$2', 'The first 30 minutes are free, and the remaining 60 minutes are two half hours at $1 each.'],
      ['$1', 'This covers only one of the two half hours after the free period.'],
      ['$3', 'This wrongly charges for the first 30 minutes.'],
      ['$10', 'This is the fee for a bike left in the wrong place.'],
    ]),
    mc('inference', 'What happens when a rider reports a flat tire and takes a new bike?', [
      ['The rider gets another 30 free minutes.', 'Time “starts again from zero”, so the free period starts again too.'],
      ['The rider pays for the repair.', 'No repair cost is mentioned.'],
      ['The rider must walk to a green station first.', 'The sign says only to press the icon and take another bike.'],
      ['The rider is charged for both bikes.', 'Nothing suggests a double charge.'],
    ]),
  ]),
  daily('p.d2', 'Email about a schedule change', {
    kind: 'email',
    fields: [['To', 'All students, Biology 204'], ['From', 'Dr. Helen Marsh'], ['Subject', 'Field trip on Thursday']],
    body: [
      'Dear all,',
      'The forecast for Thursday now shows heavy rain, so we will visit the wetland on Friday instead. The bus will still leave from the science building, but at 8:30 rather than 9:00, because the reserve closes early on Fridays.',
      'Thursday’s class will take place in our usual room. Please read chapter 6 beforehand, as we will use its method to count birds on the trip.',
      'If you have another class on Friday morning, write to me by noon tomorrow. A small group can go with my colleague Dr. Osman next Tuesday.',
      'Helen Marsh',
    ],
  }, [
    mc('detail', 'Why will the bus leave earlier than planned?', [
      ['The place they are visiting closes early that day.', 'The reserve “closes early on Fridays”.'],
      ['Heavy rain is expected in the afternoon.', 'Rain is the reason for changing the day, not the hour.'],
      ['Some students have another class later in the morning.', 'Those students are offered a different day.'],
      ['The bus is needed by another group.', 'No other group is said to need the bus.'],
    ]),
    mc('detail', 'What should students do before Thursday’s class?', [
      ['Read a chapter of the book', '“Please read chapter 6 beforehand.”'],
      ['Count the birds near the campus', 'Counting birds will happen on the trip.'],
      ['Meet at the science building', 'This is where the bus leaves on Friday.'],
      ['Contact Dr. Osman', 'Students who cannot go on Friday should write to Dr. Marsh.'],
    ]),
    mc('inference', 'Who will most likely go on the trip next Tuesday?', [
      ['Students who are not free on Friday morning', 'Those with another class then can go with Dr. Osman on Tuesday.'],
      ['Students who have not read chapter 6', 'The reading is not linked to the choice of day.'],
      ['Everyone, if it rains again on Friday', 'No plan for rain on Friday is given.'],
      ['Students who are taught by Dr. Osman', 'Dr. Osman is a colleague who will lead a group from this class.'],
    ]),
  ]),
  daily('p.d3', 'Museum web page', {
    kind: 'post',
    author: 'Harbor Museum',
    body: [
      'Night at the Harbor returns! On the first Friday of each month from May to September, our doors stay open until 10 p.m. Enjoy live jazz on the terrace, short talks by our curators and half-price entry after 6 p.m.',
      'Seating on the terrace is first come, first served. The talks are free with entry, but places are limited, so reserve yours on our website. Our café closes at its usual time, 5 p.m., but food trucks will be parked at the main gate.',
      'Members enter free, as always, and may bring one guest.',
    ],
  }, [
    mc('detail', 'What do visitors have to do if they want to attend a talk?', [
      ['Book a place online', 'Places are limited, “so reserve yours on our website”.'],
      ['Pay an additional fee', 'The talks are “free with entry”.'],
      ['Become a member', 'Membership affects the entry price, not the talks.'],
      ['Arrive before 6 p.m.', 'Half-price entry begins at 6 p.m.; no arrival time is set for the talks.'],
    ]),
    mc('vocabulary', 'What does “first come, first served” mean for seats on the terrace?', [
      ['They cannot be reserved.', 'The phrase means that whoever arrives first gets a seat, so there are no reservations.'],
      ['They are only for members.', 'Members get free entry, but no seats are kept for them.'],
      ['They include a meal.', '“Served” here does not refer to food.'],
      ['They cost more than other seats.', 'No seat price is mentioned.'],
    ]),
    mc('inference', 'Where can a visitor buy food at 8 p.m. on one of these evenings?', [
      ['At the main gate', 'The café is closed after 5 p.m., but food trucks are at the main gate.'],
      ['In the café', 'The café closes at 5 p.m.'],
      ['On the terrace', 'The terrace offers music. No food there is mentioned.'],
      ['Nowhere near the museum', 'The food trucks are at the museum’s main gate.'],
    ]),
  ]),
];

export const practiceAcademic = [
  passage('p.a1', 'Partners on Bare Rock', 'Life science', [
    'A lichen looks like a single plant, but it is really a partnership. Its body is formed mainly by a fungus, within which live algae or bacteria capable of photosynthesis. The fungus supplies shelter and holds water; its partner supplies sugar. Together they thrive in places where neither could easily live alone, from desert stones to Antarctic cliffs.',
    'Lichens are often the first organisms to settle on bare rock. The acids they release slowly weaken its surface, and when they die their remains mix with loosened grains to form a thin soil in which mosses and, later, larger plants can take root. The process is extremely slow, since many lichens grow less than a millimeter a year.',
    'That slowness is useful to scientists. If the growth rate of a species is known, the size of the largest specimen on a rock indicates roughly how long the rock has been exposed, for example since a glacier withdrew. Lichens are also sensitive to polluted air because, lacking roots, they absorb what they need directly from the atmosphere. Their disappearance from a city’s trees can serve as an early warning.',
  ], [
    mc('main-idea', 'Which of the following best describes the passage?', [
      ['An account of what lichens are and why they matter', 'It explains the partnership, its role in forming soil and its uses for science.'],
      ['A comparison of lichens with mosses and larger plants', 'Other plants appear only as later arrivals on the rock.'],
      ['An argument for protecting lichens from pollution', 'Lichens reveal pollution, but the author does not call for protecting them.'],
      ['A description of how glaciers shape bare rock', 'A glacier is only an example of how rock becomes exposed.'],
    ]),
    mc('vocabulary', 'The word “thrive” in paragraph 1 is closest in meaning to', [
      ['do well', 'Lichens live successfully in harsh places. “Thrive” means to grow strongly.'],
      ['remain hidden', 'Nothing suggests that they are hard to see.'],
      ['compete', 'The partners cooperate rather than compete.'],
      ['arrive', 'The sentence is about living somewhere, not reaching it.'],
    ]),
    mc('relationship', 'According to paragraph 2, how do lichens help plants to grow?', [
      ['They create a thin soil on bare rock.', 'Weakened rock grains mix with dead lichen to form soil in which plants can root.'],
      ['They protect young plants from cold wind.', 'Protection from the weather is not mentioned.'],
      ['They supply mosses with sugar.', 'Sugar passes from the alga to the fungus inside the lichen.'],
      ['They store water for larger plants.', 'The fungus holds water for the partnership, not for other plants.'],
    ]),
    mc('inference', 'What can be inferred about a rock that carries very large lichens?', [
      ['It has probably been exposed for a long time.', 'Lichens grow slowly, so a large one shows that the rock has been uncovered for many years.'],
      ['It is probably located in a polluted city.', 'Lichens disappear where the air is polluted.'],
      ['It was probably covered by a glacier until recently.', 'Recent exposure would allow only small lichens.'],
      ['It is probably harder than other rocks.', 'The hardness of the rock is not connected to lichen size in the passage.'],
    ]),
    mc('detail', 'According to paragraph 3, why does polluted air affect lichens so strongly?', [
      ['They take in what they need from the air.', '“Lacking roots, they absorb what they need directly from the atmosphere.”'],
      ['They grow by less than a millimeter in most years.', 'Slow growth is linked to dating rocks, not to pollution.'],
      ['They live only on trees in cities.', 'They live in many places, including deserts and Antarctica.'],
      ['Their roots are close to the surface.', 'Lichens have no roots.'],
    ]),
  ]),
  passage('p.a2', 'Machines That Divided the Day', 'History', [
    'For most of history, an hour was not a fixed quantity. Many societies divided the period of daylight into twelve equal parts, so that an hour in summer lasted longer than an hour in winter. [A] This system suited people whose work followed the sun, and sundials recorded it without difficulty.',
    'The mechanical clocks that appeared in European towns around 1300 could not easily imitate this variation. [B] A falling weight turned their wheels at a steady rate, and it was simpler to let the machine mark twenty-four equal hours than to adjust it every few days. [C] Early clocks were inaccurate, often losing or gaining fifteen minutes a day, and many had no hands or face; they simply struck a bell. [D] Yet their public character mattered more than their precision, because everyone within hearing now shared the same time.',
    'Historians disagree about how quickly daily life changed. Some see the town clock as the origin of modern work discipline, noting that employers soon used bells to fix the start and end of the working day. Others point out that merchants and monasteries had organized their time carefully long before. On this view, the clock did not create the desire for order but gave it a more effective instrument.',
  ], [
    mc('detail', 'According to paragraph 1, what was true of hours in many early societies?', [
      ['Their length changed with the season.', 'Daylight was divided into twelve parts, so a summer hour was longer than a winter hour.'],
      ['They were counted only at night.', 'The hours divided the period of daylight.'],
      ['They could not be measured accurately by sundials.', 'Sundials recorded them “without difficulty”.'],
      ['They were decided by employers.', 'Employers and bells belong to the later period in paragraph 3.'],
    ]),
    insert('The equal hour, in short, was adopted largely because it was convenient for the machine.', {
      A: 'Mechanical clocks have not been mentioned yet, so “the machine” has no reference.',
      B: 'The reason for choosing equal hours has not been explained yet, so “in short” would sum up nothing.',
      C: 'It sums up the sentence before, which says that it was simpler to let the machine mark equal hours.',
      D: 'This would interrupt the contrast between the poor precision of the clocks and their public importance.',
    }, 'C'),
    mc('vocabulary', 'The word “character” in paragraph 2 is closest in meaning to', [
      ['nature', 'The public “character” of the clocks is their public nature: everyone could hear them.'],
      ['personality', 'This meaning applies to people, not to clocks.'],
      ['letter', 'A written character is a letter or symbol, which does not fit here.'],
      ['reputation', 'The sentence is about how the clocks worked, not about what people thought of them.'],
    ]),
    mc('purpose', 'Why does the author mention “merchants and monasteries”?', [
      ['To support the view that careful timekeeping existed before town clocks', 'They had organized their time “long before”, which is evidence for the second group of historians.'],
      ['To name the groups that paid for the first town clocks', 'The passage does not say who paid for the clocks.'],
      ['To show that some groups of people refused for a long time to use mechanical clocks', 'No refusal is described.'],
      ['To explain why early clocks had no hands or face', 'That detail is not connected with these groups.'],
    ]),
    mc('inference', 'What can be inferred about the first mechanical clocks in towns?', [
      ['People usually learned the time from them by listening.', 'Many had no hands or face and “simply struck a bell”.'],
      ['They were more accurate than sundials.', 'They could be wrong by fifteen minutes a day, and no such comparison is made.'],
      ['They were adjusted every few days to match the changing seasons.', 'Equal hours were adopted to avoid this adjustment.'],
      ['They were kept inside monasteries.', 'They were public clocks heard across the town.'],
    ]),
  ]),
];
