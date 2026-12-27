// Extended passages (600 to 800 words): art and technology.
import { insert, longPassage, mc } from './build.js';

export const prints = longPassage('l.art', 'Prints That Crossed the Sea', 'Art', [
  'In the Japanese city of Edo, now Tokyo, pictures were not only for the rich. By the late eighteenth century, color prints made from carved wooden blocks could be bought in ordinary shops, often for about the price of a simple meal. They were known as ukiyo-e, “pictures of the floating world”, a name that referred to the passing pleasures of city life. Actors, wrestlers and fashionable women were favorite subjects, and in the nineteenth century landscapes joined them. Buyers pinned the prints to walls and screens, and threw them away when they faded.',
  'Although a print carried the name of one artist, it was the work of a team. A publisher chose the subject and paid the costs. The artist made a drawing in ink, which was pasted face down on a block of cherry wood and destroyed as a carver cut around its lines. A separate block was then prepared for each color, and a printer pressed the paper onto one after another, keeping them aligned with the help of small marks cut into the wood. A popular design might be printed thousands of times, until the lines of the blocks wore down.',
  'Japan’s contact with foreign countries was tightly restricted for more than two centuries, but it was never completely cut off. Dutch and Chinese traders brought books, engravings and materials to the port of Nagasaki, and artists took what interested them. [A] Hokusai’s famous picture of a great wave, made around 1831, owes its deep color partly to Prussian blue, a synthetic pigment invented in Berlin. [B] Its tiny Mount Fuji, placed low in the distance, shows that he had studied European perspective. [C] The image that many people now regard as the most Japanese of all was thus already the product of an exchange. [D]',
  'After Japan opened its ports to wider trade in the 1850s, prints reached Europe in large numbers. They were cheap, light and easy to ship, and they were soon on sale in the shops of Paris. By 1872 the fashion was strong enough for the critic Philippe Burty to give it a name, Japonisme. Collectors were not limited to the wealthy. Claude Monet gathered more than two hundred prints, which still hang in his house at Giverny, and Vincent van Gogh, who seldom had money to spare, bought them by the hundred and copied several in oil paint.',
  'What did European painters find in them? Since the Renaissance, artists in the West had been trained to build a picture as if it were a window: space receded toward a distant point, and light and shadow gave bodies their weight. The prints ignored many of these rules. Large areas were filled with flat, even color. Figures were cut off by the edge of the paper, as though the viewer had only glanced at them. A branch or a post might fill the foreground, pushing the main subject far behind it. To painters who were already dissatisfied with academic teaching, these pictures offered proof that a convincing image could be made on quite different principles.',
  'It would be a mistake, however, to treat the prints as the cause of modern painting. Photography, which also cut figures off in unexpected ways, was changing habits of seeing at the same time, and the new painters had begun to experiment before they owned any prints. Influence of this kind rarely works like a push. Artists tend to notice in foreign work what they are already looking for, and they pass over the rest. Few Europeans understood the poems written on the prints, or recognized the actors and stories shown in them. Van Gogh, who never visited Japan, imagined it as a place of simple harmony, which tells us more about his hopes than about the crowded, commercial city in which the prints were made.',
  'The exchange also ran in the other direction. As European collectors competed for old prints, the industry that had produced them was declining in Japan, unable to compete with photographs and modern printing. Foreign demand helped to change attitudes at home. Works that had been treated as disposable came to be preserved, catalogued and studied, and in the early twentieth century a new generation of Japanese printmakers revived the traditional division of labor while borrowing effects of light from Western painting. By then it had become difficult to say where one tradition ended and the other began, and perhaps the question was no longer worth asking.',
], [
  mc('main-idea', 'Which of the following best states the main idea of the passage?', [
    ['Japanese prints and Western art influenced each other over a long period.', 'The passage describes European influence on Hokusai, Japanese influence on Paris and a later exchange in both directions.'],
    ['Japanese prints were the main cause of modern European painting.', 'Paragraph 6 calls this view “a mistake”.'],
    ['Japanese printmakers refused for centuries to accept ideas from other countries.', 'Paragraphs 3 and 7 show that they adopted foreign materials and effects.'],
    ['European collectors failed to see the value of Japanese prints.', 'Collectors bought them eagerly.'],
  ]),
  mc('inference', 'What can be inferred from paragraph 1 about how buyers in Edo regarded prints?', [
    ['As everyday objects rather than lasting works of art', 'They were cheap, pinned to walls and thrown away when they faded.'],
    ['As luxury goods that showed the wealth and rank of a family', 'They cost about as much as a simple meal.'],
    ['As religious images to be kept in the home', 'The subjects were actors, wrestlers and other parts of city life.'],
    ['As a safe way to invest their money', 'People who throw prints away are not investing in them.'],
  ]),
  mc('detail', 'According to paragraph 2, what happened to the artist’s original drawing?', [
    ['It was destroyed while the block was being carved.', 'It was pasted on the block and “destroyed as a carver cut around its lines”.'],
    ['It was sold to a collector by the publisher.', 'It no longer existed after the carving.'],
    ['It was used again to prepare each color block.', 'It was destroyed when the lines were first cut.'],
    ['It was kept so that worn blocks could be replaced later.', 'No drawing was kept.'],
  ]),
  insert('Foreign techniques appear as well as foreign materials.', {
    A: 'No foreign material has been mentioned in connection with a picture yet, so “as well as” would be unclear.',
    B: 'The sentence before gives a foreign material, Prussian blue, and the next gives a foreign technique, perspective.',
    C: 'The technique has already been described, so an introduction to it would come too late.',
    D: 'The paragraph has already drawn its conclusion about exchange.',
  }, 'B'),
  mc('vocabulary', 'The word “receded” in paragraph 5 is closest in meaning to', [
    ['moved away', 'Space in such a picture seems to go back “toward a distant point”.'],
    ['became smaller in number', 'Space is not something counted here. The word describes depth.'],
    ['came forward', 'This is the opposite of moving toward a distant point.'],
    ['grew darker', 'Light and shadow are mentioned separately.'],
  ]),
  mc('negative', 'According to paragraph 5, all of the following were features of Japanese prints EXCEPT', [
    ['the use of shadow to make bodies look heavy', 'Light and shadow that gave bodies weight belonged to Western training.'],
    ['large areas of a single flat color', 'The paragraph mentions “flat, even color” over large areas.'],
    ['figures cut off at the edge of the picture', 'The paragraph says that figures were cut off by the edge of the paper.'],
    ['objects in the foreground that push the subject back', 'A branch or a post might fill the foreground in this way.'],
  ]),
  mc('purpose', 'Why does the author mention photography in paragraph 6?', [
    ['To show that the prints were not the only source of change', 'Photography was changing “habits of seeing at the same time”, so the prints cannot be treated as the single cause.'],
    ['To explain why European painters stopped collecting prints', 'The passage does not say that they stopped.'],
    ['To suggest that van Gogh worked from photographs', 'Van Gogh is said to have copied prints.'],
    ['To argue that photographs were better than paintings', 'No judgment of quality is made.'],
  ]),
  mc('relationship', 'According to paragraph 7, how did foreign demand affect prints in Japan?', [
    ['It led people to preserve and study them.', 'Works “treated as disposable came to be preserved, catalogued and studied”.'],
    ['It made new prints cheaper than photographs.', 'The industry was “unable to compete with photographs”.'],
    ['It saved the old industry from any decline.', 'The industry was declining even as collectors competed for old prints.'],
    ['It caused printmakers to reject Western effects.', 'The new generation borrowed effects of light from Western painting.'],
  ]),
]);

export const cold = longPassage('l.tec', 'The Business of Cold', 'Technology', [
  'For most of history, cold could be saved but not made. People who lived near mountains or frozen lakes stored winter ice in pits lined with straw, and the wealthy used it to chill their drinks in summer. Food in general was kept by other means. It was dried, salted, smoked or pickled, and each method changed its taste. Fresh meat, milk and fish were eaten close to where they were produced or not eaten at all.',
  'The first person to turn cold into an international business was Frederic Tudor of Boston. In 1806 he shipped a cargo of ice cut from a pond in Massachusetts to the Caribbean island of Martinique. His neighbors thought that he had lost his mind, and the voyage did lose money, chiefly because the island had nowhere to store what arrived. Tudor learned from the failure. He built insulated warehouses at his destinations, discovered that sawdust, a waste product of local mills, was an excellent and almost free insulator, and offered ice to tavern keepers at no charge until their customers would no longer do without it. In 1833 one of his ships reached Calcutta after four months at sea with more than half of its cargo still frozen.',
  'The trade grew because of a tool as well as a salesman. Cutting ice by hand produced blocks of irregular shape, which left gaps between them and melted quickly. In the 1820s Nathaniel Wyeth, who worked with Tudor, designed a plow drawn by horses that cut a frozen pond into a regular grid. [A] Uniform blocks could be packed tightly, so less was lost, and labor costs fell sharply. [B] By the middle of the century, ice was delivered to homes in many American cities, where it was placed in a wooden cabinet called an icebox. [C] Families who had shopped every day began to shop less often. [D]',
  'Machines that produced cold developed slowly alongside this trade. The principle was understood early: when a liquid evaporates it absorbs heat, and if the vapor is compressed and turned back into liquid, the cycle can be repeated. In 1851 John Gorrie, a doctor in Florida who wished to cool the rooms of patients with fever, received an American patent for an ice-making machine, but he failed to find financial support and died a few years later. Reliable equipment came in the 1870s, when the German engineer Carl von Linde built machines for breweries, whose best-selling beer had to be matured at low temperatures. Breweries were ideal customers, since they were large, prosperous and in need of cold throughout the year.',
  'Natural ice did not surrender at once. Its sellers presented it as pure and wholesome and spread doubts about the artificial product. In the end it was their own claim that failed them. As cities grew, the rivers and lakes that supplied the ice became polluted, and health officials linked it to outbreaks of disease. A run of warm winters around 1890 also reduced the harvest just as demand was rising, and customers who turned to machine-made ice out of necessity saw little reason to go back.',
  'The deeper change, however, was not in the home but in the distance that food could travel. In 1882 the sailing ship Dunedin, fitted with a steam-powered freezing machine, carried a cargo of frozen mutton from New Zealand to London. The voyage took about three months, and nearly all the meat arrived in good condition. Within a few decades, countries with abundant land and few people, such as New Zealand and Argentina, had reorganized their agriculture to feed cities on the other side of the world. British farmers, who had been protected by distance, suddenly faced competition from animals raised at a fraction of the cost.',
  'Engineers now speak of a “cold chain”, an unbroken series of refrigerated stores, trucks and ships that links producer and consumer. The term is well chosen, for a single failure at any point can spoil everything that follows. The chain also has costs that its builders did not consider. Cooling consumes a considerable share of the world’s electricity, and several of the chemicals used in it have proved harmful to the atmosphere. Yet where the chain is missing, a large part of the harvest is lost before anyone can eat it, and vaccines that need low temperatures cannot reach those who need them. Few technologies are so rarely noticed by people who have them, or so sorely missed by people who do not.',
], [
  mc('detail', 'According to paragraph 2, why did Tudor’s first voyage lose money?', [
    ['There was no suitable place to store the ice in Martinique.', 'It lost money “chiefly because the island had nowhere to store what arrived”.'],
    ['All of the ice melted before the ship arrived.', 'Ice did arrive. The problem was what happened afterward.'],
    ['The people of the island were not allowed to buy imported ice.', 'No such rule is mentioned.'],
    ['Sawdust proved to be too expensive.', 'Sawdust was “almost free” and was adopted later.'],
  ]),
  mc('inference', 'Why did Tudor most likely give ice to tavern keepers at no charge?', [
    ['To create a lasting demand for his product', 'He did so “until their customers would no longer do without it”, that is, until they were ready to pay.'],
    ['To get rid of ice that was of poor quality or partly melted', 'The quality of the ice is not in question.'],
    ['To reward them for storing his cargo', 'He built his own warehouses.'],
    ['To persuade them to invest in his ships', 'Investment by tavern keepers is not mentioned.'],
  ]),
  insert('The saving was passed on to customers, and ice ceased to be a luxury.', {
    A: 'No saving has been described yet. The regular grid is only the start of the explanation.',
    B: '“The saving” refers to the lower losses and labor costs, and the spread of ice to ordinary homes follows naturally.',
    C: 'The sentence before is about home delivery and the icebox, so “the saving” has nothing close to refer to.',
    D: 'The sentence before is about shopping habits, which are a result of cheap ice and not a saving in its cost.',
  }, 'B'),
  mc('purpose', 'Why does the author mention breweries in paragraph 4?', [
    ['To identify the customers who made refrigeration machines a commercial success', 'They were “ideal customers” for Linde’s machines: large, prosperous and always in need of cold.'],
    ['To explain why Gorrie could not find financial support', 'The reasons for Gorrie’s failure are not connected with breweries.'],
    ['To show that beer was healthier than untreated water', 'Health is not discussed in this paragraph.'],
    ['To give an example of a business that preferred natural ice', 'The breweries bought machines.'],
  ]),
  mc('vocabulary', 'The word “wholesome” in paragraph 5 is closest in meaning to', [
    ['healthy', 'The sellers praised natural ice as pure and good for people. Later it was linked to disease.'],
    ['complete', 'This is suggested by “whole”, but “wholesome” does not have this meaning.'],
    ['inexpensive', 'The claim was about purity, not price.'],
    ['traditional', 'Natural ice was older, but that is not what the word means.'],
  ]),
  mc('negative', 'Paragraph 5 mentions all of the following as reasons for the decline of natural ice EXCEPT', [
    ['a fall in the price of machines', 'The price of machines is not mentioned in the paragraph.'],
    ['pollution of rivers and lakes', 'Growing cities polluted the sources of ice.'],
    ['a series of warm winters', 'Warm winters around 1890 “reduced the harvest”.'],
    ['a connection with outbreaks of disease', 'Health officials linked the ice to outbreaks of disease.'],
  ]),
  mc('relationship', 'According to paragraph 6, what was one effect of the success of voyages like that of the Dunedin?', [
    ['Farmers in Britain had to compete with producers far away.', 'British farmers “suddenly faced competition” once distance no longer protected them.'],
    ['Farmers in New Zealand moved to the cities.', 'They reorganized their agriculture; no move to cities is described.'],
    ['Cities in Britain began to produce much more of their own food.', 'The cities were fed by distant countries.'],
    ['Argentina stopped exporting meat to Europe.', 'Argentina reorganized its agriculture in order to export.'],
  ]),
  mc('main-idea', 'What is the author’s main point in paragraph 7?', [
    ['The cold chain has real costs, but its absence is harmful.', 'The paragraph lists electricity use and harmful chemicals, and then lost harvests and vaccines that cannot be delivered.'],
    ['The cold chain should be replaced by older methods of keeping food.', 'No return to older methods is proposed.'],
    ['The cold chain is too unreliable to be used for vaccines.', 'Vaccines need the chain. The problem is where it is missing.'],
    ['The cold chain is well understood by the people who use it.', 'The author says that people who have it rarely notice it.'],
  ]),
]);
