// Extended passages (600 to 800 words): biology, history and geology.
import { insert, longPassage, mc } from './build.js';

export const fungi = longPassage('l.bio', 'Underground Partnerships', 'Biology', [
  'Most land plants do not feed themselves unaided. Their roots are joined to fungi in associations known as mycorrhizas, from the Greek words for “fungus” and “root”. The fungus sends fine threads, called hyphae, into the soil, where they reach far beyond the zone that roots can explore, and it delivers water and mineral nutrients, above all phosphorus, to the plant. In return the plant hands over a share of the sugars that it makes in its leaves. For many fungi this is not a supplement but their only source of carbon.',
  'The partnership is ancient. Fossils from Rhynie in Scotland, a little over 400 million years old, preserve some of the earliest known land plants in extraordinary detail, and inside their tissues are branching fungal structures much like those found in living species. These plants had no true roots at all. Many biologists therefore suspect that fungi were not a later refinement but a condition of the move onto land, serving as a substitute for roots in ground that contained little organic matter.',
  'Exchange between the partners is regulated rather than automatic. [A] When soil is rich in phosphorus, many plants reduce the carbon they supply, and the association weakens. [B] Laboratory experiments with divided root systems have gone further, showing that a plant can direct more sugar toward the fungal partner that provides more phosphorus, while the fungus in turn favors roots that pay well. [C] Some researchers describe this as a biological market, in which each side rewards the better supplier. [D] Others caution that the metaphor holds only for certain species, and that much of what looks like bargaining may simply reflect the size and vigor of the partners.',
  'A single fungus can connect with several plants at once, and it was this fact that brought the subject to public attention. In 1997 the ecologist Suzanne Simard and her colleagues reported an experiment in a Canadian forest. They supplied birch and fir seedlings with different forms of carbon that could later be identified, and found that some of the carbon taken up by each species turned up in the other. Shaded firs received more than they gave. The authors proposed that carbon had moved between the trees partly through shared fungal threads. A journal gave the result a memorable name, the “wood-wide web”, and popular books and films soon described forests in which old trees nurse their young and warn their neighbors of danger.',
  'Specialists have become uneasy about this picture. A review published in 2023 examined the evidence from field studies and concluded that several popular claims had run ahead of the data. Few studies had actually mapped fungal connections between trees in a forest, partly because the threads are fragile and short-lived. In many experiments carbon could also have traveled through the soil itself, so that its arrival in a second tree did not prove that a fungal link had carried it. The reviewers noted, too, that scientific papers had increasingly cited earlier work as showing more than it did, a habit by which a cautious suggestion hardens, over the years, into an accepted fact.',
  'None of this casts doubt on the importance of mycorrhizas themselves, which is supported by a vast body of evidence. The dispute concerns what the connections between plants accomplish, and it can be settled only by more demanding experiments, for example by comparing seedlings whose fungal links have been cut with neighbors whose links are intact, while accounting for movement through the soil. The debate has a practical side as well. Foresters who believe that large trees sustain seedlings through the network may manage woodland differently from those who do not, and it matters that such decisions rest on what has been demonstrated rather than on what is appealing.',
  'The episode also illustrates how scientific ideas change as they travel. The image of a cooperative forest spread quickly because it was easy to grasp and because it offered a welcome contrast to accounts of nature as a ruthless contest. Yet a fungus is not a cable laid for the convenience of trees. It is an organism with interests of its own, and any full account of what happens beneath a forest will have to treat it as a participant rather than as part of the scenery.',
], [
  mc('main-idea', 'Which of the following best states the main idea of the passage?', [
    ['Plant and fungus partnerships are vital, but some claims about links between trees are not yet proven.', 'The passage affirms the importance of mycorrhizas and then examines the weak evidence for popular claims about networks.'],
    ['Trees in a forest cooperate by sending food and warnings through fungi.', 'This is the popular picture that specialists in paragraph 5 question.'],
    ['Fungi harm forests by taking sugar that trees need for growth.', 'The exchange benefits both partners. Harm is never claimed.'],
    ['Research on the fossils of early land plants has completely changed the way in which modern forests are managed.', 'The fossils show how old the partnership is. They are not linked to forestry.'],
  ]),
  mc('vocabulary', 'The word “supplement” in paragraph 1 is closest in meaning to', [
    ['addition', 'The contrast is between something extra and an “only source”. A supplement is an extra amount.'],
    ['necessity', 'This is the opposite of what the contrast requires.'],
    ['medicine', 'Supplements can be health products, but here the word refers to a food source for fungi.'],
    ['replacement', 'A replacement takes the place of something. A supplement is added to it.'],
  ]),
  mc('inference', 'What does paragraph 2 suggest about the earliest land plants?', [
    ['They may have depended on fungi to obtain nutrients.', 'They had no true roots, and fungi are described as a possible “substitute for roots”.'],
    ['They grew in soil that was rich in organic matter.', 'The ground “contained little organic matter”.'],
    ['They developed roots before they formed links with fungi.', 'The fossils show fungi inside plants that had no true roots.'],
    ['They were unlike any plants whose fossils have been found.', 'The Rhynie fossils are of some of the earliest land plants.'],
  ]),
  insert('The relationship, then, resembles an exchange in which neither side gives without regard to what it receives.', {
    A: 'No evidence of adjustment by either side has been given yet, so “then” has nothing to conclude.',
    B: 'Only the plant’s side has been described at this point. The fungus’s response comes in the next sentence.',
    C: 'Both sides have now been shown to favor the better partner, and the next sentence gives this idea a name: a biological market.',
    D: 'This would separate the market metaphor from the caution about it that begins with “Others”.',
  }, 'C'),
  mc('detail', 'According to paragraph 4, what did the 1997 experiment find?', [
    ['Carbon taken up by one species of tree appeared in the other.', '“Some of the carbon taken up by each species turned up in the other.”'],
    ['Birch trees grew faster when fir trees were removed.', 'No removal of trees is described.'],
    ['Old trees sent warnings to young ones.', 'This claim comes from popular books and films, not from the experiment.'],
    ['Firs growing in the shade gave away most of the carbon they took up.', 'Shaded firs “received more than they gave”.'],
  ]),
  mc('negative', 'In paragraph 5, all of the following are given as reasons for caution EXCEPT', [
    ['The seedlings used in experiments were too young.', 'The age of the seedlings is never criticized.'],
    ['Few studies have mapped real fungal connections in forests.', 'This is stated in the paragraph.'],
    ['Carbon may have moved through the soil rather than through fungi.', 'This alternative explanation is given in the paragraph.'],
    ['Later papers overstated the results of earlier ones.', 'Papers cited earlier work “as showing more than it did”.'],
  ]),
  mc('purpose', 'Why does the author discuss foresters in paragraph 6?', [
    ['To show that the scientific dispute has practical consequences', 'The debate “has a practical side”, because beliefs about networks affect how woodland is managed.'],
    ['To give an example of people who carry out laboratory experiments', 'Foresters are presented as people who apply findings, not as experimenters.'],
    ['To prove that large trees do support seedlings', 'The author treats this as a belief that needs evidence.'],
    ['To suggest that forests should not be managed at all', 'The author wants decisions based on evidence, not an end to management.'],
  ]),
  mc('inference', 'What does the author imply by writing that a fungus “is not a cable laid for the convenience of trees”?', [
    ['Popular accounts overlook the fungus’s own role and needs.', 'The next sentence says that a fungus has “interests of its own” and must be treated as a participant.'],
    ['Fungal threads are too weak to carry carbon.', 'The threads are called fragile in paragraph 5, but the point here is about how the fungus is viewed.'],
    ['Trees would grow better without fungi.', 'The passage stresses the importance of fungi to plants.'],
    ['Scientists should stop using comparisons when they describe their work.', 'The author objects to one misleading picture, not to all comparisons.'],
  ]),
]);

export const relays = longPassage('l.his', 'Messages at the Speed of a Horse', 'History', [
  'A ruler who governs a large territory faces a problem that has little to do with armies. Orders must go out and reports must come in, and for most of history neither could normally move faster than an animal could carry them. A single rider on a single horse is not especially quick over long distances, since both must eat and sleep. The solution, discovered independently in several parts of the world, was the relay: a chain of stations at which a tired horse, and often a tired rider, could be exchanged for a fresh one.',
  'One of the earliest well-documented systems belonged to the Persian Empire of the sixth and fifth centuries B.C.E. Its best-known route, the Royal Road, ran for about 2,500 kilometers between Sardis, near the Aegean coast, and Susa, in what is now Iran. The Greek historian Herodotus reported that an ordinary traveler needed three months to complete the journey on foot. Royal couriers, passing messages from hand to hand, are thought to have covered it in little more than a week. Herodotus wrote with evident admiration that neither snow, rain, heat nor darkness prevented these riders from completing their stages, a description that would later be carved, in a loose translation, on the front of a New York post office.',
  'The most extensive relay of the premodern world was the yam of the Mongol Empire, which was formally organized in the 1230s under Ögedei, the son of Genghis Khan. Stations stood roughly a day’s ordinary ride apart, and official messengers, who changed horses at each, could travel several times that distance between dawn and dusk. [A] Those entitled to use the system carried a tablet of wood or metal that served as a pass, and its material indicated the rank of the bearer. [B] Shown at a station, the tablet obliged the keepers to provide food, shelter and animals. [C] The network linked China to Persia and the borders of Europe, and it carried not only orders but also envoys, tax records and, at times, favored merchants. [D]',
  'Speed of this kind was expensive, and the expense fell largely on those who lived along the route. Households near a station were assigned to maintain it, supplying horses, fodder and labor. In return they were excused from certain taxes, but the bargain was often a poor one. Nobles and merchants with little claim to official business demanded service, and tablets were issued so freely that stations were exhausted. Möngke, who came to power in 1251, tried to restrict their use, and later rulers repeated the attempt. That the same orders had to be issued again and again suggests how poorly they were obeyed.',
  'What, then, did such systems accomplish? It is tempting to think of them as ancestors of the modern postal service, but the resemblance is superficial. They were instruments of government, closed in principle to private letters. Their value lay less in communication for its own sake than in what it allowed a ruler to do: to learn of a rebellion before it spread, to move supplies toward a threatened border, or to remind a distant governor that he was being watched. Some historians argue that this last function was the most important of all. A governor who knew that a report on his conduct could reach the capital within days had reason to behave as though the ruler were nearby.',
  'The dependence worked in both directions. Because relays were tied so closely to the state, they rarely outlived it. When central authority weakened, stations lost their horses, keepers drifted away and distances grew long again. In China, officials of the Ming dynasty dismissed many station workers in the late 1620s to save money. Among those who lost their posts, according to traditional accounts, was Li Zicheng, who went on to lead the rebellion that captured Beijing in 1644. The story may have been polished in the telling, yet it conveys something true: a relay was a source of employment and loyalty as well as of information.',
  'Chains of signal towers, built in France from the 1790s, showed that a message could travel without a messenger, but they depended on clear weather. The electric telegraph, which spread in the middle of the nineteenth century, had no such limit. News could now outrun any horse by day or night, and the great relays lost their purpose almost at once. In the United States the celebrated Pony Express operated for only about eighteen months before the completion of a telegraph line across the continent, in October 1861, made it unnecessary. A principle that had served empires for more than two thousand years had become a piece of romantic history.',
], [
  mc('main-idea', 'What is the passage mainly about?', [
    ['How relay systems worked and what they meant for the states that ran them', 'The passage explains relays, gives examples, and discusses their costs, their political value and their end.'],
    ['How the modern postal service developed step by step from ancient relay systems', 'Paragraph 5 calls this resemblance “superficial”.'],
    ['Why the Mongol Empire was larger than the Persian Empire', 'The size of the two empires is not explained or compared.'],
    ['How the telegraph was invented and spread', 'The telegraph appears only in the last paragraph as the end of the relays.'],
  ]),
  mc('detail', 'According to paragraph 1, why was a single rider on a single horse slow over long distances?', [
    ['The rider and the horse both needed to rest.', 'Both “must eat and sleep”.'],
    ['The roads between stations were badly made.', 'The quality of the roads is not mentioned.'],
    ['The rider also had to carry supplies for an army.', 'Armies are mentioned only to say that the problem has little to do with them.'],
    ['The messages were too heavy for one horse.', 'The weight of messages is not discussed.'],
  ]),
  insert('Travelers could therefore tell at a glance how much respect a stranger expected.', {
    A: 'The tablets have not been mentioned yet, so nothing explains how rank could be seen.',
    B: 'The sentence before says that the material of the tablet showed the rank of the bearer, and “therefore” draws the result.',
    C: 'The sentence before is about the duties of station keepers, not about recognizing rank.',
    D: 'The sentence before is about the regions linked and the goods carried, which has no connection with visible rank.',
  }, 'B'),
  mc('vocabulary', 'The word “obliged” in paragraph 3 is closest in meaning to', [
    ['required', 'The tablet gave its bearer a right, so the keepers had to provide food, shelter and animals.'],
    ['thanked', '“Much obliged” can express thanks, but here the word describes a duty.'],
    ['allowed', 'The keepers had no choice. Permission is too weak.'],
    ['paid', 'Paragraph 4 shows that the cost fell on local people. The tablet was not a payment.'],
  ]),
  mc('inference', 'What does the author conclude from the fact that orders about the tablets were repeated?', [
    ['The orders had little effect.', 'The repetition “suggests how poorly they were obeyed”.'],
    ['The orders were popular with merchants.', 'Merchants gained from free use of the system, which the orders tried to limit.'],
    ['The orders were lost on the way to the stations.', 'The problem was disobedience, not delivery.'],
    ['The orders were written in several languages.', 'Language is not mentioned.'],
  ]),
  mc('purpose', 'Why does the author describe the behavior of a distant governor in paragraph 5?', [
    ['To explain how fast communication helped a ruler to keep control', 'A governor who knew that reports traveled quickly behaved “as though the ruler were nearby”.'],
    ['To show that governors often used the relays to send their private letters', 'The relays were closed to private letters, and no such use by governors is described.'],
    ['To argue that relays made rebellions more likely', 'Relays let a ruler learn of a rebellion “before it spread”.'],
    ['To compare the governors of Persia with those of China', 'No comparison between the two is made.'],
  ]),
  mc('relationship', 'How is the story of Li Zicheng related to the main point of paragraph 6?', [
    ['It illustrates how closely a relay and the state depended on each other.', 'Dismissing station workers saved money but cost the state loyalty, which supports “the dependence worked in both directions”.'],
    ['It shows that relays could survive the fall of a government.', 'The paragraph says that they “rarely outlived” the state.'],
    ['It proves that station workers were usually badly paid.', 'The workers lost their posts. Their pay is not discussed.'],
    ['It gives a reason for the invention of faster systems.', 'The telegraph is discussed separately in paragraph 7.'],
  ]),
  mc('detail', 'According to paragraph 7, what ended the Pony Express?', [
    ['The completion of a telegraph line across the continent', 'The line completed in October 1861 “made it unnecessary”.'],
    ['A shortage of horses and riders', 'No shortage is mentioned for the Pony Express.'],
    ['The high price of sending letters', 'Prices are not mentioned.'],
    ['A decision to save money by dismissing workers', 'This describes the Ming dynasty in paragraph 6.'],
  ]),
]);

export const messinian = longPassage('l.geo', 'When the Mediterranean Dried', 'Geology', [
  'The Mediterranean loses more water than it receives. Under a hot, dry sky, evaporation removes far more each year than rainfall and rivers restore, and the sea keeps its level only because water from the Atlantic flows in continuously through the Strait of Gibraltar, a gap just fourteen kilometers wide at its narrowest point. If that gap were closed, the surface of the Mediterranean would fall by something like a meter every year. Geologists have good reason to believe that a closure of this kind actually happened.',
  'The first strong evidence came in 1970, when the drilling ship Glomar Challenger took samples from the Mediterranean floor. For years, surveys using sound waves had detected a hard, strongly reflecting layer beneath the soft mud of the deep basins. When the drill reached it, the crew brought up gypsum and rock salt, minerals that are left behind when seawater evaporates. Some samples also contained the traces of mats of microorganisms that normally grow in very shallow water, where light can reach them. In places the salt proved to be more than a kilometer thick.',
  'Two members of the expedition, Kenneth Hsü and William Ryan, together with Maria Bianca Cita, drew a dramatic conclusion. Between about 5.97 and 5.33 million years ago, they and later researchers argued, movements of the Earth’s crust narrowed and finally blocked the passages to the Atlantic, and much of the sea evaporated. The basins became deserts lying thousands of meters below the level of the ocean, dotted with bitterly salty lakes. The event is now called the Messinian salinity crisis, after the city of Messina in Sicily, near which rocks of this age are exposed.',
  'Evidence from the land seemed to support the idea. [A] When a sea falls, the rivers that feed it must descend farther, and they cut downward with greater force. [B] Beneath the present valley of the Nile, engineers preparing to build the Aswan High Dam had been surprised to find a deep, narrow gorge filled with younger sediment, although the site is more than a thousand kilometers from the coast. [C] A similar buried canyon lies under the Rhône in France. [D] Neither could have been carved by a river flowing into a sea at its modern level.',
  'Yet a simple calculation reveals a difficulty. If the whole Mediterranean evaporated once, the salt left behind would form a layer only a few tens of meters thick on average, far less than what is actually there. The basin must therefore have been supplied with salt water repeatedly, either because it was refilled and dried many times or because some Atlantic water kept entering while evaporation continued. Researchers still disagree about how far the level fell. Some accept a drop of more than a kilometer. Others maintain that much of the salt could have settled from extremely salty water in basins that remained deep, and that the shallow-water features have been misread or were carried down from higher slopes.',
  'The end of the crisis was at least as remarkable as the event itself. About 5.33 million years ago the Atlantic broke through near Gibraltar. According to one estimate, published in 2009 and based on the shape of a channel cut into the floor of the strait, the flood began gently but grew rapidly as the water deepened its own path, until the flow was about a thousand times that of the modern Amazon. On this reconstruction, most of the water arrived within a period of a few months to two years, and the level of the sea may at times have risen by more than ten meters a day. Other scientists favor a slower and less violent refilling, and the matter is not closed.',
  'Whatever its exact course, the crisis had effects beyond the region. By locking away perhaps five percent or more of the salt dissolved in the world’s oceans, it made seawater elsewhere slightly fresher, which would have allowed it to freeze more easily near the poles. Within the basin, most marine species vanished, and the present life of the Mediterranean descends largely from Atlantic species that arrived with the returning water. For geologists the lesson is a broader one. A discipline that had long preferred to explain the Earth through slow, steady processes had to admit that, now and then, the landscape has been remade with astonishing speed.',
], [
  mc('detail', 'According to paragraph 1, what keeps the level of the Mediterranean from falling today?', [
    ['A constant flow of water from the Atlantic', 'The sea keeps its level “only because water from the Atlantic flows in continuously”.'],
    ['Heavy rainfall during the winter', 'Rainfall and rivers restore far less than evaporation removes.'],
    ['The large rivers that arrive from Europe and Africa', 'Rivers and rain together do not replace the lost water.'],
    ['A low rate of evaporation', 'Evaporation is high under “a hot, dry sky”.'],
  ]),
  mc('purpose', 'Why does the author mention “mats of microorganisms” in paragraph 2?', [
    ['To give evidence that parts of the deep basins were once shallow', 'These organisms need light, so their traces suggest that the water there was once very shallow.'],
    ['To explain how salt is produced in the sea', 'Salt is left by evaporation. The organisms do not produce it.'],
    ['To show that life survived the crisis unharmed', 'Paragraph 7 says that most marine species vanished.'],
    ['To describe a problem with the drilling equipment', 'The mats were found in the samples and did not cause a problem.'],
  ]),
  mc('vocabulary', 'The word “exposed” in paragraph 3 is closest in meaning to', [
    ['visible at the surface', 'Rocks that are exposed are not covered by soil or other rock, so they can be seen.'],
    ['in danger', '“Exposed to danger” is a different use of the word. Rocks are not at risk here.'],
    ['revealed as false', 'A lie can be exposed in this sense, but a rock cannot.'],
    ['very old', 'Their age is stated separately: “rocks of this age”.'],
  ]),
  insert('Over time they carve deep valleys into the rock.', {
    A: 'The rivers have not been introduced yet, so “they” has no clear meaning.',
    B: '“They” refers to the rivers that cut downward with greater force, and the next sentence gives an example of such a valley.',
    C: 'The sentence before describes one gorge filled with sediment, so a general rule about rivers would come too late.',
    D: '“They” would have no clear plural noun here, and the last sentence needs to follow the two examples directly.',
  }, 'B'),
  mc('relationship', 'According to paragraph 5, why do scientists think that salt water entered the basin repeatedly?', [
    ['The salt layer is too thick to have come from a single evaporation.', 'One evaporation would leave only tens of meters, while the real layer is far thicker.'],
    ['The salt layer contains sediment carried by the Nile.', 'The Nile is mentioned for its buried gorge, not for the salt.'],
    ['The salt is found only in the shallowest parts of the sea.', 'It lies beneath the deep basins.'],
    ['The salt has a different chemical composition from that of the Atlantic.', 'No difference in composition is mentioned.'],
  ]),
  mc('negative', 'Paragraph 6 mentions all of the following about the 2009 estimate EXCEPT', [
    ['It has been accepted by all scientists.', 'Others “favor a slower and less violent refilling”, so it is not accepted by all.'],
    ['It is based on the shape of a channel.', 'It is “based on the shape of a channel cut into the floor of the strait”.'],
    ['It suggests that the flood became stronger with time.', 'The flood “began gently but grew rapidly”.'],
    ['It suggests that the sea was mostly refilled within two years.', 'Most of the water arrived within “a few months to two years”.'],
  ]),
  mc('inference', 'What can be inferred from paragraph 7 about ice near the poles during the crisis?', [
    ['It may have formed more readily than before.', 'Fresher seawater freezes more easily, and the crisis made the oceans slightly fresher.'],
    ['It contained most of the salt lost from the Mediterranean.', 'The salt was locked in the Mediterranean basin.'],
    ['It melted and helped to refill the basin.', 'The basin was refilled by the Atlantic, and melting ice is not mentioned.'],
    ['It blocked the passage to the Atlantic.', 'The passages were blocked by movements of the Earth’s crust.'],
  ]),
  mc('main-idea', 'What broader conclusion does the author draw from the Messinian crisis?', [
    ['Geological change is sometimes sudden and dramatic.', 'The last sentence says that the landscape has at times “been remade with astonishing speed”.'],
    ['Slow processes have no real effect on the Earth.', 'The author adds sudden events to slow processes and does not reject the latter.'],
    ['The Mediterranean will soon dry up again.', 'No prediction is made.'],
    ['Drilling is the only reliable way to study the sea floor.', 'Sound surveys, river gorges and channel shapes are used as evidence too.'],
  ]),
]);
