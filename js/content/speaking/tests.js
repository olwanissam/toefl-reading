// Three complete Speaking sections that are not part of a mock. Sentence lengths and the order of
// question types follow the official ETS practice sets.
import { interviewTask, repeatTask } from './patterns.js';

export const SPEAKING_TESTS = [
  { id: 'st1', title: 'Speaking test 1', speaking: {
    repeat: repeatTask('usf', 'You are learning to help visitors at the campus art gallery.', [
      'Welcome to the campus art gallery.',
      'Paintings are in the main hall.',
      'You can find the sculptures beside the garden door.',
      'Please do not lean on the walls or the glass cases.',
      'Photographs are allowed, but please turn off the flash.',
      'Our student guides give free tours every Tuesday and Thursday afternoon.',
      'If you would like a catalog, you can pick one up at the front desk.',
    ]),
    interview: interviewTask('aum', 'reading habits', [
      ['experience', "Thank you for taking part in this study. Today, I'd like to talk about reading. First, please tell me about something you have read recently, such as a book, an article or a magazine. What was it about, and why did you read it?"],
      ['preference', 'I see. Some people like to read on paper, and others prefer to read on a screen. Which do you prefer, and why?'],
      ['agree', 'Interesting. Some people believe that children learn more from books than from videos. Do you agree or disagree, and why?'],
      ['solutions', 'Good points. Lastly, many people say that they would like to read more, but they never find the time. What are one or two things that could help people read more often? Give reasons for your answer.'],
    ]),
  } },
  { id: 'st2', title: 'Speaking test 2', speaking: {
    repeat: repeatTask('usm', 'You are training to work at the reception desk of the campus health center.', [
      'The health center opens at eight.',
      'Please sign in at the desk.',
      'The waiting room is at the end of the hall.',
      'Nurses are available all day without an appointment.',
      'You will need your student ID and your insurance number.',
      'Please call us a day ahead if you have to cancel.',
      'When the doctor is ready to see you, your name will appear on the screen.',
    ]),
    interview: interviewTask('caf', 'homes and neighborhoods', [
      ['experience', "Thank you for speaking with me today. I'd like to ask you some questions about where people live. First, can you describe the place where you live now? What do you like about it?"],
      ['preference', 'Great. Imagine that you could choose between a small apartment in the city center and a larger one far away from it. Which would you choose, and why?'],
      ['agree', 'OK. Next, some people say that it is important to know your neighbors well. Do you agree or disagree, and why?'],
      ['policy', 'Good points. Let me ask you one final question. In many cities, rents have become very high. Do you think that city governments should limit how much rent people have to pay? Why or why not?'],
    ]),
  } },
  { id: 'st3', title: 'Speaking test 3', speaking: {
    repeat: repeatTask('ukm', 'You are learning to show new students around a chemistry laboratory.', [
      'This is the chemistry laboratory.',
      'The gloves are by the door.',
      'Never bring food or open drinks into the laboratory.',
      'You must always wear a lab coat in here.',
      'The sinks for washing equipment are along the back wall.',
      'Report any broken glass to an instructor as soon as possible.',
      'After you have finished your experiment, please put all the chemicals back in the cabinet.',
    ]),
    interview: interviewTask('usf', 'shopping habits', [
      ['experience', "Thank you for joining the study. Today, I'd like to ask you about shopping. First, please think of something that you bought recently. What was it, and how did you choose it?"],
      ['preference', 'I see. Some people decide quickly when they buy something. Others compare many products and prices first. Which type of person are you, and why?'],
      ['agree', "Interesting. Some people believe that advertising makes us buy things that we don't really need. Do you agree or disagree, and why?"],
      ['solutions', 'Good points. Lastly, more and more people shop online instead of going to stores. How do you think this might affect downtown areas in positive ways and negative ways? Please give one example of each.'],
    ]),
  } },
];
