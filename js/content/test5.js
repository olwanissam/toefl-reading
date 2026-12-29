// Not part of any mock. The mix of questions follows the official ETS practice tests: one vocabulary
// question for each academic passage, more questions on facts, and mostly emails as daily life texts.
import { daily, insert, mc, passage, words } from './build.js';

const chocolate = words('t5.w1', 'Chocolate',
  `Chocolate is made from the seeds of a tree that grows in hot, wet regions. Ancient peoples of Central America drank it long before Europeans arrived, usually without sugar and often with hot spices. In the sixteenth century, Spanish travelers brought the seeds home, and people began to add sugar. For a long time, chocolate was a luxury drink for the rich. Solid bars became common only in the nineteenth century, when new machines made production faster and much cheaper.`,
  [
    'Groups with their own culture. With this meaning, the word can take a plural -s.',
    'The part of America between north and south. The adjective from “center” loses an e.',
    'The past tense of “drink”.',
    'It goes with “before” and means a great amount of time.',
    'People from Europe, in the plural: Europe + ans.',
    'An adverb of frequency: usual + ly, so there is a double l.',
    'The sweet substance that was missing from the drink.',
    'An adverb of frequency that means many times. The t is usually silent.',
    'Here it describes a strong taste that burns the mouth.',
    'The preposition used with a century.',
  ]);

const penguins = words('t5.w2', 'Emperor penguins',
  `Emperor penguins raise their young during the coldest months of the Antarctic year. After the female lays a single egg, the male holds it on his feet under a warm fold of skin. He eats nothing for about two months while she hunts at sea. To save heat, the males stand close together in large groups and slowly change places, so that each bird spends some time in the middle. The female returns with food soon after the chick is born.`,
  [
    'The definite article: one particular bird of each pair.',
    'Birds do this with eggs. The subject is singular, so the verb ends in -s.',
    'Only one. It ends in -gle.',
    'The definite article again, now for the other parent.',
    'Keeps in place. The subject is singular, so the verb ends in -s.',
    'A preposition: the egg rests there.',
    'The plural of “foot”.',
    'The article before a singular noun that is mentioned for the first time.',
    'The skin is folded over the egg: this small word links “fold” and “skin”.',
    'A subject pronoun for the male.',
  ]);

const soils = words('t5.w3', 'Urban soils',
  `Soil in cities is rarely the product of natural processes alone. Construction repeatedly removes, mixes and compresses the ground, leaving layers that contain fragments of brick, glass and concrete. Such material drains poorly and restricts the growth of roots, which partly explains why street trees often die young. Researchers nevertheless regard urban soil as a valuable resource. Where it has been carefully restored, it absorbs heavy rainfall, stores considerable amounts of carbon and supports surprisingly diverse communities of organisms.`,
  [
    'An adverb meaning again and again: repeated + ly.',
    'A verb in a list: removes, ... and compresses. After x, add -es.',
    'Presses together with force. It has a double s before the ending -es.',
    'The surface of the earth. The vowels are ou.',
    'Levels of material, one on top of the other. It ends in -ers.',
    'Have inside. “Layers” is plural, so there is no -s.',
    'It links “fragments” with the materials they come from.',
    'The material of windows and bottles. Double s.',
    'A hard building material made with cement. It ends in -crete.',
    'A general word for what something is made of. It ends in -ial.',
  ]);

const libraries = words('t5.w4', 'Public libraries',
  `A public library is a place where anyone can read and borrow books. Most libraries are free, and people of all ages use them. Children can listen to stories, and students can find a quiet table for their work. Many libraries also lend films, music and games. Some have computers for people who do not have one at home. Today you can often borrow books online, but many visitors still like to walk between the shelves.`,
  [
    'The plural of “library”: y changes to ies. Do not forget the first r.',
    'It costs nothing. Double e.',
    'The plural of “person”. Remember the o in the middle.',
    'Every one of them. Double l.',
    'The verb that goes with a tool or a service. “People” is plural, so there is no -s.',
    'The plural of “child”. It ends in -ren.',
    'Pay attention with your ears. The t is silent.',
    'The plural of “story”: y changes to ies.',
    'People who study.',
    'After “can”, use a base verb. It means discover.',
  ]);

const parking = daily('t5.d1', 'Notice about parking', {
  kind: 'notice',
  heading: 'Parking Lot C: Closed for Painting',
  body: [
    'Lot C will be closed from Friday, June 6, at 6 p.m. until Sunday, June 8, at noon while new lines are painted.',
    'Cars that are still in the lot on Friday evening will be moved to Lot F at the owner’s expense. If your car has been moved, call the campus office to find out how to pick it up.',
    'Drivers with a Lot C permit may use Lots A and B free of charge during this time.',
  ],
}, [
  mc('detail', 'What will happen to a car that is in Lot C on Friday night?', [
    ['It will be taken to another lot.', 'Cars that are still there on Friday evening will be moved to Lot F.'],
    ['It will be painted by mistake.', 'The lines of the parking lot are being painted, not the cars.'],
    ['It will be locked in until Sunday at noon.', 'The cars are moved. They do not stay in the closed lot.'],
    ['It will be given a new permit.', 'Permits are mentioned only for the use of Lots A and B.'],
  ]),
  mc('inference', 'What can be inferred about Lots A and B?', [
    ['A Lot C permit is not normally valid there.', 'The permission is limited to this time, so the rule must usually be different.'],
    ['They will be painted on the following weekend.', 'No work in other lots is announced.'],
    ['They are larger than Lot C.', 'The size of the lots is not mentioned.'],
    ['They are next to the campus office.', 'The notice says to call the office. It does not say where it is.'],
  ]),
]);

const course = daily('t5.d2', 'Email about a cooking course', {
  kind: 'email',
  fields: [
    ['To', 'Hana Novak'],
    ['From', 'Greenfield Cooking School'],
    ['Subject', 'Your place in Italian Cooking'],
  ],
  body: [
    'Dear Ms. Novak,',
    'Thank you for signing up for Italian Cooking, which was due to begin on Monday, March 3. Unfortunately, only four people have registered, and we need at least eight to run a course.',
    'You have two choices. You could join the same course in the fall, and we would keep your payment until then. You could also move to Cooking with Vegetables, which starts on March 5 and still has three spots. It costs $20 less, and we would return the difference to you.',
    'If neither choice suits you, we will of course give you your money back. Please reply by Wednesday, February 26.',
    'Best wishes,',
    'Paul Greer',
  ],
}, [
  mc('purpose', 'What is the main purpose of the email?', [
    ['To explain that a course will not take place as planned', 'Only four people have registered and eight are needed, so the course cannot begin on March 3.'],
    ['To thank Ms. Novak for completing a course', 'She has signed up for the course, but it has not started.'],
    ['To ask Ms. Novak to pay for a course that she has joined', 'She has already paid. The school offers to keep or return the money.'],
    ['To advertise a new course about Italian vegetables', 'Italian Cooking and Cooking with Vegetables are two different courses.'],
  ]),
  mc('detail', 'What will happen if Ms. Novak moves to Cooking with Vegetables?', [
    ['She will get some money back.', 'The course costs $20 less, and the school would return the difference.'],
    ['She will have to wait until the fall.', 'The fall is when Italian Cooking may take place. The vegetable course starts on March 5.'],
    ['She will be the last person to get a spot.', 'There are three spots left, not one.'],
    ['She will pay $20 more than before.', 'The course is cheaper, not more expensive.'],
  ]),
  mc('inference', 'What can be inferred about the Italian Cooking course?', [
    ['It may take place if enough people register in the fall.', 'The school offers to keep the payment until the fall, and it needs at least eight people to run a course.'],
    ['It has been replaced by a completely new course on vegetables.', 'The vegetable course is a separate course that already exists.'],
    ['It is the most expensive course at the school.', 'It costs more than one other course. Nothing is said about the rest.'],
    ['It was canceled because the teacher left.', 'The reason given is the small number of people.'],
  ]),
]);

const cart = passage('t5.a1', 'The Cart Nobody Wanted', 'Business history', [
  'In 1937, Sylvan Goldman, the owner of a chain of supermarkets in Oklahoma, noticed that customers stopped shopping when their baskets became too heavy. His solution was a folding metal frame on wheels that could carry two baskets at once. With an employee, Fred Young, he turned the idea into one of the first shopping carts.',
  'Goldman advertised the invention and waited for his sales to rise. They did not. Young men thought that the carts would make them look weak, young women found them unfashionable, and older people did not want to appear helpless. Only a few customers were willing to try them.',
  'Goldman’s response was ingenious. He hired men and women of various ages to push carts around his stores and pretend to shop. An employee at the entrance then pointed to them and asked arriving customers why they were not using a cart as well. Within weeks, the carts were popular, and other stores began to order them. Their success had a further effect. Since people could now buy more in a single visit, supermarkets were built with wider aisles and larger parking lots, and packages grew bigger too.',
], [
  mc('detail', 'According to paragraph 1, what problem did Goldman notice?', [
    ['Customers bought less because of the weight of their baskets.', 'People stopped shopping when the baskets became too heavy.'],
    ['Customers often forgot to return the baskets after paying.', 'Nothing is said about returning baskets.'],
    ['His stores did not have enough baskets for all of the customers.', 'The number of baskets is not described as a problem.'],
    ['His employees were too busy to help customers carry things.', 'Help from employees is not mentioned in paragraph 1.'],
  ]),
  mc('detail', 'Why did many young men refuse to use the carts at first?', [
    ['They were afraid of seeming weak.', 'Paragraph 2 says that they thought the carts would make them look weak.'],
    ['They thought that the carts were out of fashion.', 'This was the reason given by young women.'],
    ['They did not know that the carts were free.', 'The cost of using a cart is not discussed.'],
    ['They rarely bought more than one basket of food.', 'The amount that they bought is not mentioned.'],
  ]),
  mc('vocabulary', 'The word “ingenious” in paragraph 3 is closest in meaning to', [
    ['clever', 'Goldman found an original way to change the opinion of his customers.'],
    ['honest', 'The plan was not honest: the people with carts only pretended to shop.'],
    ['immediate', 'The word describes the quality of the idea, not its speed.'],
    ['expensive', 'The cost of the plan is not mentioned.'],
  ]),
  mc('purpose', 'Why does the author mention wider aisles and larger parking lots?', [
    ['To show that the cart changed the way stores were designed', 'They are examples of the further effect that the success of the cart had.'],
    ['To explain why the first carts were difficult to use', 'The aisles were widened after the carts had become popular.'],
    ['To suggest that Goldman became the richest store owner in Oklahoma', 'His wealth is not discussed.'],
    ['To describe what customers had asked for before 1937', 'The changes came later, as a result of the cart.'],
  ]),
  mc('relationship', 'What is the relationship between paragraphs 2 and 3?', [
    ['Paragraph 3 describes how the problem in paragraph 2 was solved.', 'Paragraph 2 shows that customers refused the carts, and paragraph 3 explains how Goldman changed that.'],
    ['Paragraph 3 gives further reasons for the reaction described in paragraph 2.', 'The reasons are all in paragraph 2.'],
    ['Paragraph 3 questions whether the events in paragraph 2 took place.', 'The author does not doubt the events.'],
    ['Paragraph 3 compares the customers in paragraph 2 with those of other stores.', 'Other stores are mentioned only because they ordered carts.'],
  ]),
]);

const crows = passage('t5.a2', 'Birds That Make Tools', 'Biology', [
  'Many animals use objects as tools, but few make them. Among birds, the New Caledonian crow, found on a group of islands in the South Pacific, is the best-known exception. To reach insects hidden in wood, it breaks off a forked twig, removes the leaves, and shapes one end into a small hook. It also cuts long strips from the edges of stiff leaves.',
  'In 2002, a captive crow named Betty attracted worldwide attention. Faced with a small bucket of food at the bottom of a tube, she took a straight piece of wire, bent it into a hook, and lifted the bucket out. Many scientists concluded that she had understood the problem and invented a solution on the spot.',
  'Later observations called for more caution. [A] Researchers found that wild crows on the islands also bend twigs while making their tools. [B] Betty may therefore have been applying a familiar movement to a new material. [C] It shows that these birds can adjust their skills to unusual conditions. [D] Young crows, meanwhile, need many months of practice before their tools work well, and they often stay close to their parents during this time.',
], [
  mc('detail', 'According to paragraph 1, what is unusual about New Caledonian crows?', [
    ['They produce their own tools.', 'Many animals use objects as tools, but few make them. These crows do.'],
    ['They eat insects that live in wood.', 'They do this, but it is not presented as unusual.'],
    ['They live only on islands in the ocean.', 'Their home is mentioned, but not as the unusual point.'],
    ['They use leaves to build hiding places.', 'They cut strips from leaves to use as tools.'],
  ]),
  mc('detail', 'What did Betty do to reach the food?', [
    ['She changed the shape of a piece of wire.', 'She bent a straight piece of wire into a hook.'],
    ['She pushed the bucket out of the tube with a twig.', 'She lifted the bucket out, and she used wire.'],
    ['She copied the movements of a scientist.', 'No scientist showed her what to do.'],
    ['She broke the tube with a heavy stone.', 'Neither a stone nor a broken tube is mentioned.'],
  ]),
  mc('vocabulary', 'The word “captive” in paragraph 2 is closest in meaning to', [
    ['kept by people', 'Betty lived with researchers. Paragraph 3 contrasts her with wild crows.'],
    ['very attractive', 'This is close to “captivating”, which is a different word.'],
    ['unusually young', 'Her age is not mentioned.'],
    ['easily frightened', 'Nothing suggests that she was afraid.'],
  ]),
  mc('inference', 'What does the passage suggest about the conclusion that many scientists reached in 2002?', [
    ['It may have given Betty too much credit.', 'Wild crows also bend twigs, so she may have used a movement that she already knew.'],
    ['It was based on an experiment with a wild bird.', 'Betty was a captive crow.'],
    ['It was accepted only after ten years of research.', 'Many scientists reached it at once. Later work made them more careful.'],
    ['It has been confirmed by the study of young crows.', 'Young crows need long practice, which does not confirm that Betty invented a solution.'],
  ]),
  insert('Even so, her behavior was impressive.', {
    A: 'The sentence before asks for more caution, but “her” would come before any reason for that caution has been given.',
    B: 'The sentence before is about wild crows, so “her” would not refer to anyone.',
    C: 'It follows the explanation that makes Betty’s act less surprising, and the next sentence says what it shows.',
    D: 'The point about her behavior has already been made, and the next sentence turns to young crows.',
  }, 'C'),
]);

const rivers = passage('t5.a3', 'Bringing Rivers Back to the Surface', 'Urban studies', [
  'As cities expanded during the nineteenth and twentieth centuries, many of their smaller rivers vanished from view. Used as open drains, they had become a threat to health, and covering them seemed the most practical remedy. Streets and buildings were laid on top, and within a generation few residents remembered what flowed beneath them.',
  'Burying a river, however, tends to exchange one difficulty for another. A pipe has a fixed capacity, so exceptionally heavy rain can force water back into the streets. It also excludes light, without which most plants and animals cannot live. For these reasons, some cities have begun to uncover their streams, a practice known as daylighting.',
  'The most celebrated example is in Seoul. Between 2003 and 2005, the city demolished an elevated highway and restored nearly six kilometers of the Cheonggyecheon stream beneath it. Summer temperatures along the water are now several degrees lower than on nearby roads, and the number of plant and animal species has multiplied. Critics point out that the stream is hardly natural, since most of its water has to be pumped in at considerable cost. Supporters reply that the comparison should be made not with a wild river but with the highway that it replaced.',
], [
  mc('detail', 'According to paragraph 1, why were many small rivers covered?', [
    ['They had become dangerous to people’s health.', 'They were used as open drains and had become a threat to health.'],
    ['They were too narrow for the boats of the time.', 'Boats are not mentioned.'],
    ['They often flooded the streets around them.', 'Flooding is described as a result of putting rivers into pipes, in paragraph 2.'],
    ['They were needed to supply drinking water.', 'The rivers were used as drains, not for drinking.'],
  ]),
  mc('vocabulary', 'The word “excludes” in paragraph 2 is closest in meaning to', [
    ['keeps out', 'No light can enter a pipe, so plants and animals cannot live there.'],
    ['reflects', 'A pipe under the ground gets no light that it could reflect.'],
    ['depends on', 'Plants depend on light, but the pipe does not.'],
    ['makes brighter', 'The opposite is true: it is dark in a pipe.'],
  ]),
  mc('detail', 'What is mentioned as a disadvantage of putting a river into a pipe?', [
    ['The pipe cannot always hold all of the water after heavy rain.', 'A pipe has a fixed capacity, so very heavy rain can force water back into the streets.'],
    ['The pipe has to be replaced once in every generation.', 'The word “generation” is used for how quickly people forgot the rivers.'],
    ['The water in the pipe becomes too warm for fish and other animals.', 'The problem for living things is the lack of light, not heat.'],
    ['The buildings on top of the pipe slowly sink into the ground.', 'Damage to buildings is not mentioned.'],
  ]),
  mc('purpose', 'Why does the author mention that most of the stream’s water is pumped in?', [
    ['To present an objection to the project in Seoul', 'It is the point that critics make: the stream is hardly natural and costs a lot to run.'],
    ['To explain why the temperature near the stream is lower', 'The author does not connect the lower temperature with the pumps.'],
    ['To show that the original river was larger than expected', 'The size of the original river is not discussed.'],
    ['To recommend a cheaper method to other cities that plan such projects', 'The author gives no advice about methods.'],
  ]),
  mc('inference', 'With which statement would supporters of the project most likely agree?', [
    ['The stream is an improvement even if it is partly artificial.', 'They compare it with the highway that it replaced and not with a wild river.'],
    ['The stream should be left without any added water.', 'They do not suggest that the pumps should be stopped.'],
    ['The highway should have been rebuilt in another part of the city.', 'Supporters say nothing about a new highway.'],
    ['The stream is as natural as a river in the countryside.', 'They say that a wild river is the wrong comparison, so they do not claim this.'],
  ]),
]);

const tour = daily('t5.d3', 'Email about a museum tour', {
  kind: 'email',
  fields: [
    ['To', 'Omar Reyes'],
    ['From', 'City Art Museum'],
    ['Subject', 'Your tour on Saturday'],
  ],
  body: [
    'Dear Mr. Reyes,',
    'Your tour for five people is booked for Saturday, April 12, at 11 a.m. Please meet your guide, Lucy, at the main entrance ten minutes before the tour starts.',
    'Large bags are not allowed in the museum. You can leave them in the lockers next to the cafe.',
    'We look forward to seeing you.',
  ],
}, [
  mc('detail', 'When should Mr. Reyes meet the guide?', [
    ['At 10:50 a.m.', 'The tour starts at 11 a.m., and the group should be there ten minutes before.'],
    ['At 11:00 a.m.', 'This is when the tour starts. The group should arrive earlier.'],
    ['At 11:10 a.m.', 'This is ten minutes after the start, not before it.'],
    ['At 12:00 p.m.', 'The number twelve is the date, not the time.'],
  ]),
  mc('detail', 'What should visitors do with large bags?', [
    ['Put them in a locker', 'Large bags can be left in the lockers next to the cafe.'],
    ['Give them to Lucy', 'Lucy is the guide. She does not look after bags.'],
    ['Leave them at the main entrance', 'The main entrance is the meeting place.'],
    ['Take them into the cafe', 'The lockers are next to the cafe. The bags do not go inside it.'],
  ]),
]);

const neighbor = daily('t5.d4', 'Email to a neighbor', {
  kind: 'email',
  fields: [
    ['To', 'Grace'],
    ['From', 'Tom'],
    ['Subject', 'A small favor'],
  ],
  body: [
    'Hi Grace,',
    'I’m going to visit my sister from Thursday to Monday. Could you feed my cat, Pepper, while I’m away? She eats once in the morning and once in the evening. The food is on the kitchen table.',
    'Please don’t open the balcony door. Last time, it took me two hours to get her down from the roof!',
    'I’ll leave the key under your door on Wednesday night. Your favorite cookies will be next to the cat food. They are for you, not for Pepper.',
    'Thanks a lot,',
    'Tom',
  ],
}, [
  mc('purpose', 'Why does Tom write to Grace?', [
    ['To ask her to look after his cat', 'He asks if she could feed Pepper while he is away.'],
    ['To invite her to visit his sister with him', 'He is going alone. Grace stays at home.'],
    ['To ask her to repair his balcony door', 'The door is not broken. It should just stay closed.'],
    ['To thank her for the cookies', 'The cookies are a gift from Tom to Grace.'],
  ]),
  mc('detail', 'How often does Pepper eat?', [
    ['Twice a day', 'She eats once in the morning and once in the evening.'],
    ['Once a day', 'The word “once” is used two times: for the morning and for the evening.'],
    ['Every two hours', 'Two hours is how long it took Tom to get her down from the roof.'],
    ['Only in the evening', 'She also eats in the morning.'],
  ]),
  mc('inference', 'What probably happened the last time the balcony door was open?', [
    ['The cat climbed onto the roof.', 'Tom needed two hours to get her down from there.'],
    ['Tom lost the key to his home.', 'The key is mentioned only because Grace will need it.'],
    ['The cat ate the cookies.', 'The cookies have nothing to do with the balcony.'],
    ['Grace had to call Tom’s sister.', 'The sister is only the person whom Tom is visiting.'],
  ]),
]);

export default {
  id: 'test5',
  title: 'Timed test 5',
  module1: [chocolate, parking, cart, penguins, course, crows],
  upper: [soils, rivers],
  lower: [libraries, tour, neighbor],
};
