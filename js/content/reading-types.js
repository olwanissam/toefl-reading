// Reading practice sorted by question type and by kind of everyday text. The counts come from the
// three full sets that ETS publishes (two practice tests and the teachers' set): 60 questions, 30 of
// them on 12 daily life texts and 30 on 6 academic passages. All texts here are new.
import { daily, excerpt, insert, mc } from './build.js';

export const OFFICIAL_READING = { questions: 60, dailyTexts: 12, passages: 6 };

const set = (id, title, official, guide, rule, tasks) => ({ id, title, official, guide, rule, tasks });
const word = (w, n) => `The word “${w}” in paragraph ${n} is closest in meaning to`;

const detail = [
  excerpt('y.detail1', 'Sending Mail by Tube', 'Technology', [
    'In the second half of the nineteenth century, several large cities moved letters through pipes under the streets. A message was placed in a small metal container, and compressed air pushed it from one post office to another. The network in Paris opened to the public in 1879 and eventually grew to more than 400 kilometers. A letter could cross the city in about two hours, much faster than by ordinary mail. The system was expensive to repair, however, and it closed in 1984, when telephones and fax machines had taken over most urgent messages.',
  ], [
    mc('detail', 'How were the containers moved from one place to another?', [
      ['By the force of air', 'Compressed air pushed each container through the pipes.'],
      ['By small electric trains', 'No trains are mentioned. The containers traveled in pipes.'],
      ['By flowing water', 'The pipes were filled with air, not with water.'],
      ['By postal workers under the streets', 'The pipes were under the streets, but no one carried the containers there.'],
    ]),
    mc('detail', 'What was the main advantage of the system in Paris?', [
      ['It delivered letters quickly.', 'A letter could cross the city in about two hours, much faster than by ordinary mail.'],
      ['It was cheap to maintain.', 'The opposite is stated: it was expensive to repair.'],
      ['It could carry heavy packages.', 'Only messages in small containers are mentioned.'],
      ['It connected Paris with other cities.', 'The network was inside the city.'],
    ]),
    mc('detail', 'According to the passage, why was the system no longer needed by 1984?', [
      ['People had other ways to send urgent messages.', 'Telephones and fax machines had taken over most of them.'],
      ['Most post offices in the city had been closed.', 'The tube system closed. Nothing is said about closing post offices.'],
      ['The pipes had been damaged by building work in the city.', 'Repairs were expensive, but no building work is mentioned.'],
      ['Ordinary mail had become just as fast.', 'The passage names telephones and fax machines, not faster mail.'],
    ]),
  ]),
  excerpt('y.detail2', 'Trees That Share the Sky', 'Biology', [
    'In some forests, the tops of neighboring trees do not touch. Seen from the ground, narrow gaps run between the crowns like cracks in dry mud. Scientists have studied this pattern, called crown shyness, since the 1920s. One explanation is mechanical. When trees move in the wind, their branches strike each other, and the young tips break off. In one experiment, researchers tied trees together so that they could not swing, and the gaps slowly filled with leaves. Another explanation is that leaves sense the light reflected by their neighbors and stop growing toward it.',
  ], [
    mc('detail', 'What is crown shyness?', [
      ['Spaces between the tops of trees', 'Narrow gaps run between the crowns of neighboring trees.'],
      ['Cracks in the ground around trees', 'The cracks in dry mud are only a comparison for the shape of the gaps.'],
      ['Slow growth of trees in dry forests', 'The speed of growth and the climate are not discussed.'],
      ['The loss of leaves in strong wind', 'Wind breaks young tips, but this is a possible cause and not the pattern itself.'],
    ]),
    mc('detail', 'What happened when researchers tied trees together?', [
      ['The spaces between the trees became smaller.', 'The trees could not swing, and the gaps slowly filled with leaves.'],
      ['The young tips of the branches broke off.', 'This happens when the trees can move in the wind.'],
      ['The trees stopped growing toward the light.', 'This belongs to the second explanation, which was not part of the experiment.'],
      ['The branches grew longer but lost their leaves.', 'The gaps filled with leaves, so leaves were not lost.'],
    ]),
    mc('detail', 'According to the second explanation, what do leaves react to?', [
      ['Light that comes from other trees', 'The leaves sense the light reflected by their neighbors.'],
      ['Changes in the strength of the wind', 'Wind is part of the first explanation.'],
      ['Contact with the branches of other trees', 'Contact between branches also belongs to the first explanation.'],
      ['The amount of water in the ground', 'Water is not mentioned.'],
    ]),
  ]),
  excerpt('y.detail3', 'A Language of Whistles', 'Linguistics', [
    'On La Gomera, one of the Canary Islands, people can hold a conversation across a deep valley without a telephone. They whistle. Silbo Gomero is not a separate language but a way of expressing Spanish: the many sounds of speech are reduced to a small number of whistled notes that rise, fall or break off.',
    'A whistle can be heard more than three kilometers away, much farther than a shout. This made it useful to shepherds, who used it to share news and warnings. In the second half of the twentieth century, roads and telephones reduced the need for it, and fewer young people learned it. Since 1999, however, it has been a required subject in the island’s schools.',
  ], [
    mc('detail', 'What does the passage say about Silbo Gomero?', [
      ['It is based on Spanish.', 'It is a way of expressing Spanish.'],
      ['It has more sounds than Spanish.', 'The sounds of speech are reduced to a small number of notes.'],
      ['It is older than any other language in the Canary Islands.', 'Its age is not mentioned.'],
      ['It is used to give commands to animals.', 'Shepherds used it to share news and warnings with other people.'],
    ]),
    mc('detail', 'Why was whistling useful to shepherds?', [
      ['It could be heard over long distances.', 'A whistle can be heard more than three kilometers away, much farther than a shout.'],
      ['It did not frighten their animals.', 'The reaction of animals is not mentioned.'],
      ['It was easier to learn than spoken Spanish.', 'The passage does not say how easy it is to learn.'],
      ['It allowed them to keep their news secret.', 'They used it to share news. Secrecy is not mentioned.'],
    ]),
    mc('detail', 'What has helped to keep Silbo Gomero alive since 1999?', [
      ['Lessons for children', 'It has been a required subject in the island’s schools.'],
      ['Competitions for shepherds', 'No competitions are mentioned.'],
      ['The building of new roads', 'Roads reduced the need for it.'],
      ['Recordings for tourists', 'Neither recordings nor tourists are mentioned.'],
    ]),
  ]),
];

const inference = [
  excerpt('y.inference1', 'Counting Fish by Their Traces', 'Environmental science', [
    'To find out which animals live in a lake, biologists used to rely on nets. Today they can also take a bottle of water. Animals constantly lose skin cells and other material, and these contain DNA. By comparing the DNA in the water with a database, researchers can tell which species have been there recently. The method is quick and does not disturb the animals, and it often reveals rare species that nets miss. It cannot show, however, how old or how healthy the animals are, and in rivers the DNA may have been carried a long way.',
  ], [
    mc('inference', 'What can be inferred about a species that is not in the database?', [
      ['It would be hard to identify from a bottle of water.', 'Species are recognized by comparing the DNA with the database, so a missing species gives no match.'],
      ['It could not lose any DNA in the water.', 'All animals lose material. The problem would be recognizing it.'],
      ['It must be a species that nets often miss.', 'Being absent from the database and being missed by nets are two different things.'],
      ['It has probably disappeared from the lake that was studied.', 'The database has nothing to do with whether the animal still lives there.'],
    ]),
    mc('inference', 'Why might researchers still use nets?', [
      ['To examine the condition of individual fish', 'Water samples cannot show how old or how healthy the animals are.'],
      ['To get their results in a much shorter time', 'The water method is described as quick.'],
      ['To avoid disturbing rare animals', 'It is the new method that does not disturb the animals.'],
      ['To collect cleaner samples of water', 'Nets catch animals. They do not collect water.'],
    ]),
    mc('inference', 'What does the passage suggest about DNA that is found in a river?', [
      ['It may come from an animal that lives far away.', 'In rivers the DNA may have been carried a long way.'],
      ['It lasts longer than DNA in a lake.', 'The passage does not compare how long the DNA lasts.'],
      ['It cannot be compared with a database.', 'It can be compared. Only the place is uncertain.'],
      ['It usually comes from a larger number of different species.', 'The number of species in rivers and lakes is not compared.'],
    ]),
  ]),
  excerpt('y.inference2', 'The First Department Stores', 'Social history', [
    'Before the middle of the nineteenth century, a person who entered a shop in Paris was expected to buy something. Prices were not shown, and customers had to bargain. The new department stores changed these habits. Every article had a fixed price on a label, visitors were free to look around, and goods could be returned.',
    'The stores were also among the first places where middle-class women could spend time in public without a companion. They offered reading rooms, restaurants and concerts. Some shopkeepers complained that people came only for amusement. The owners were not worried: they had noticed that visitors who stayed longer spent more.',
  ], [
    mc('inference', 'What can be inferred about shops before the department stores?', [
      ['Two customers might pay different prices for the same article.', 'Prices were not shown and people had to bargain, so the result could differ.'],
      ['Customers were allowed to bring back goods that they did not like.', 'Returning goods is named as one of the changes brought by the new stores.'],
      ['Most of the customers were women from the middle class.', 'The passage does not say who the earlier customers were.'],
      ['Shopkeepers sold articles of poor quality to their visitors.', 'The quality of the goods is not discussed.'],
    ]),
    mc('inference', 'Why did the owners most likely offer concerts and reading rooms?', [
      ['To encourage people to stay in the store', 'They had noticed that visitors who stayed longer spent more.'],
      ['To make money by selling tickets and books', 'No tickets or book sales are mentioned.'],
      ['To answer the complaints of other shopkeepers', 'The shopkeepers complained about the amusement, and the owners were not worried.'],
      ['To give their employees a place to rest', 'The rooms were for visitors.'],
    ]),
  ]),
  excerpt('y.inference3', 'Why Yawns Spread', 'Psychology', [
    'Seeing someone yawn often makes us yawn too. The effect is not present from birth. Babies yawn, but most children do not begin to “catch” yawns until they are about four years old, the age at which they also become better at recognizing the feelings of others. In adults, yawns seem to spread more easily between relatives and friends than between strangers. Such findings have led some researchers to connect the habit with empathy. Others are not convinced. We look at the faces of our friends more often, they point out, and may simply notice more of their yawns.',
  ], [
    mc('inference', 'What can be inferred about a two-year-old child who sees a parent yawn?', [
      ['The child will probably not yawn in response.', 'Most children do not begin to catch yawns until they are about four.'],
      ['The child is not yet able to yawn.', 'Babies yawn. They just do not catch yawns.'],
      ['The child will understand that the parent is tired.', 'At this age, children are still not good at recognizing feelings.'],
      ['The child will yawn more often than an adult would.', 'Catching yawns begins later, so the opposite is more likely.'],
    ]),
    mc('inference', 'With which statement would the researchers mentioned at the end most likely agree?', [
      ['The link between yawning and empathy has not been proved.', 'They offer another explanation: we may simply notice more of our friends’ yawns.'],
      ['People yawn more often when they are alone.', 'They speak only about friends and strangers.'],
      ['Strangers have less empathy for each other than relatives do.', 'They doubt that empathy is the reason at all.'],
      ['Yawns do not spread between adults.', 'They accept that yawns spread and argue about the reason.'],
    ]),
  ]),
];

const vocabulary = [
  excerpt('y.vocabulary1', 'Life in the Deep Sea', 'Biology', [
    'Sunlight fades quickly in the ocean, and below about a thousand meters there is none at all. Food is scarce at such depths, and animals cannot afford to waste energy. Many fish barely move. They wait for prey to come within reach, and some lure it with a glowing organ that hangs in front of their mouths. Others have elastic stomachs that allow them to swallow animals larger than themselves, a useful trait when the next meal may be weeks away.',
  ], [
    mc('vocabulary', word('scarce', 1), [
      ['in short supply', 'The next meal may be weeks away, so there is little food.'],
      ['difficult to digest', 'The problem is finding food, not digesting it.'],
      ['full of energy', 'The animals must save energy because there is not much food.'],
      ['cold and hard', 'Nothing is said about how the food feels.'],
    ]),
    mc('vocabulary', word('lure', 1), [
      ['attract', 'The glowing organ makes prey come close to the mouth.'],
      ['injure', 'The light does not hurt the prey.'],
      ['follow', 'These fish wait and barely move, so they do not follow anything.'],
      ['confuse', 'The purpose of the light is to bring the prey closer, not to confuse it.'],
    ]),
    mc('vocabulary', word('trait', 1), [
      ['characteristic', 'An elastic stomach is a feature of these fish.'],
      ['treatment', 'The words look alike, but no one is being treated.'],
      ['source of danger', 'The stomach is called useful.'],
      ['meal', 'The meal is what goes into the stomach, not the feature itself.'],
    ]),
  ]),
  excerpt('y.vocabulary2', 'Building with Earth', 'Architecture', [
    'Hundreds of millions of people are thought to live in houses made of earth. The material is abundant, costs almost nothing and keeps rooms cool by day and warm by night. Its main drawback is water: heavy rain can wear away a wall that has no protection.',
    'Traditional builders found ways to deal with this. They set walls on a base of stone and extended the roof well beyond them. In Djenné, in Mali, the inhabitants coat the walls of the great mosque with fresh mud every year. Architects in other countries have recently shown renewed interest in earth, partly because producing cement releases a substantial amount of carbon dioxide.',
  ], [
    mc('vocabulary', word('abundant', 1), [
      ['plentiful', 'Earth can be found everywhere, which is why it costs almost nothing.'],
      ['ancient', 'The sentence is about how easy it is to get, not how old it is.'],
      ['attractive', 'The appearance of the material is not mentioned.'],
      ['flexible', 'The sentence does not describe how it bends.'],
    ]),
    mc('vocabulary', word('drawback', 1), [
      ['disadvantage', 'The next words explain a problem: rain can wear away the wall.'],
      ['requirement', 'Water damages the wall. It is not presented as something needed.'],
      ['source', 'Water is not where the earth comes from.'],
      ['benefit', 'The benefits are listed in the sentence before.'],
    ]),
    mc('vocabulary', word('coat', 2), [
      ['cover', 'They put a layer of fresh mud on the walls.'],
      ['paint a picture on', 'They use plain mud, and no pictures are mentioned.'],
      ['measure', 'They repair the walls. They do not measure them.'],
      ['replace', 'The walls stay. Only the outer layer is new.'],
    ]),
    mc('vocabulary', word('substantial', 2), [
      ['large', 'The large amount of carbon dioxide is a reason to use less cement.'],
      ['harmless', 'Carbon dioxide is given as a reason to avoid cement.'],
      ['exact', 'No exact number is given.'],
      ['necessary', 'The gas is released by the process. It is not needed for anything.'],
    ]),
  ]),
  excerpt('y.vocabulary3', 'The Trouble with Eyewitnesses', 'Psychology', [
    'People tend to trust a witness who describes an event with confidence. Memory, however, is not a recording. Each time we recall an event, we reconstruct it, and new information can slip in. In a classic study from 1974, participants watched films of car accidents. Those who were asked how fast the cars were going when they “smashed” into each other gave higher estimates than those who heard the word “hit.” A week later, they were also more likely to report broken glass, although none had appeared in the film. The subtle change in the question seemed to have altered the memory itself.',
  ], [
    mc('vocabulary', word('reconstruct', 1), [
      ['put together again', 'A memory is built anew each time, and this is how new information can get in.'],
      ['write down', 'Nothing is written. It happens in the mind.'],
      ['forget', 'The event is remembered, but not exactly.'],
      ['explain to others', 'Recalling an event does not have to involve other people.'],
    ]),
    mc('vocabulary', word('subtle', 1), [
      ['slight', 'Only one word in the question was different.'],
      ['sudden', 'The size of the change is described, not its speed.'],
      ['dishonest', 'The question was part of an experiment. It is not called dishonest.'],
      ['obvious', 'The opposite is meant: the participants hardly noticed it.'],
    ]),
    mc('vocabulary', word('altered', 1), [
      ['changed', 'The participants now remembered glass that had not been there.'],
      ['erased', 'The memory was still there, but it was different.'],
      ['strengthened', 'The memory became less correct, not stronger.'],
      ['proved', 'The false memory was not shown to be true.'],
    ]),
  ]),
];

const purpose = [
  excerpt('y.purpose1', 'Slime That Finds the Way', 'Biology', [
    'Slime molds have no brain, yet they can solve surprisingly difficult problems. In search of food, a slime mold spreads out in all directions and then withdraws from the paths that lead nowhere. What remains is an efficient network between the sources of food. In 2010, researchers in Japan placed oat flakes on a surface in the pattern of the cities around Tokyo. Within about a day, the organism had connected them in a design that resembled the region’s rail system. Engineers had needed decades to develop the original.',
  ], [
    mc('purpose', 'Why does the author mention the rail system around Tokyo?', [
      ['To show how good the network of a slime mold can be', 'The slime mold produced a design similar to one planned by engineers.'],
      ['To explain how slime molds spread to other countries', 'The map of cities was made with oat flakes in a laboratory.'],
      ['To suggest that the railway was badly planned', 'The comparison praises the slime mold. It does not criticize the railway.'],
      ['To describe the place where the slime mold was discovered', 'The passage does not say where slime molds were discovered.'],
    ]),
    mc('purpose', 'Why does the author say that engineers needed decades?', [
      ['To emphasize the speed of the slime mold', 'It had done something similar within about a day.'],
      ['To criticize the methods of the researchers', 'The engineers and the researchers are different people, and neither group is criticized.'],
      ['To explain why the experiment was repeated', 'No repetition is mentioned.'],
      ['To give the age of the railway system', 'The point is the contrast with one day, not the age of the railway.'],
    ]),
  ]),
  excerpt('y.purpose2', 'The Smell of Rain', 'Earth science', [
    'Many people enjoy the smell that rises from the ground when rain falls after a dry period. Two Australian scientists named it petrichor in 1964. Part of it comes from oils that plants release in dry weather, and part from geosmin, a substance made by bacteria in the soil. The human nose is extraordinarily sensitive to geosmin. We can detect a few drops of it in an Olympic swimming pool. Some researchers believe that this ability once helped our ancestors to find water. Camels in the desert may use it in the same way.',
  ], [
    mc('purpose', 'Why does the author mention an Olympic swimming pool?', [
      ['To illustrate how little geosmin people are able to smell', 'A few drops in such a large amount of water are enough.'],
      ['To give an example of a place where geosmin is produced', 'It is made by bacteria in the soil.'],
      ['To explain why swimming pools have a strong smell', 'The pool is only used to help the reader imagine an amount.'],
      ['To compare rain with the kind of water that athletes swim in', 'The kinds of water are not compared.'],
    ]),
    mc('purpose', 'Why does the author mention camels?', [
      ['To support the idea that the smell can lead to water', 'Camels may use the smell in the same way as our ancestors.'],
      ['To show that animals dislike the smell of geosmin', 'If they use it to find water, they do not avoid it.'],
      ['To prove that petrichor is strongest in the desert', 'The strength of the smell in different places is not discussed.'],
      ['To contrast animals with plants that release oils', 'The camels are compared with people, not with plants.'],
    ]),
  ]),
  excerpt('y.purpose3', 'Learning by Teaching', 'Education', [
    'Students who prepare to teach a text often remember it better than those who prepare for a test, even if they never give the lesson. The expectation alone seems to change how they read: they look for the main points and arrange them in a sensible order.',
    'The effect is not unlimited. When students simply read their notes aloud to others, the benefit is small. Explaining is what counts, because it exposes the gaps in one’s own knowledge. Programmers have a playful version of this method. When a program does not work, they describe it line by line to a rubber duck on the desk, and frequently discover the mistake before they reach the end.',
  ], [
    mc('purpose', 'Why does the author mention students who read their notes aloud?', [
      ['To show that not every form of teaching is equally useful', 'With reading aloud, the benefit is small. Explaining is what counts.'],
      ['To recommend a method for students who are preparing for a test', 'The method is described as having little benefit.'],
      ['To explain why some students are afraid of giving lessons', 'Fear is not mentioned.'],
      ['To describe how the text was chosen for the study', 'The choice of a text is not discussed.'],
    ]),
    mc('purpose', 'Why does the author mention a rubber duck?', [
      ['To show that explaining helps even without a real listener', 'A duck cannot answer, and yet programmers find their mistakes.'],
      ['To argue that programmers should work in groups', 'The duck takes the place of another person.'],
      ['To suggest that toys on a desk can make people more creative', 'The benefit comes from explaining, not from the toy.'],
      ['To give an example of a mistake in a program', 'The duck is used to find mistakes. It is not one of them.'],
    ]),
  ]),
];

const mainIdea = [
  excerpt('y.main1', 'Why Did I Come In Here?', 'Psychology', [
    'Almost everyone has walked into a room and forgotten why. Some experiments suggest that this is more than a coincidence. In them, people who carried objects through a doorway were more likely to forget what they were carrying than people who walked the same distance inside a single room.',
    'One explanation is that the mind divides experience into separate events. A doorway marks the end of one event and the start of the next, and information from the earlier one becomes harder to reach. In daily life, this is usually an advantage, since what mattered in the last room is often not needed in the new one.',
  ], [
    mc('main-idea', 'What is the passage mainly about?', [
      ['How moving to a new room affects memory', 'Both paragraphs are about forgetting after a doorway: first the evidence, then the reason.'],
      ['How to remember the objects that one is carrying', 'The passage gives no advice for remembering things.'],
      ['Why some rooms are easier to remember than others', 'Different rooms are not compared.'],
      ['Why experiments on memory take place in large buildings', 'The place of the experiments is not the topic.'],
    ]),
  ]),
  excerpt('y.main2', 'Ice as a Luxury', 'Economic history', [
    'In 1806, Frederic Tudor of Boston sent a ship full of ice from a frozen pond to the Caribbean island of Martinique. Much of it melted, buyers did not know how to keep the rest, and he lost a great deal of money. Many people laughed at him.',
    'Tudor did not give up. He learned to pack the blocks in sawdust, built well-insulated storehouses in warm ports, and even gave ice away so that people would get used to cold drinks. By the 1830s, his ships were carrying ice as far as India, and in time he became a wealthy man.',
  ], [
    mc('main-idea', 'Which of the following best states the main idea of the passage?', [
      ['Tudor turned a failed idea into a successful business.', 'The first paragraph describes the failure, and the second how he overcame it.'],
      ['Tudor’s first voyage failed because the ice melted.', 'This is only the first half of the story. The second paragraph is about his success.'],
      ['Good packing kept ice from melting on long voyages.', 'Sawdust is one of several things that helped him, so this is too narrow.'],
      ['Cold drinks became popular in warm countries in the 1830s.', 'Cold drinks are only a detail in the story of the business.'],
    ]),
  ]),
  excerpt('y.main3', 'Why Do Some Leaves Turn Red?', 'Biology', [
    'Scientists once thought that the red color of fall leaves had no function. Unlike yellow, which is present all summer but becomes visible only when the green fades, red has to be produced, and this costs the tree energy just before winter. Why would a tree do that?',
    'Several answers have been proposed. The red substance may protect the leaf from strong light while the tree takes back valuable nutrients. It may also warn insects that the tree is well defended. Some trees could benefit in both ways, and the matter is far from settled.',
  ], [
    mc('main-idea', 'What is the main purpose of the passage?', [
      ['To present possible reasons for the red color of leaves', 'The first paragraph asks the question, and the second gives several answers.'],
      ['To describe how trees survive in very cold winters', 'Winter is mentioned only because energy is important at that time.'],
      ['To prove that insects avoid trees with red leaves', 'This is one of the proposals, and the matter is not settled.'],
      ['To explain why some leaves turn yellow in the fall instead of red', 'Yellow is mentioned only as a contrast.'],
    ]),
  ]),
  daily('y.main4', 'Email from a landlord', {
    kind: 'email',
    fields: [['To', 'All residents'], ['From', 'Harbor Street Apartments'], ['Subject', 'Laundry room']],
    body: [
      'Dear residents,',
      'Over the past month, many of you have told us that the washing machines are often full of clothes that nobody picks up. We understand how annoying this is.',
      'From Monday, you will be able to reserve a machine on our website for up to 90 minutes. Clothes that are still in a machine 15 minutes after the reserved time will be placed in a basket on the table.',
      'Thank you for your patience,',
      'Harbor Street Apartments',
    ],
  }, [
    mc('purpose', 'What is the main purpose of the email?', [
      ['To announce a new way to use the laundry room', 'Residents can reserve a machine from Monday. This is the news in the email.'],
      ['To complain about a resident who leaves clothes in a machine', 'The problem is the reason for the change. No single person is blamed.'],
      ['To apologize for washing machines that do not work', 'The machines work. They are full of clothes.'],
      ['To ask residents what they think about the laundry room', 'Residents have already given their opinion.'],
    ]),
  ]),
  daily('y.main5', 'Post from a bakery', {
    kind: 'post',
    author: 'Corner Street Bakery',
    body: [
      'Ten years ago, we sold our first loaf of bread from a tiny kitchen. Today there are twelve of us, and we still bake everything by hand.',
      'To celebrate, we are giving a free cinnamon roll to everyone who visits us this Saturday between 8 and 11 a.m. No purchase is necessary. Come early, meet the bakers, and tell us which bread you would like to see on our shelves next year!',
    ],
  }, [
    mc('purpose', 'What is the main purpose of the post?', [
      ['To invite people to an anniversary event', 'The bakery is celebrating ten years and invites everyone to come this Saturday.'],
      ['To advertise jobs for new bakers', 'Twelve people work there, but no job is offered.'],
      ['To announce that the bakery has moved to a new place', 'It began in a tiny kitchen. No move is announced now.'],
      ['To explain how cinnamon rolls are made', 'The rolls are a gift. The recipe is not given.'],
    ]),
  ]),
];

const negative = [
  excerpt('y.negative1', 'Two Lives in One', 'Biology', [
    'A lichen looks like a simple plant, but it is a partnership. A fungus provides the structure and holds water, while algae or bacteria living inside it use sunlight to make food. Together they can settle where few other organisms survive: on bare rock, in deserts and in the Antarctic. Most lichens grow extremely slowly, some by less than a millimeter a year. Because they take in substances directly from the air, many kinds disappear when the air is polluted, and scientists use them to judge its quality. In the far north, reindeer depend on them as winter food.',
  ], [
    mc('negative', 'According to the passage, all of the following are true of lichens EXCEPT', [
      ['They grow quickly after rain.', 'Most of them grow extremely slowly, and rain is not mentioned.'],
      ['They consist of more than one organism.', 'A lichen is a partnership of a fungus with algae or bacteria.'],
      ['They can live in very cold places.', 'They can settle in the Antarctic.'],
      ['They are eaten by some animals.', 'Reindeer depend on them in winter.'],
    ]),
    mc('negative', 'Which of the following is NOT mentioned as something that the fungus or its partner does?', [
      ['It breaks down rock.', 'Lichens live on bare rock, but the passage does not say that they break it down.'],
      ['It produces food from sunlight.', 'This is what the algae or bacteria do.'],
      ['It stores water.', 'The fungus holds water.'],
      ['It gives the lichen its structure.', 'The fungus provides the structure.'],
    ]),
  ]),
  excerpt('y.negative2', 'The Printed Newspaper', 'History', [
    'The first weekly newspapers appeared in Europe in the early seventeenth century. They were small, had no headlines, and reported mostly on wars and trade in foreign countries. Local news was rare, partly because readers already knew it and partly because printers feared trouble with the authorities.',
    'In the 1830s, faster, steam-powered presses and income from advertising made it possible to sell a paper in New York for a single cent. These “penny papers” reached workers as well as merchants. They printed stories about crime and daily life, and boys sold them in the streets.',
  ], [
    mc('negative', 'According to paragraph 1, all of the following are true of early newspapers EXCEPT', [
      ['They reported mainly on local events.', 'Local news was rare. They reported mostly on foreign countries.'],
      ['They came out once a week.', 'They are called weekly newspapers.'],
      ['They were printed without headlines.', 'The paragraph says that they had no headlines.'],
      ['They contained news about trade.', 'They reported mostly on wars and trade.'],
    ]),
    mc('negative', 'All of the following helped the penny papers to succeed EXCEPT', [
      ['support from the authorities', 'The authorities are mentioned only in paragraph 1, as a possible source of trouble.'],
      ['faster printing machines', 'Faster, steam-powered presses made the low price possible.'],
      ['money from advertisements', 'Income from advertising made the low price possible.'],
      ['topics close to the lives of readers', 'They printed stories about crime and daily life.'],
    ]),
  ]),
  daily('y.negative3', 'Notice from a sports center', {
    kind: 'notice',
    heading: 'Riverside Sports Center: Summer Pass',
    body: [
      'Our Summer Pass is valid from June 1 to August 31 and costs $60. It includes the swimming pool, the gym and all outdoor tennis courts. Rackets and towels can be borrowed at the front desk at no extra charge.',
      'Classes such as yoga must be booked and paid for separately. Bring a photo when you pick up your pass. Children under 12 must be with an adult at all times.',
    ],
  }, [
    mc('negative', 'What is NOT included in the price of the Summer Pass?', [
      ['Yoga lessons', 'Classes such as yoga must be paid for separately.'],
      ['The use of a towel', 'Towels can be borrowed at no extra charge.'],
      ['Tennis outdoors', 'The pass includes all outdoor tennis courts.'],
      ['The swimming pool', 'The pool is the first thing in the list.'],
    ]),
    mc('negative', 'What does the notice NOT say about the pass?', [
      ['It can be extended until September.', 'It is valid until August 31, and no longer period is offered.'],
      ['It is sold for $60.', 'The price is given in the first sentence.'],
      ['A photo is needed to get it.', 'People should bring a photo when they pick up the pass.'],
      ['It can be used from the first day of June.', 'It is valid from June 1.'],
    ]),
  ]),
];

const relationship = [
  excerpt('y.relationship1', 'Sleeping on a Problem', 'Psychology', [
    'People are often advised to “sleep on” a difficult decision. For a long time, there was little evidence that this helps. In one study, however, participants who slept between two sessions were more than twice as likely to discover a hidden shortcut in a number task as those who had stayed awake.',
    'Later studies have not always found the same benefit. The results seem to depend on the kind of problem. Sleep appears to help when the solution requires a new way of looking at familiar material, and much less when it requires a series of calculations.',
  ], [
    mc('relationship', 'What is the relationship between paragraphs 1 and 2?', [
      ['Paragraph 2 limits a finding that is presented in paragraph 1.', 'Paragraph 1 reports a benefit, and paragraph 2 says that it depends on the kind of problem.'],
      ['Paragraph 2 describes the method of the study in paragraph 1.', 'Paragraph 2 is about later studies.'],
      ['Paragraph 2 gives advice based on the study in paragraph 1.', 'The advice is in the first sentence of paragraph 1.'],
      ['Paragraph 2 proves that the study in paragraph 1 was false.', 'The benefit was not always found again, but sleep still appears to help in some cases.'],
    ]),
    mc('relationship', 'According to the passage, how do the two kinds of problems differ?', [
      ['Only one of them seems to become clearly easier after sleep.', 'Sleep helps with a new way of looking at things and much less with calculations.'],
      ['Only one of them can be examined in a scientific study of sleep.', 'Both kinds are mentioned as part of the results.'],
      ['One takes more time to solve than the other.', 'The time needed is not compared.'],
      ['One is more common in daily life than the other.', 'How common they are is not discussed.'],
    ]),
  ]),
  excerpt('y.relationship2', 'Lead in Roman Pipes', 'History of science', [
    'The Romans carried water into their houses through pipes made of lead, a poisonous metal. In the twentieth century, some writers claimed that lead poisoning had weakened the ruling class and even brought down the empire.',
    'Recent research has made this unlikely. Minerals in the water formed a hard layer inside the pipes, which kept most of the lead away from the water. In addition, the water flowed continuously and spent little time in contact with the metal. Analysis of mud from the ancient harbor of Rome shows that tap water did contain more lead than spring water, but probably not enough to do serious harm.',
  ], [
    mc('relationship', 'What is the relationship between paragraphs 1 and 2?', [
      ['Paragraph 2 presents evidence against a claim in paragraph 1.', 'Paragraph 1 reports the claim about the empire, and paragraph 2 explains why it is unlikely.'],
      ['Paragraph 2 gives examples of the effects described in paragraph 1.', 'Paragraph 2 says that serious effects were improbable.'],
      ['Paragraph 2 explains how the problem in paragraph 1 was solved by the Romans.', 'The Romans did not solve it. The layer formed naturally.'],
      ['Paragraph 2 describes events that led to the situation in paragraph 1.', 'It describes modern research, not earlier events.'],
    ]),
    mc('relationship', 'How did the minerals in the water affect the amount of lead in it?', [
      ['They reduced it by covering the inside of the pipes.', 'The hard layer kept most of the lead away from the water.'],
      ['They increased it by slowly damaging the metal.', 'They protected the water from the metal.'],
      ['They reduced it by making the water flow faster.', 'The constant flow is a second and separate reason.'],
      ['They had no effect until the water reached the harbor.', 'The layer was inside the pipes, long before the harbor.'],
    ]),
  ]),
  excerpt('y.relationship3', 'Noise and Birdsong', 'Environmental science', [
    'Birds in cities have to compete with traffic. The noise of engines is mostly low, and it hides the lower notes of a song. A male that cannot be heard may fail to attract a partner or defend his territory.',
    'Many species have adjusted. In several European cities, great tits sing at a higher pitch than members of the same species in nearby forests. European robins in noisy districts often sing at night, when the streets are quieter. During the lockdowns of 2020, when traffic almost stopped, sparrows in San Francisco sang more softly, yet their songs could be heard farther away because there was less noise.',
  ], [
    mc('relationship', 'What is the relationship between paragraphs 1 and 2?', [
      ['Paragraph 2 shows how birds respond to the problem in paragraph 1.', 'Paragraph 1 explains the problem of noise, and paragraph 2 gives examples of adjustment.'],
      ['Paragraph 2 explains the cause of the problem in paragraph 1.', 'The cause, low engine noise, is already given in paragraph 1.'],
      ['Paragraph 2 questions whether the problem in paragraph 1 is real.', 'The examples support the idea that noise matters.'],
      ['Paragraph 2 describes a different problem from the one in paragraph 1.', 'Both paragraphs are about singing in noisy cities.'],
    ]),
    mc('relationship', 'How did the lack of traffic in 2020 affect the sparrows in San Francisco?', [
      ['They could be heard over a greater distance.', 'Their songs could be heard farther away because there was less noise.'],
      ['They began to sing louder than before.', 'They sang more softly.'],
      ['They moved from the city into nearby forests.', 'Forests are mentioned in connection with great tits, and nobody moved.'],
      ['They started to sing mainly at night.', 'Singing at night is the example of the robins.'],
    ]),
  ]),
];

const wrongPlace = (A, B, C, D) => ({ A, B, C, D });
const insertion = [
  excerpt('y.insert1', 'The Zipper', 'History of technology', [
    'The modern zipper was developed by Gideon Sundback, an engineer who had moved from Sweden to the United States. He finished his design in 1913. [A] Clothing makers showed little interest at first. [B] It was used mainly on boots and tobacco pouches. [C] Only in the 1930s, when it appeared on children’s clothes and men’s pants, did it become common. [D]',
  ], [
    insert('They considered it expensive and doubted that it would be strong enough.', wrongPlace(
      'Only Sundback has been mentioned so far, so “they” has nothing to refer to.',
      '“They” refers to the clothing makers, and the sentence explains why they showed little interest.',
      'The sentence before is about boots and pouches, which cannot doubt anything.',
      'By this time the zipper was common, so a doubt about it comes too late.',
    ), 'B'),
  ]),
  excerpt('y.insert2', 'Seeds That Travel', 'Biology', [
    'A plant cannot walk, but its seeds can cover great distances. Some are so light that the wind carries them for kilometers. [A] Others have small hooks that catch in the fur of passing animals. [B] The coconut takes yet another route. [C] Its thick husk keeps it afloat, and the seed can survive in salt water for months before it reaches a beach. [D]',
  ], [
    insert('Dandelions, for example, produce seeds with tiny parachutes of fine hair.', wrongPlace(
      'The parachutes are an example of seeds that the wind carries, which is the point of the sentence before.',
      'The sentence before is about hooks and fur, and a parachute is not an example of that.',
      'This would separate the coconut from the sentence that describes its route.',
      'The sentence before is about the sea, and tiny parachutes are not an example of floating.',
    ), 'A'),
  ]),
  excerpt('y.insert3', 'Tired of Deciding', 'Psychology', [
    'Every day, people make hundreds of choices, from what to wear to which message to answer first. [A] Some psychologists believe that each decision uses up a little mental energy. [B] As a result, the quality of our choices may fall toward the end of the day. [C] Other researchers have repeated some of the original experiments and found a much weaker effect. [D] Making important decisions in the morning may still be a sensible habit.',
  ], [
    insert('Not everyone accepts this view, however.', wrongPlace(
      'No view has been presented yet. The first sentence only states a fact.',
      'This would come between the idea and its result, which begins with “As a result”.',
      '“This view” is the idea that decisions tire us, and the next sentence describes researchers who found a weaker effect.',
      'The doubts have already been described in the sentence before, so the sentence comes too late.',
    ), 'C'),
  ]),
  excerpt('y.insert4', 'Tulip Fever', 'Economic history', [
    '[A] In the 1630s, tulips became a fashion among wealthy people in the Netherlands. [B] Rare kinds with striped petals were especially popular. [C] Prices rose quickly, and some buyers hoped to sell their bulbs for a profit within days. [D] In February 1637, buyers suddenly stayed away from an auction in Haarlem. Prices collapsed, although historians now think that few people were actually ruined.',
  ], [
    insert('This trade could not last.', wrongPlace(
      'A text cannot begin with “this trade” before any trade has been described.',
      'The sentence before describes a fashion. No trade has been mentioned yet.',
      'The sentence before is about the popularity of striped petals, not about buying and selling.',
      '“This trade” refers to buying and selling for a quick profit, and the next sentence tells how it ended.',
    ), 'D'),
  ]),
  excerpt('y.insert5', 'Hot Water Under the Sea', 'Earth science', [
    '[A] In 1977, scientists exploring the Pacific in a small submarine discovered springs of hot water on the ocean floor. [B] The water, heated by rock deep in the Earth, was full of minerals. [C] What surprised them most was the life around the springs. [D] Since no sunlight reaches this depth, plants cannot grow there. The animals depend instead on bacteria that get energy from chemicals in the water.',
  ], [
    insert('Giant worms, white crabs and mussels lived close together.', wrongPlace(
      'The place has not been introduced yet, so the reader would not know where the animals lived.',
      'The next sentence begins with “The water”, which continues the first sentence. The animals would interrupt it.',
      'The animals would come before the author announces the surprising life.',
      'It gives examples of the life around the springs, which the sentence before has just announced.',
    ), 'D'),
  ]),
  excerpt('y.insert6', 'Maps of the Underground', 'Design', [
    'Early maps of the London Underground showed the lines as they really ran. [A] In the center, the stations were crowded together, while the outer ones were far apart. [B] In 1931, Harry Beck, who drew electrical plans, suggested a different approach. [C] He used only straight lines and placed the stations at similar distances. [D] The managers feared that passengers would be confused, but the public loved it, and cities all over the world have copied the idea.',
  ], [
    insert('As a result, the names in the middle were almost impossible to read.', wrongPlace(
      'Nothing has been said yet about why the names should be hard to read.',
      'It is the result of the crowded stations in the center, described in the sentence before.',
      'The sentence before introduces Beck’s suggestion, which did not make names hard to read.',
      'Beck’s equal distances made the map easier to read, so this result would not follow.',
    ), 'B'),
  ]),
];

const emails = [
  daily('y.email1', 'Email about a delivery', {
    kind: 'email',
    fields: [['To', 'Nora Lindqvist'], ['From', 'Oakwood Furniture'], ['Subject', 'Your order 4471']],
    body: [
      'Dear Ms. Lindqvist,',
      'Your bookcase will be delivered on Thursday, March 20, between 1 and 5 p.m. The driver will call you 30 minutes before arriving.',
      'The two chairs from the same order are not in stock yet. We expect them in the first week of April and will send them separately. You will not be charged for the second delivery.',
      'Oakwood Furniture',
    ],
  }, [
    mc('detail', 'What will arrive on March 20?', [
      ['A bookcase', 'The bookcase will be delivered on that day.'],
      ['Two chairs', 'The chairs are expected in April.'],
      ['A bookcase and two chairs', 'The chairs will be sent separately, later.'],
      ['A bill for the delivery', 'No bill is mentioned, and the second delivery is free.'],
    ]),
    mc('inference', 'What does the email suggest about Oakwood Furniture?', [
      ['It usually charges for deliveries.', 'It says that she will not be charged for the second one, which would be unnecessary if all deliveries were free.'],
      ['It no longer produces the two chairs.', 'The chairs are expected in the first week of April.'],
      ['It delivers only on Thursdays.', 'Thursday is the day of this one delivery.'],
      ['It has lost part of the order.', 'The chairs are not in stock yet. They are not lost.'],
    ]),
  ]),
  daily('y.email2', 'Email about a study group', {
    kind: 'email',
    fields: [['To', 'Biology 210 students'], ['From', 'Dr. Helen Marsh'], ['Subject', 'Review sessions before the final exam']],
    body: [
      'Dear students,',
      'Our final exam is on Monday, December 15. To help you prepare, my assistant Kofi will lead two review sessions in Room 118, on December 9 and December 11, both at 6 p.m. The two sessions will cover the same material, so there is no need to attend both.',
      'Kofi will not give a lecture. He will answer your questions, so please send them to him by the evening before the session that you plan to attend. His address is on the course website.',
      'I will be at a conference until December 12 and will answer emails more slowly than usual. For anything urgent, please contact the department office.',
      'Good luck,',
      'Dr. Marsh',
    ],
  }, [
    mc('purpose', 'Why did Dr. Marsh write the email?', [
      ['To give information about help before an exam', 'The email explains when and how the review sessions will take place.'],
      ['To change the date of the final exam', 'The date is only repeated.'],
      ['To invite students to a conference', 'Dr. Marsh is going to the conference. The students are not invited.'],
      ['To introduce Kofi as the new teacher of the course', 'Kofi is the assistant. He leads only the two sessions.'],
    ]),
    mc('detail', 'What should a student who wants to attend on December 11 do?', [
      ['Send questions to Kofi by December 10', 'Questions should be sent by the evening before the session.'],
      ['Go to the session on December 9 first', 'Both sessions cover the same material, and one is enough.'],
      ['Tell the department office about it', 'The office is for urgent matters.'],
      ['Read the notes of Kofi’s lecture', 'Kofi will not give a lecture.'],
    ]),
    mc('inference', 'What can be inferred about Dr. Marsh?', [
      ['She will not be at the review sessions.', 'She is at a conference until December 12, and the sessions are on December 9 and 11.'],
      ['She will not read any emails before the exam.', 'She will answer more slowly, but she will answer.'],
      ['She teaches her course in Room 118.', 'This is the room of the review sessions. The usual room is not mentioned.'],
      ['She wrote the exam together with Kofi.', 'Nothing is said about who wrote the exam.'],
    ]),
  ]),
  daily('y.email3', 'Email about a job interview', {
    kind: 'email',
    fields: [['To', 'Samuel Ortiz'], ['From', 'Brightwater Aquarium'], ['Subject', 'Your application']],
    body: [
      'Dear Mr. Ortiz,',
      'Thank you for applying for the position of weekend guide. We were impressed by your experience with school groups and would like to meet you on Tuesday, April 8, at 10 a.m.',
      'The interview has two parts. First, you will talk with me for about 20 minutes. After that, we will ask you to present one of our tanks to a small group of employees, as if they were visitors. You may choose the tank yourself, and a free ticket is attached so that you can visit us and prepare.',
      'If you cannot come on April 8, please call me at 555-0142 by Friday.',
      'Sincerely,',
      'Alice Tan, Visitor Services',
    ],
  }, [
    mc('detail', 'What will Mr. Ortiz do in the second part of the interview?', [
      ['Give a short presentation', 'He will present one of the tanks to a small group.'],
      ['Lead a real school group', 'The listeners are employees who act as visitors.'],
      ['Clean one of the tanks', 'He will talk about a tank, not clean it.'],
      ['Answer questions from Ms. Tan', 'The talk with Ms. Tan is the first part.'],
    ]),
    mc('detail', 'Why did Ms. Tan attach a ticket?', [
      ['So that he can prepare for the interview', 'With the free ticket, he can visit the aquarium and choose a tank.'],
      ['So that he can bring a school group with him', 'The ticket is for him, before the interview.'],
      ['Because he has been given the job', 'The interview has not taken place yet.'],
      ['Because all employees get free tickets', 'He is not an employee, and such a rule is not mentioned.'],
    ]),
    mc('inference', 'What can be inferred about Mr. Ortiz?', [
      ['He has worked with children before.', 'Ms. Tan mentions his experience with school groups.'],
      ['He already works at the aquarium.', 'He is applying for a position there.'],
      ['He is not free on the morning of April 8.', 'He should call only if he cannot come. We do not know his answer.'],
      ['He has met Ms. Tan several times.', 'She would like to meet him, which suggests the first time.'],
    ]),
  ]),
];

const notices = [
  daily('y.notice1', 'Notice in a laboratory', {
    kind: 'notice',
    heading: 'Laboratory 3: Before You Start',
    body: [
      'Wear a lab coat and safety glasses at all times. Coats are on the hooks behind the door. Glasses must be cleaned after use and put back in the blue box.',
      'Food and drinks are not allowed, not even in closed bottles. If something breaks, do not pick up the glass yourself. Tell a staff member.',
    ],
  }, [
    mc('detail', 'What should a student do after breaking a glass bottle?', [
      ['Inform an employee', 'The notice says to tell a staff member.'],
      ['Put the pieces in the blue box', 'The blue box is for safety glasses.'],
      ['Clean the floor carefully', 'Students should not pick up the glass themselves.'],
      ['Leave the laboratory at once', 'Leaving is not mentioned.'],
    ]),
    mc('inference', 'What is suggested about the safety glasses?', [
      ['They are shared by many people.', 'They have to be cleaned after use and put back for the next person.'],
      ['They have to be bought by the students.', 'They are kept in a box in the laboratory.'],
      ['They are needed only for some experiments.', 'They must be worn at all times.'],
      ['They are kept behind the door.', 'The coats are behind the door. The glasses are in the blue box.'],
    ]),
  ]),
  daily('y.notice2', 'Notice about a photo contest', {
    kind: 'notice',
    heading: 'Photo Contest: My City at Night',
    body: [
      'The Riverton Museum invites everyone who lives in the city to take part in this year’s photo contest. Send up to three photos, taken after sunset and not published before, to the address on our website by October 31. Pictures taken with a phone are welcome, but pictures changed or created by a computer program will not be accepted.',
      'A jury of three photographers will choose twenty pictures, which will be shown in the museum from November 20. Visitors will then vote for the winner. The prize is a weekend course with the photographer Lena Brandt. Entry is free, and people under 16 need the permission of a parent.',
    ],
  }, [
    mc('negative', 'Which photo would NOT be accepted?', [
      ['One that has already appeared in a magazine', 'The photos must not have been published before.'],
      ['One that was taken with a phone', 'Pictures taken with a phone are welcome.'],
      ['One that shows a street at midnight', 'Midnight is after sunset, so the picture fits the topic.'],
      ['One that was taken by a 15-year-old with permission', 'People under 16 can take part with the permission of a parent.'],
    ]),
    mc('detail', 'Who will decide which photo wins the prize?', [
      ['The visitors to the museum', 'Visitors vote for the winner after the pictures are shown.'],
      ['The three photographers', 'The jury chooses the twenty pictures, but not the winner.'],
      ['The director of the museum', 'No director is mentioned.'],
      ['The photographer Lena Brandt', 'She teaches the course that is the prize.'],
    ]),
    mc('inference', 'What can be inferred about the contest?', [
      ['It has taken place before.', 'It is called this year’s contest, which suggests that there were earlier ones.'],
      ['It is only for professional photographers.', 'Everyone who lives in the city can take part.'],
      ['It ends on the day when the exhibition opens.', 'Visitors vote after the opening, so it ends later.'],
      ['It costs more for people who live outside the city.', 'Entry is free, and only people who live in the city are invited.'],
    ]),
  ]),
  daily('y.notice3', 'Post about a lost cat', {
    kind: 'post',
    author: 'Dana Whitfield',
    body: [
      'Has anyone seen Biscuit? He is a large orange cat with one white paw, and he has been missing since Sunday evening. He was last seen near the playground on Elm Road. He is friendly with children but afraid of dogs.',
      'If you see him, please do not chase him, as he will only run farther. Take a photo, note the place and send me a message. Many of you have small sheds or garages: could you look inside? Last winter he was locked in one for two days, only three houses from here.',
      'Thank you to everyone who helped us put up posters yesterday!',
    ],
  }, [
    mc('purpose', 'What is the main purpose of the post?', [
      ['To ask neighbors to help find a pet', 'The writer describes the cat and explains how people can help.'],
      ['To warn neighbors about a dangerous animal', 'Biscuit is friendly with children.'],
      ['To find a new home for a cat', 'The writer wants the cat back.'],
      ['To thank people who found a cat', 'The thanks are for the posters. The cat is still missing.'],
    ]),
    mc('detail', 'What should people do if they see Biscuit?', [
      ['Take his picture', 'They should take a photo, note the place and send a message.'],
      ['Catch him quickly', 'They should not chase him.'],
      ['Lock him in a shed', 'They should look inside their sheds. They should not lock him in.'],
      ['Bring him to the playground', 'The playground is the place where he was last seen.'],
    ]),
    mc('inference', 'Why does the writer mention last winter?', [
      ['To show that the cat might be in a building nearby', 'He was once locked in a shed or garage only three houses away, so it could happen again.'],
      ['To explain why the cat is afraid of dogs', 'Dogs are not connected with last winter.'],
      ['To complain about a neighbor who took the cat', 'Nobody is accused. He was locked in, probably by accident.'],
      ['To show that the cat does not like to be outside in winter', 'The weather is not the reason for the example.'],
    ]),
  ]),
];

const chats = [
  daily('y.chat1', 'Text messages about a train', {
    kind: 'chat',
    messages: [
      ['Yusuf', '4:40 p.m.', 'I’m still on the train. We’ve been standing outside Milford for 20 minutes.'],
      ['Ines', '4:41 p.m.', 'Oh no. The movie starts at 5:30.'],
      ['Yusuf', '4:43 p.m.', 'Go in without me. Just leave my ticket at the box office.'],
      ['Ines', '4:45 p.m.', 'I have a better idea. They’re showing it again at 8. I’ll ask if we can change the tickets.'],
      ['Yusuf', '4:52 p.m.', 'We’re moving! But 8 sounds safer. Dinner first?'],
      ['Ines', '4:53 p.m.', 'Only if you’re paying. The tickets are changed.'],
    ],
  }, [
    mc('detail', 'Why might Yusuf miss the start of the 5:30 movie?', [
      ['His train has stopped on the way.', 'The train has been standing outside Milford for 20 minutes.'],
      ['He got on the wrong train.', 'The train is the right one, but it is not moving.'],
      ['He forgot his ticket for the movie.', 'Ines has his ticket.'],
      ['He had to finish his dinner.', 'Dinner is a plan for later.'],
    ]),
    mc('inference', 'What does Yusuf mean when he writes “8 sounds safer”?', [
      ['He does not want to risk missing the start of the movie.', 'The train is moving, but he might still not arrive by 5:30.'],
      ['He thinks that the streets are dangerous in the afternoon.', 'He is talking about time, not about danger.'],
      ['He would like to take a different train.', 'His train is moving again, and he stays on it.'],
      ['He believes that the earlier movie is too exciting.', 'It is the same movie at both times.'],
    ]),
    mc('inference', 'What will Yusuf and Ines probably do next?', [
      ['Have a meal together', 'Yusuf suggests dinner first, and Ines agrees if he pays.'],
      ['Buy two new tickets', 'Ines has already changed the tickets.'],
      ['Watch the movie at 5:30', 'They have chosen the later time.'],
      ['Meet at the station in Milford', 'The train only stopped there. No meeting is planned.'],
    ]),
  ]),
  daily('y.chat2', 'Text messages in an office', {
    kind: 'chat',
    messages: [
      ['Grace Obi', '9:15 a.m.', 'Good morning, team. The visitors from Lisbon land at 2 p.m. Who can pick them up?'],
      ['Tomas Reed', '9:18 a.m.', 'I can, if someone else sets up the meeting room.'],
      ['Li Na', '9:20 a.m.', 'I’ll do the room. How many people are coming?'],
      ['Grace Obi', '9:22 a.m.', 'Four. One of them is vegetarian, so please check the lunch order for tomorrow.'],
      ['Li Na', '9:25 a.m.', 'Will do. Tomas, are you taking your own car? Remember the two suitcases each.'],
      ['Tomas Reed', '9:27 a.m.', 'Good point. I’ll ask for the company van.'],
    ],
  }, [
    mc('detail', 'What will Li Na do?', [
      ['Prepare a room for a meeting', 'She writes that she will do the room.'],
      ['Meet the visitors at the airport', 'Tomas will pick them up.'],
      ['Reserve a table at a restaurant', 'She will check a lunch order. No restaurant is mentioned.'],
      ['Order a van for the team', 'Tomas will ask for the van.'],
    ]),
    mc('inference', 'Why does Li Na mention the suitcases?', [
      ['She thinks that Tomas’s car is too small.', 'Four people with two suitcases each need more space, and Tomas then chooses the van.'],
      ['She wants Tomas to buy new suitcases.', 'The suitcases belong to the visitors.'],
      ['She is planning to travel to Lisbon.', 'The visitors are coming from Lisbon. She is not going there.'],
      ['She lost her own luggage on a business trip.', 'Nothing is said about her luggage.'],
    ]),
    mc('inference', 'What can be inferred about the visitors?', [
      ['They will stay for at least two days.', 'They land today, and lunch is ordered for tomorrow.'],
      ['They have visited the company several times.', 'Nothing in the messages shows this.'],
      ['They are all vegetarians.', 'Only one of the four is vegetarian.'],
      ['They will arrive in the morning.', 'They land at 2 p.m.'],
    ]),
  ]),
  daily('y.chat3', 'Text messages about a plant', {
    kind: 'chat',
    messages: [
      ['Ravi', '7:30 p.m.', 'Quick question. Your big plant has yellow leaves. Should I worry?'],
      ['Emma', '7:34 p.m.', 'How often are you watering it?'],
      ['Ravi', '7:35 p.m.', 'Every day, like you said.'],
      ['Emma', '7:36 p.m.', 'Every TEN days, Ravi. Read my note again.'],
      ['Ravi', '7:38 p.m.', 'Oh. That explains the water on the floor.'],
      ['Emma', '7:40 p.m.', 'Move it to the window and don’t touch it until I’m back on Sunday. And enjoy my coffee machine!'],
    ],
  }, [
    mc('inference', 'What is probably the reason for the yellow leaves?', [
      ['The plant has been given too much water.', 'Ravi watered it every day and not every ten days.'],
      ['The plant has been near the window for too long.', 'Emma asks him to move it there now.'],
      ['The plant has not been watered for ten days.', 'Ten days is what Emma’s note says. Ravi did it daily.'],
      ['The plant is much older than the others.', 'Its age is not mentioned.'],
    ]),
    mc('inference', 'What can be inferred about Ravi?', [
      ['He is looking after Emma’s home while she is away.', 'He takes care of her plant and can use her coffee machine until she returns on Sunday.'],
      ['He has bought a plant from Emma.', 'The plant still belongs to Emma, who will be back on Sunday.'],
      ['He works in a store that sells plants and coffee machines.', 'He knows little about plants.'],
      ['He wrote a note for Emma.', 'Emma wrote the note, and he misread it.'],
    ]),
  ]),
];

/** Sets by question type, the most frequent in the official tests first. */
export const TYPE_SETS = [
  set('type-detail', 'Factual detail', '27 of 60', 'detail', 'Find the sentence first, then the answer. The right option says the same thing in other words. An option that repeats words from the text is often attached to the wrong fact.', detail),
  set('type-inference', 'Inference', '9 of 60', 'inference', 'The answer is not written, but one sentence forces it. If you need a second guess to defend an option, it is wrong.', inference),
  set('type-main-idea', 'Main idea and main purpose', '7 of 60', 'main-idea', 'Ask what every paragraph has in common. An option that fits only one sentence is too narrow, and one that adds a new topic is too wide.', mainIdea),
  set('type-vocabulary', 'Vocabulary in context', '6 of 60', 'vocabulary', 'Put each option into the sentence and read on. Every official passage has exactly one of these, so be quick: 20 to 30 seconds.', vocabulary),
  set('type-purpose', 'Why the author mentions something', '5 of 60', 'purpose', 'Read the sentence before the example. The example is there to support, limit or illustrate that sentence.', purpose),
  set('type-negative', 'NOT and EXCEPT', '3 of 60', 'negative', 'Three options are in the text. Find them one by one and cross them out. What is left is the answer.', negative),
  set('type-relationship', 'How paragraphs are connected', '2 of 60', 'relationship', 'Give each paragraph one word: problem, answer, example, limit, evidence. Then compare the words.', relationship),
  set('type-insert', 'Insert a sentence', '1 of 60', 'insert', 'Look at the small words in the sentence, such as this, they, however or for example. The sentence before the gap must give them something to refer to.', insertion),
];

/** Sets by kind of everyday text. */
export const TEXT_SETS = [
  set('text-email', 'Emails', '8 of 12', 'daily', 'Read the subject line and the first two sentences for the purpose. Then look for dates, and for sentences with if, please or because.', emails),
  set('text-notice', 'Notices and posts', '3 of 12', 'daily', 'Look for limits: only, until, except, must. Questions often ask about the one case that is different.', notices),
  set('text-chat', 'Text chains', '1 of 12', 'daily', 'Follow who does what. For a question about what somebody means, read the message just before it.', chats),
];

export const READING_SETS = [...TYPE_SETS, ...TEXT_SETS];
