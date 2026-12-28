import { announcement, build, conversation, number, q, respond, talk } from './build.js';

const router = [
  respond('usf', "Did you manage to get a seat in Professor Lin's seminar?", [
    "I'm still on the waiting list.",
    "Yes, she's a very good professor.",
    "The seats are on the left side.",
    "It lasts for about two hours.",
  ], "The question asks whether the speaker got a place. Being on the waiting list means not yet. The other replies only pick up the words professor, seat or seminar."),
  respond('ukm', "How come the lab was closed yesterday?", [
    "They were replacing the ventilation.",
    "By the back stairs, usually.",
    "It opens at nine on weekdays, I think.",
    "I came with my lab partner.",
  ], "How come means why, so the reply must give a reason. By the back stairs answers a question about how to get there."),
  respond('usm', "Would you mind if I borrowed your notes from Tuesday?", [
    "Not at all, I'll send them tonight.",
    "Yes, I noticed that on Tuesday.",
    "I don't mind the early class.",
    "He already returned them to me.",
  ], "Would you mind is a polite request. Not at all means the speaker does not mind, so the answer is yes, take them."),
  respond('ukf', "You're not seriously going to print all of that, are you?", [
    "Only the first ten pages.",
    "The printer is on the second floor.",
    "No, it wasn't a serious problem.",
    "I printed it for you yesterday.",
  ], "The speaker is surprised by the amount. The reply reassures them that only part of it will be printed."),
  respond('aum', "When's the deadline for the exchange program?", [
    "It's been extended to Friday.",
    "It's a program in Denmark.",
    "I'd like to exchange this one.",
    "About six months altogether.",
  ], "When asks for a date. Six months is how long the program lasts, not when applications close."),
  respond('caf', "I can't believe how long the line at the registrar's office is.", [
    "You can do most of it online, you know.",
    "It's a very long building, isn't it?",
    "I believe her name is Rachel.",
    "Yes, the office line is busy, so call later.",
  ], "This is a complaint about waiting in line. A useful reply offers a way to avoid it. The last option treats line as a phone line."),
  respond('usm', "Should we meet before the presentation or just go straight there?", [
    "A quick run-through wouldn't hurt.",
    "Yes, let's do that.",
    "It was a great presentation.",
    "Straight ahead, then turn left.",
  ], "An either-or question needs a choice. A quick run-through means meeting first to practise. Yes, let's do that does not say which one."),
  respond('usf', "Have you heard back from the scholarship committee?", [
    "Not a word so far.",
    "I heard it quite clearly.",
    "Yes, my back is much better.",
    "They meet in the main hall.",
  ], "Heard back means received an answer. Not a word means nothing has arrived."),
  respond('ukf', "Somebody left a laptop in the reading room.", [
    "Let's hand it in at the front desk.",
    "I've already read that one.",
    "There's plenty of room for it.",
    "He left about an hour ago.",
  ], "The statement points to a problem, so the best reply suggests what to do. He left answers a question about a person."),
  respond('aum', "You've taken statistics before, haven't you?", [
    "Years ago, but I've forgotten most of it.",
    "No, I'll take the bus instead.",
    "Yes, I think they were taken away last week.",
    "The figures look right to me.",
  ], "The speaker checks a fact about past study. Years ago confirms it and adds a detail."),
  respond('usm', "I was hoping you could look over my application essay.", [
    "Sure, how soon do you need it back?",
    "I hope to apply there as well one day.",
    "It looks like rain to me.",
    "I overlooked the last question.",
  ], "I was hoping you could is a request for help. The reply accepts and asks about timing."),
  conversation('Conversation in a residence hall', 'Listen to a conversation between two students.', [
    ['usf', "Hey, is your heating working? My room's freezing."],
    ['usm', "Mine's fine. Did you put in a maintenance request?"],
    ['usf', "Two days ago. They said someone would come by this morning, and I even skipped my study group to wait for them."],
    ['usm', "And nobody showed up?"],
    ['usf', "Nope. Then I checked the form, and it turns out I'd typed my old room number."],
    ['usm', "Oh no. So some poor guy on the third floor had a repairman knocking at eight a.m.?"],
    ['usf', "Probably! Anyway, I fixed the form, but the earliest slot now is Thursday."],
    ['usm', "Well, I've got a space heater I never use. It's yours till then."],
  ], [
    q("Why did nobody come to the woman's room?", [
      "She gave the wrong room number.",
      "She was out when they arrived.",
      "The repairs were moved to Friday.",
      "She forgot to send in the request.",
    ], "She says she typed her old room number. She did send the form, and she stayed in to wait."),
    q("What does the man offer to do?", [
      "Lend her something to keep warm",
      "Call the maintenance office",
      "Let her study in his room at night",
      "Repair the heating himself",
    ], "I've got a space heater I never use. It's yours till then means she can borrow it until Thursday."),
  ]),
  conversation('Conversation at a campus bookshop', 'Listen to a conversation between a student and a shop assistant.', [
    ['aum', "Hi, I bought this chemistry textbook here last week, and I'd like to return it."],
    ['ukf', "All right. Is there anything wrong with it?"],
    ['aum', "No, it's just that my professor's put the whole thing online for free."],
    ['ukf', "Lucky you. Have you got the receipt?"],
    ['aum', "Yes, here. I did take the plastic off, though. Is that a problem?"],
    ['ukf', "It means I can't give you your money back, I'm afraid. I can offer store credit, but for the full amount."],
    ['aum', "That's fair. Actually, I still need a lab coat, and I was dreading paying for it."],
    ['ukf', "Well, there you go. They're along the back wall, next to the calculators."],
  ], [
    q("Why does the man want to return the book?", [
      "He can read it at no cost.",
      "He bought the wrong edition.",
      "He has dropped the course.",
      "He found a damaged page.",
    ], "His professor has put the whole book online for free. He says that nothing is wrong with the copy."),
    q("What will the man probably do next?", [
      "Choose a lab coat",
      "Look for his receipt",
      "Speak to his professor",
      "Buy a calculator",
    ], "He needs a lab coat, he now has store credit, and the assistant tells him where the coats are. Calculators are only mentioned to give the place."),
  ]),
  conversation('Conversation about a film club', 'Listen to a conversation between two friends.', [
    ['ukm', "Are you coming to film club tonight? They're showing that silent comedy."],
    ['caf', "I'd love to, but I've got a paper due at midnight, and I'm maybe halfway."],
    ['ukm', "Halfway's good. What's it on?"],
    ['caf', "Early cinema, funnily enough."],
    ['ukm', "Then surely tonight counts as research. There's a talk by a historian before it starts."],
    ['caf', "Hmm, you're a bad influence. How long does the talk go on?"],
    ['ukm', "Twenty minutes. You could slip out before the film."],
    ['caf', "All right. But if you see me reaching for the popcorn, send me home."],
  ], [
    q("What does the woman decide to do?", [
      "Attend only the talk",
      "Stay for the whole evening",
      "Finish her paper first",
      "Ask for more time on her paper",
    ], "She agrees after hearing that she can slip out before the film. Her joke about popcorn means that she should not stay."),
    q("Why does the man mention the historian?", [
      "To show that the event could help her paper",
      "To explain why the film starts late",
      "To correct what she said about early cinema",
      "To suggest someone she could interview",
    ], "He says tonight counts as research, and gives the talk as his reason, because her paper is about early cinema."),
  ]),
  announcement('Announcement in a biology class', 'Listen to an announcement in a classroom.', [
    ['ukf', "Before we start, a word about Friday's field trip. The forecast isn't great, but we're going unless there's lightning, so bring a waterproof jacket and proper boots. The bus leaves from the north gate at eight sharp, not from the science building as it says on your handout. If you can't come, you'll need to do the alternative assignment, which means analysing last year's pond samples in the lab. Please tell me by Wednesday if that's you, so I can reserve the microscopes."],
  ], [
    q("What information on the handout is wrong?", [
      "Where the bus leaves from",
      "What time the trip begins",
      "Which clothes students need",
      "When the assignment is due",
    ], "The bus leaves from the north gate, not from the science building as it says on the handout."),
    q("What must students do if they will miss the trip?", [
      "Inform the professor by Wednesday",
      "Collect water from the pond",
      "Join a different group on Friday",
      "Bring their own microscope",
    ], "The professor asks them to tell her by Wednesday so that she can reserve the microscopes. The pond samples were collected last year."),
  ]),
  announcement('Announcement at the library', 'Listen to an announcement in a university library.', [
    ['usm', "Good evening, everyone. Starting tonight, the library will stay open around the clock until the end of exams. After ten p.m., though, only the ground floor will be available, and you'll need to tap your student card to get in, even if you're just stepping out for some air. The cafe closes at nine as usual, but there are vending machines by the elevators. And a small request: group study rooms are in high demand, so if your plans change, please cancel your booking rather than leaving the room empty."],
  ], [
    q("What will change after ten p.m.?", [
      "Part of the building will be closed.",
      "Visitors will have to leave their cards.",
      "The cafe will serve only cold food.",
      "Study rooms will no longer need booking.",
    ], "Only the ground floor stays available. The cafe closes at nine, which is the usual time."),
    q("What are students asked to do about study rooms?", [
      "Give up bookings they won't use",
      "Share them with other groups of students",
      "Reserve them one day ahead",
      "Keep each visit under an hour",
    ], "He asks people to cancel a booking if their plans change, so that rooms do not stand empty."),
  ]),
  announcement('Announcement about a career fair', 'Listen to an announcement at a student meeting.', [
    ['caf', "Hi, everyone. As you know, the spring career fair is next Thursday in the gym. More than sixty employers have signed up, which is nearly double last year, and that's exactly why I'd suggest you don't just wander in. Look at the list on our website and choose five or six you really want to talk to. If you'd like someone to look at your resume first, advisers will be in the student center all day Monday. You don't need an appointment, but do come early. Last year the queue went out the door."],
  ], [
    q("Why does the speaker mention the number of employers?", [
      "To explain why planning is important",
      "To apologize for the lack of space",
      "To compare the fair with other schools' events",
      "To encourage more companies to register",
    ], "She says that is exactly why students should not just wander in, and tells them to choose five or six."),
    q("What does the speaker imply about Monday?", [
      "Students may have to wait for an adviser.",
      "Appointments are already full.",
      "The student center will open later than usual.",
      "Employers will visit the campus.",
    ], "She advises coming early because last year the queue went out the door. No appointments are used at all."),
  ]),
  talk('Talk about memory', 'Listen to part of a talk in a psychology class.', [
    ['usf', "Let me describe two students. Both spend four hours preparing for the same test. Maya does all four hours the night before. Jon does one hour on four different days. If the test is the next morning, they'll score about the same. In fact, Maya may even do slightly better. But test them again a month later, and Jon will remember far more."],
    ['usf', "Psychologists call this the spacing effect, and it's one of the most reliable findings we have. It was described back in the eighteen eighties by Hermann Ebbinghaus, who memorized thousands of nonsense syllables, with himself as the only subject."],
    ['usf', "So why does it work? One popular explanation is about effort. When you come back to something after a few days, you've started to forget it, so your brain has to work to bring it back, and that work strengthens the memory. When you reread something five minutes later, there's no work to do. It's still sitting there."],
    ['usf', "Now, here's the catch. Students who cram usually feel more confident than students who space their study. Everything seems fluent and familiar. And that feeling is exactly what misleads them. So if your revision feels a little uncomfortable, don't panic. That's probably a sign that it's doing its job."],
  ], [
    q("What is the main purpose of the talk?", [
      "To explain why studying over time works better",
      "To describe how a famous test was designed",
      "To show that memory gets weaker as people get older",
      "To compare two theories of confidence",
    ], "The two students, the history and the explanation all serve one point: study that is spread out lasts longer."),
    q("What does the speaker say about Maya and Jon?", [
      "Their results would be similar the next day.",
      "They studied for different amounts of time.",
      "Jon would do better on both tests.",
      "Maya would forget the test completely.",
    ], "If the test is the next morning they score about the same. Both study for four hours, and the gap appears a month later."),
    q("According to the speaker, why does returning to material after a few days help?", [
      "Recalling it takes effort.",
      "The brain has had time to rest.",
      "Unimportant details have disappeared.",
      "It becomes connected with new topics.",
    ], "You have started to forget, so your brain has to work to bring it back, and that work strengthens the memory."),
    q("What does the speaker imply about feeling confident while studying?", [
      "It can be a misleading sign.",
      "It is more common among students who do well.",
      "It helps people to recall facts later.",
      "It shows that the material was too easy.",
    ], "Crammers feel more confident, and she says that this feeling is exactly what misleads them."),
  ]),
  talk('Talk about a color', 'Listen to part of a talk in an art history class.', [
    ['ukm', "Look at a European painting from around fifteen hundred, and you'll often find that one figure, usually the Virgin Mary, is wearing a deep, glowing blue. We tend to read that as a religious symbol, and it was. But it was also, quite openly, a display of money."],
    ['ukm', "The pigment is called ultramarine, which means beyond the sea. It was made from lapis lazuli, a stone that came almost entirely from mines in what is now Afghanistan. Just grinding the stone gives you a disappointing grey powder. To get the blue, you had to knead the powder with wax and resin, then wash it again and again. The first wash gave the finest color, and each one after that was paler."],
    ['ukm', "By the time it reached a workshop in Florence, good ultramarine could cost as much as gold. So contracts between painters and patrons often said precisely how much would be used, and of what quality. A patron didn't want to find out later that the painter had quietly used azurite, a cheaper blue that can turn greenish over time."],
    ['ukm', "All that changed in the eighteen twenties, when chemists in France and Germany learned to make ultramarine artificially. Within a few decades, a color once kept for the holiest figure in the picture was being used on wallpaper, and even to make laundry look whiter."],
  ], [
    q("What is the talk mainly about?", [
      "How a costly pigment was made, used and replaced",
      "Why religious paintings went out of fashion",
      "How painters in Florence were trained",
      "Where the most valuable blue stones in Europe are found",
    ], "The talk follows ultramarine from the mines to the workshops and on to its artificial version."),
    q("What does the speaker say about the first wash?", [
      "It produced the best blue.",
      "It removed the wax and resin.",
      "It turned the powder grey.",
      "It was usually thrown away.",
    ], "The first wash gave the finest color, and later ones were paler. The grey powder comes from grinding alone."),
    q("Why did contracts mention ultramarine?", [
      "Painters might use a cheaper color.",
      "Painters could not agree on what color it was.",
      "The church had to approve its use.",
      "It was dangerous to transport.",
    ], "Patrons did not want to find that the painter had quietly used azurite, which was cheaper."),
    q("Why does the speaker mention wallpaper and laundry?", [
      "To show how ordinary the color became",
      "To give examples of poor-quality blue",
      "To explain how the artificial version was found",
      "To argue that modern paintings lack meaning",
    ], "He contrasts them with the holiest figure in the picture. The color went from rare to everyday."),
  ]),
];

const upper = [
  respond('ukm', "I thought you were the one bringing the projector.", [
    "Oh, was that supposed to be me?",
    "Yes, I thought it was brilliant.",
    "The project's due on Monday.",
    "I'll bring that up at the meeting.",
  ], "The speaker politely points out a mistake. The reply shows that the other person did not know the job was theirs. Bring up means mention."),
  respond('caf', "It's not like Daniel to miss a rehearsal.", [
    "He did say he was feeling a bit off.",
    "I don't think he'd like it either.",
    "No, they don't look alike.",
    "He'll miss you too, I'm sure.",
  ], "It's not like Daniel means that this is unusual for him. The reply suggests a reason. Feeling off means feeling unwell."),
  respond('usf', "I could really use a second pair of eyes on this budget.", [
    "Give me ten minutes and I'm all yours.",
    "You should have your eyes checked, then.",
    "We've used the whole budget already.",
    "I only need the one pair, thanks.",
  ], "A second pair of eyes is another person to check the work. I'm all yours means the speaker will be free to help."),
  respond('aum', "Who would've thought the guest speaker would cancel twice?", [
    "And she seemed so keen, too.",
    "I'll cancel it for you, then.",
    "Two speakers should be enough.",
    "I thought about it as well.",
  ], "Who would have thought expresses surprise and needs no name. The reply shares the surprise."),
  conversation('Conversation about a research post', 'Listen to a conversation between a student and a professor.', [
    ['usf', "Professor Hale, I saw the research assistant post on the department page. Is it too late to apply?"],
    ['ukm', "Officially it closed on Friday, but between you and me, I haven't been swamped with applications."],
    ['usf', "Oh, great. My only worry is that it asks for experience with the archive software, and I've never touched it."],
    ['ukm', "Neither had the last two people I hired. That can be taught in an afternoon. What I can't teach is patience with bad handwriting."],
    ['usf', "Well, I spent last summer copying out my great-grandmother's letters."],
    ['ukm', "Did you, now? Put that in the first line of your email, and get it to me by tomorrow morning."],
  ], [
    q("What does the professor imply about the deadline?", [
      "He is willing to be flexible about it.",
      "It was announced incorrectly.",
      "Too many people have missed it.",
      "Another department makes that decision.",
    ], "Officially it closed, but he has had few applications and asks for her email by tomorrow."),
    q("Why does the student mention her great-grandmother's letters?", [
      "To show she has a skill the job needs",
      "To suggest a topic for the archive",
      "To explain why she missed the deadline",
      "To ask how old papers should be stored",
    ], "The professor has just said that he needs patience with bad handwriting. Copying old letters is evidence of it."),
  ]),
  conversation('Conversation about a shared flat', 'Listen to a conversation between two students.', [
    ['aum', "So, did you go and see the flat on Mill Road?"],
    ['ukf', "I did. Huge windows, lovely kitchen, and it's five minutes from campus."],
    ['aum', "But?"],
    ['ukf', "But it's above a bakery. The landlord kept telling me how nice it smells in the morning."],
    ['aum', "That does sound nice."],
    ['ukf', "Ask yourself when bakers start work."],
    ['aum', "Ah. Right."],
    ['ukf', "He went a bit quiet when I asked that. Anyway, I've told him I'll think about it, but I'm seeing two more on Saturday, if you fancy coming along."],
  ], [
    q("What is the woman's concern about the flat?", [
      "It may be noisy early in the day.",
      "It smells unpleasant.",
      "It is too far from the shops.",
      "It costs more than was advertised.",
    ], "Ask yourself when bakers start work hints at noise very early in the morning. The smell is the landlord's selling point."),
    q("What does the woman invite the man to do?", [
      "View some other flats with her",
      "Have breakfast at the bakery",
      "Talk to the landlord on Saturday",
      "Move into the flat on Mill Road",
    ], "She is seeing two more on Saturday and says if you fancy coming along."),
  ]),
  talk('Talk about auctions', 'Listen to part of a talk in an economics class.', [
    ['caf', "I'd like to begin with a jar of coins. Suppose I pass it around, and each of you writes down a bid. The highest bidder pays that amount and keeps the money inside. Teachers have done this for decades, and two things nearly always happen. The average guess is too low. And yet the winner loses money."],
    ['caf', "How can both be true? Well, some people guess low, some guess about right, and a few guess much too high. And who wins the auction? Not the average person. The winner is the person with the most extreme guess. Economists call this the winner's curse."],
    ['caf', "The idea came out of the oil industry. In nineteen seventy-one, three engineers asked why companies that won drilling rights at auction were earning such poor returns. Each company had made an honest estimate of how much oil was there. But the rights kept going to whichever company had been most wrong in the hopeful direction."],
    ['caf', "Notice that this only applies when the thing has roughly the same value for everybody. If you're bidding for a painting simply because you love it, you may pay more than anyone else would, but you haven't necessarily made a mistake. With oil, or coins, you have. So what should a sensible bidder do? Assume that if you win, you were probably too optimistic, and lower your bid before you make it. And the more rivals you have, the more you should lower it."],
  ], [
    q("What point does the speaker make with the jar of coins?", [
      "The winning bid is usually too high.",
      "Most people guess too high.",
      "Groups make better guesses than experts do.",
      "Students dislike taking risks with money.",
    ], "The winner loses money even though the average guess is too low, because the winner has the most extreme guess."),
    q("What does the speaker say about the oil companies?", [
      "They did not mean to misjudge the amount of oil.",
      "They shared their estimates with one another.",
      "They stopped taking part in auctions.",
      "They paid engineers to raise the price of the rights.",
    ], "Each company had made an honest estimate. The problem is that the most hopeful estimate wins."),
    q("Why does the speaker mention a painting?", [
      "To give a case where the idea may not apply",
      "To show that art is usually a poor investment",
      "To describe another famous auction",
      "To prove that taste changes with time",
    ], "The curse only applies when the value is roughly the same for everybody. Love of a painting is personal."),
    q("What advice does the speaker give to bidders?", [
      "Bid less when many others are bidding",
      "Wait until the other bids are known",
      "Trust the average of several experts",
      "Avoid goods that are hard to value",
    ], "The more rivals you have, the more you should lower your bid."),
  ]),
  talk('Talk about trees', 'Listen to part of a talk in a biology class.', [
    ['aum', "Here's a puzzle for you. The tallest trees on Earth are over a hundred meters high, and water gets from their roots to their top leaves every day. But a tree has no heart. There's no pump. And if you try to suck water up a pipe with a vacuum, it stops at about ten meters. So what's going on?"],
    ['aum', "For a long time, people assumed that the roots must be pushing. And roots do push a little. It's why some cut stems drip. But it's nowhere near enough, and in many tall trees you can't measure it at all in summer, when they need water most."],
    ['aum', "The answer is that water is pulled from the top. As water evaporates from tiny pores in the leaves, it drags on the water behind it. And because water molecules cling tightly to one another, the pull travels all the way down, through very narrow tubes, to the roots. Think of a long chain, being lifted from one end."],
    ['aum', "There's a price for this, though. The water in the tubes is stretched, a bit like a rubber band, and in a severe drought, it can snap. An air bubble forms, and that tube is useless, at least for a while. With sensitive microphones, you can actually hear it happen, as a series of tiny clicks. So a forest in a drought isn't silent at all. We just can't hear it."],
  ], [
    q("What question does the talk answer?", [
      "How water reaches the top of tall trees",
      "Why some trees grow taller than others",
      "How leaves collect water from the air",
      "Why trees lose their leaves in a drought",
    ], "The speaker sets out the puzzle at the start: there is no pump, and yet water rises a hundred meters."),
    q("What does the speaker say about pressure from the roots?", [
      "It exists, but it is too weak.",
      "It is strongest in summer.",
      "It has never been measured.",
      "It works only in short trees.",
    ], "Roots push a little, but nowhere near enough."),
    q("Why does the speaker mention a chain?", [
      "To illustrate how the water is pulled",
      "To describe the shape of the tubes",
      "To explain how the leaves are attached",
      "To show how trees support their weight",
    ], "Water molecules cling together, so pulling at the top moves everything below, like a chain lifted from one end."),
    q("What causes the clicking sounds?", [
      "Air bubbles forming inside the tubes",
      "Branches drying out and cracking in the heat",
      "Water dripping from cut stems",
      "Pores in the leaves closing",
    ], "In a drought the stretched water snaps and a bubble forms. Microphones pick this up as clicks."),
  ]),
];

const lower = [
  respond('usf', "Where can I pick up my student card?", [
    "At the office next to the gym.", "It has my name and photo on it.", "Around three o'clock.", "Yes, I picked it up.",
  ], "Where asks for a place."),
  respond('ukm', "Is this seat taken?", [
    "No, go ahead.", "I'll take two, please.", "It took an hour.", "Yes, it's comfortable.",
  ], "The speaker wants to sit down. No, go ahead gives permission."),
  respond('caf', "How long is the bus ride to campus?", [
    "About fifteen minutes.", "It's the number nine.", "Two dollars each way.", "Every half hour.",
  ], "How long asks about duration, not about cost or how often the bus runs."),
  respond('usm', "Do you want to share a taxi to the station?", [
    "Good idea, I'll split the cost.", "The station is quite old, isn't it?", "Yes, I sold my car.", "The train was late.",
  ], "This is an offer to travel together. Splitting the cost accepts it."),
  respond('ukf', "Which chapter do we have to read for tomorrow?", [
    "Chapter six, I think.", "Yes, I read it.", "In the library.", "It was very interesting.",
  ], "Which asks for one item from a set."),
  respond('aum', "Sorry I'm late. The traffic was awful.", [
    "Don't worry, we haven't started.", "Yes, turn right at the lights.", "I'll be there soon.", "It leaves at ten.",
  ], "An apology is usually answered with reassurance."),
  respond('usf', "Whose jacket is this?", [
    "It looks like Tom's.", "It's quite warm outside.", "On the chair by the door.", "Jackets are on sale this week.",
  ], "Whose asks about the owner."),
  respond('usm', "Can you help me move this table?", [
    "Sure, where do you want it?", "Yes, it's a nice table.", "I moved here in May.", "It's booked for four people.",
  ], "This is a request for help. Sure accepts it."),
  conversation('Conversation in a cafeteria', 'Listen to a conversation between two students.', [
    ['usm', "Is the soup any good today?"],
    ['ukf', "It's fine, but I'd get the pasta. It's half price on Wednesdays."],
    ['usm', "Is it? I had no idea."],
    ['ukf', "You just have to show your student card."],
    ['usm', "Oh. I left mine in my room."],
    ['ukf', "Here, use mine. I'm having soup anyway."],
  ], [
    q("Why does the woman recommend the pasta?", ["It is cheaper today.", "It tastes better than usual.", "The soup is finished.", "She eats it every week."],
      "It is half price on Wednesdays. The soup is available, and she is having it herself."),
    q("What does the woman offer the man?", ["Her student card", "Some of her soup", "Money for lunch", "A seat at her table"],
      "Here, use mine refers to the student card he needs for the lower price."),
  ]),
  conversation('Conversation about a printer', 'Listen to a conversation between two students.', [
    ['caf', "Do you know how to use this printer? It keeps saying error."],
    ['ukm', "It's probably out of paper. Did you look in the tray?"],
    ['caf', "It's full. I checked."],
    ['ukm', "Then try the one upstairs. This one breaks down all the time."],
    ['caf', "But my class starts in ten minutes."],
    ['ukm', "It's quick, honestly. And I'll watch your bag while you go."],
  ], [
    q("What does the man suggest?", ["Using another printer", "Adding more paper", "Asking for a repair", "Going to class first"],
      "Try the one upstairs. The paper was his first idea, but the tray is full."),
    q("What will the man do for the woman?", ["Look after her bag", "Print her paper", "Tell her teacher she is late", "Go upstairs for her"],
      "I'll watch your bag means that he will keep an eye on it."),
  ]),
  announcement('Announcement in a language class', 'Listen to an announcement in a classroom.', [
    ['usf', "Good morning. Just a quick change to this week's plan. Tomorrow's class will be in the computer room, because we're going to practise with some listening software. Please bring your own headphones if you have them. There are some in the room, but not enough for everybody. We'll go back to our normal room on Thursday."],
  ], [
    q("Why will the class be in a different room?", ["Students will use computers.", "The normal room is being cleaned.", "There are too many students.", "Another class needs the room."],
      "The class will practise with listening software in the computer room."),
    q("What should students bring?", ["Headphones", "A laptop", "A textbook", "Their homework"],
      "There are not enough headphones in the room for everybody."),
  ]),
  announcement('Announcement at a sports center', 'Listen to an announcement at a university sports center.', [
    ['aum', "Attention, please. The swimming pool will close early today, at five o'clock, for the water polo match. The gym and the tennis courts will stay open until nine as usual. If you've booked a swimming lesson for this evening, please go to the front desk, and we'll find you a new time. Tickets for the match are free for students."],
  ], [
    q("Why will the pool close early?", ["There is a match.", "The water is too cold.", "It needs to be repaired.", "It is a public holiday."],
      "It closes at five for the water polo match."),
    q("Who should go to the front desk?", ["People with a lesson this evening", "People who want tickets for the match", "People who booked a tennis court", "People who lost something"],
      "Those with a swimming lesson this evening need a new time."),
  ]),
];

export default {
  id: 'm1',
  title: 'Full mock 1',
  readingForm: 'test1',
  listening: { router: number('l1r', router), upper: number('l1u', upper), lower: number('l1l', lower) },
  writing: {
    sentences: [
      build("How was the workshop on Saturday?", "The speaker", ["who", "led", "the first session", "was", "really inspiring"], ".", "were", "The speaker is singular, so the verb is was. Who led the first session describes the speaker."),
      build("I can't find my lab report anywhere.", "Do you remember", ["where", "you", "saved", "the file"], "?", "did", "After Do you remember, the question becomes a statement: where you saved, not where did you save."),
      build("Why did Omar leave the meeting early?", "He", ["had to", "pick up", "his sister", "from", "the airport"], ".", "picked", "Had to is followed by the base form pick up."),
      build("Is the new library open yet?", "No, it", ["will not", "be", "finished", "until", "next spring"], ".", "been", "Will not is followed by the base form be, and then by finished. Been needs have or has."),
      build("What did the adviser tell you?", "She", ["suggested", "that", "I", "take", "a lighter course load"], ".", "to", "Suggest is followed by that and a clause, never by a person and to."),
      build("Did you enjoy living in the residence hall?", "Yes, but I", ["would have", "preferred", "a room", "with", "more light"], ".", "prefer", "Would have is followed by a past participle: preferred."),
      build("The group project is due tomorrow.", "Could you tell me", ["how much", "of it", "is", "still left to do"], "?", "are", "An indirect question keeps statement order, and how much takes a singular verb."),
      build("Why is everyone standing outside?", "The fire alarm", ["went off", "while", "we", "were", "taking", "the quiz"], ".", "was", "While is followed by a subject and a verb. The subject is we, so the verb is were."),
      build("Have you decided on a topic for your paper?", "Not yet, but the one", ["I", "am", "most interested in", "is", "urban farming"], ".", "it", "The one I am most interested in is the whole subject. No extra it is needed."),
      build("How did you get such a good seat?", "I", ["arrived", "early", "enough", "to", "choose", "where to sit"], ".", "so", "Enough comes after the adverb and is followed by to and a verb."),
    ],
    email: {
      scenario: "You are taking an evening photography course at a community college. Last week you missed a class because you were ill. You have now heard that the class covered material you need for the final project, and that the teacher, Ms. Alvarez, lent equipment to the students who were there.",
      instruction: "Write an email to Ms. Alvarez. In your email, do the following.",
      points: ["Explain why you missed the class.", "Ask how you can learn the material you missed.", "Request to borrow the equipment, and say when you could collect it."],
      to: "m.alvarez@riversidecollege.example", subject: "Missed class last week",
    },
    discussion: {
      course: "business", professor: "Dr. Okafor",
      question: "Over the past few years, many companies have allowed their employees to work from home for all or part of the week. Some managers now want everyone back in the office, and say that teams work better face to face. Others believe that employees should be free to choose where they work. What do you think? Should companies require employees to work in the office? Why or why not?",
      posts: [
        ["Hana", "I think companies should bring people back. When I did an internship, I learned most of what I know from short conversations that nobody planned. A new employee who sits at home all day misses that, and may not even know which questions to ask."],
        ["Lucas", "I disagree. What matters is the result, not the chair you sit in. My brother used to spend almost three hours a day traveling to work. Now he uses that time to rest and to finish his tasks, and his manager says that his work has improved."],
      ],
    },
  },
  speaking: {
    repeat: {
      intro: "You are training to guide new students around the university library. Listen to the head librarian and repeat what she says. Repeat only once.",
      voice: 'ukf',
      sentences: [
        ["Welcome to the main library.", 8],
        ["You can borrow up to ten books.", 8],
        ["The quiet study area is on the third floor.", 9],
        ["Please keep your student card with you at all times.", 10],
        ["If you need a group room, you can reserve one on our website.", 10],
        ["Printers are available on every floor, but color printing costs a little extra.", 12],
        ["Our staff at the information desk will be happy to help you find articles for your research papers.", 12],
      ],
    },
    interview: {
      intro: "You have agreed to take part in a research study about how people learn new skills. You will have a short online interview with a researcher. The researcher will ask you some questions.",
      voice: 'usm',
      questions: [
        "Thank you for speaking with me today. I'd like to start with your own experience. Think of a skill you have learned in the last few years, for work, for study or just for fun. What was it, and how did you learn it?",
        "Interesting. People prefer to learn in different ways. Some like to work through things alone, and others need a teacher or a group. Which way works best for you, and why?",
        "Thank you. Now I'd like your opinion. Some people say that making mistakes is the most important part of learning. Others say that mistakes only teach bad habits. Which view is closer to yours, and why?",
        "Good. Here is my last question. Many employers now pay for their staff to take courses during working hours. Do you think that all companies should be expected to do this? Why or why not?",
      ],
    },
  },
};
