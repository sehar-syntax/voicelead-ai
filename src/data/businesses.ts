import type { Business, CallRecord, Sentiment, TranscriptLine, Urgency } from '../types';

interface CallSeed {
  name: string;
  phone: string;
  duration: number;
  sentiment: Sentiment;
  score: number;
  intent: string;
  value: number;
  urgency: Urgency;
  slot: string | null;
  received: string;
  /** Alternating turns after the greeting, starting with the caller. */
  turns: string[];
}

function buildCall(id: string, company: string, seed: CallSeed): CallRecord {
  const lines = [`Thank you for calling ${company}, this is Ava. How can I help you today?`, ...seed.turns];
  const step = (seed.duration - 8) / lines.length;
  const transcript: TranscriptLine[] = lines.map((text, i) => ({
    speaker: i % 2 === 0 ? 'agent' : 'caller',
    at: Math.round(i * step),
    text,
  }));

  return {
    id,
    name: seed.name,
    phone: seed.phone,
    duration: seed.duration,
    sentiment: seed.sentiment,
    score: seed.score,
    intent: seed.intent,
    dealValue: seed.value,
    urgency: seed.urgency,
    slot: seed.slot,
    receivedAt: seed.received,
    transcript,
  };
}

const build = (prefix: string, company: string, seeds: CallSeed[]) =>
  seeds.map((seed, i) => buildCall(`${prefix}-${i + 1}`, company, seed));

export const BUSINESSES: Business[] = [
  {
    id: 'apex',
    name: 'Apex Dental Clinic',
    city: 'Miami, FL',
    stats: { calls: 1284, callsTrend: 18.4, hotLeads: 342, booked: 189, avgTicket: 500 },
    calls: build('apex', 'Apex Dental Clinic', [
      {
        name: 'Maria Gonzalez', phone: '(305) 555-0142', duration: 134, sentiment: 'Urgent', score: 96,
        intent: 'Emergency visit for a cracked molar', value: 1450, urgency: 'High',
        slot: 'Today, 4:30 PM', received: '12 min ago',
        turns: [
          'Hi, I cracked a back tooth at lunch and it really hurts.',
          'I am sorry to hear that. Do you have any swelling, fever, or bleeding that will not stop?',
          'No swelling or bleeding, just sharp pain when I bite.',
          'Understood. Are you a current patient, and will you be using dental insurance?',
          'New patient. I have a PPO plan.',
          'We have an emergency slot today at 4:30 PM. Shall I book it for you?',
          'Yes please, that works.',
          'Booked. I will text you the address and intake form. Please avoid chewing on that side.',
        ],
      },
      {
        name: 'James Whitfield', phone: '(786) 555-0119', duration: 188, sentiment: 'Positive', score: 92,
        intent: 'Invisalign consultation', value: 4800, urgency: 'Medium',
        slot: 'Thu, Jan 7, 10:00 AM', received: '48 min ago',
        turns: [
          'I have been thinking about Invisalign. Do you offer it?',
          'We do. Have you had braces or aligner treatment before?',
          'Braces as a teenager, and things have shifted since.',
          'That is very common. Is there a date you would like to be finished by?',
          'My wedding is in October, so before then.',
          'A consultation is the best next step. I have Thursday, January 7 at 10 AM.',
          'Perfect, put me down.',
          'You are booked. The orthodontic team will review your timeline at that visit.',
        ],
      },
      {
        name: 'Priya Raman', phone: '(305) 555-0177', duration: 112, sentiment: 'Positive', score: 82,
        intent: 'Cleaning and exam for two children', value: 620, urgency: 'Low',
        slot: 'Sat, Jan 9, 9:15 AM', received: '2 hr ago',
        turns: [
          'Can I book cleanings for my two kids on a weekend?',
          'Of course. How old are they, and have they visited us before?',
          'Six and nine. It would be their first time with you.',
          'I can seat them back to back on Saturday, January 9, starting at 9:15.',
          'That is ideal.',
          'Both are reserved. I will send the new patient forms to this number.',
        ],
      },
      {
        name: 'Derek Olsen', phone: '(954) 555-0103', duration: 96, sentiment: 'Inquiry', score: 68,
        intent: 'Dental implant pricing', value: 3900, urgency: 'Low',
        slot: null, received: '3 hr ago',
        turns: [
          'What does a single implant cost there?',
          'It depends on the bone and the crown, so the dentist confirms it after an exam. Are you replacing a tooth that is already missing?',
          'Yes, it was pulled last year. I am comparing a few places.',
          'Would you like a consultation, or a follow up call from our treatment coordinator?',
          'Have the coordinator call me next week.',
          'I have noted that and passed your question to the coordinator.',
        ],
      },
      {
        name: 'Lena Fischer', phone: '(305) 555-0164', duration: 143, sentiment: 'Urgent', score: 88,
        intent: 'Lost filling with sensitivity', value: 380, urgency: 'High',
        slot: 'Tomorrow, 8:00 AM', received: 'Yesterday',
        turns: [
          'A filling fell out and cold water is painful.',
          'That sounds uncomfortable. Is there any swelling or fever?',
          'No, only sensitivity.',
          'Which tooth is it, and when did the filling come out?',
          'Lower left, about an hour ago.',
          'The earliest opening is tomorrow at 8 AM. Should I hold it?',
          'Yes, thank you.',
          'It is yours. If swelling or fever starts tonight, seek urgent care right away.',
        ],
      },
      {
        name: 'Unknown Caller', phone: '(561) 555-0188', duration: 47, sentiment: 'Inquiry', score: 41,
        intent: 'Opening hours question', value: 0, urgency: 'Low',
        slot: null, received: 'Yesterday',
        turns: [
          'Are you open on Sundays?',
          'We are closed Sundays, and open Saturdays from 9 AM to 2 PM. Can I book anything for you?',
          'No, just checking. Thanks.',
          'You are welcome. Have a great day.',
        ],
      },
    ]),
    queue: build('apex-live', 'Apex Dental Clinic', [
      {
        name: 'Sofia Alvarez', phone: '(305) 555-0126', duration: 121, sentiment: 'Positive', score: 94,
        intent: 'Veneers consultation', value: 7200, urgency: 'Medium',
        slot: 'Fri, Jan 8, 2:00 PM', received: 'Just now',
        turns: [
          'I would like to talk to someone about veneers.',
          'Happy to help. How many teeth are you thinking about, and is there an event you are planning for?',
          'The front six, ideally before April.',
          'I have a cosmetic consultation on Friday, January 8 at 2 PM.',
          'Book it, please.',
          'Done. A confirmation text is on its way.',
        ],
      },
      {
        name: 'Marcus Bell', phone: '(786) 555-0151', duration: 104, sentiment: 'Urgent', score: 97,
        intent: 'Knocked out crown before travel', value: 1300, urgency: 'High',
        slot: 'Today, 5:45 PM', received: 'Just now',
        turns: [
          'My crown came off and I fly out tomorrow morning.',
          'Let us get you seen today. Do you still have the crown, and is there severe pain?',
          'I have it. Mild pain only.',
          'Please keep it safe. I can book you at 5:45 this evening.',
          'I will be there.',
          'Confirmed. Bring the crown with you.',
        ],
      },
    ]),
  },
  {
    id: 'summit',
    name: 'Summit Roofing & Solar',
    city: 'Austin, TX',
    stats: { calls: 862, callsTrend: 12.1, hotLeads: 214, booked: 97, avgTicket: 2400 },
    calls: build('summit', 'Summit Roofing and Solar', [
      {
        name: 'Robert Hale', phone: '(512) 555-0134', duration: 171, sentiment: 'Urgent', score: 98,
        intent: 'Active roof leak after a storm', value: 8500, urgency: 'High',
        slot: 'Today, 3:00 PM', received: '6 min ago',
        turns: [
          'Water is coming through my ceiling after last night.',
          'Let us move quickly. Is anyone in danger, and is water near any electrical fixtures?',
          'No, it is in the hallway, away from the lights. I put a bucket under it.',
          'Good. What is the property address area, and do you own the home?',
          'Round Rock, and yes, I own it.',
          'A crew lead can inspect and tarp today at 3 PM. Does that work?',
          'Yes, please hurry.',
          'You are scheduled. Take photos of the damage for your insurer if it is safe to do so.',
        ],
      },
      {
        name: 'Angela Brooks', phone: '(512) 555-0171', duration: 204, sentiment: 'Positive', score: 93,
        intent: 'Solar panel installation quote', value: 24000, urgency: 'Medium',
        slot: 'Wed, Jan 6, 11:00 AM', received: '35 min ago',
        turns: [
          'We want a quote for solar. Our summer bills are brutal.',
          'I can help. Roughly what is your monthly electric bill in summer?',
          'Around 340 dollars.',
          'Thank you. How old is your roof, and do you own the home?',
          'We own it. The roof was replaced four years ago.',
          'Great. A site assessment is free. How is Wednesday, January 6 at 11 AM?',
          'That works for both of us.',
          'Booked. Please have a recent utility bill handy.',
        ],
      },
      {
        name: 'Luis Ortega', phone: '(737) 555-0108', duration: 139, sentiment: 'Positive', score: 84,
        intent: 'Full roof replacement estimate', value: 14500, urgency: 'Medium',
        slot: 'Fri, Jan 8, 9:00 AM', received: '1 hr ago',
        turns: [
          'My shingles are curling and I think it is time to replace the roof.',
          'How old is the current roof?',
          'About twenty two years.',
          'Are you planning to file an insurance claim or pay directly?',
          'Paying directly, probably with financing.',
          'I can book an estimator for Friday, January 8 at 9 AM.',
          'Sounds good.',
          'Confirmed. The estimator will bring financing options.',
        ],
      },
      {
        name: 'Hannah Cole', phone: '(512) 555-0193', duration: 92, sentiment: 'Inquiry', score: 63,
        intent: 'Gutter repair question', value: 750, urgency: 'Low',
        slot: null, received: '4 hr ago',
        turns: [
          'Do you repair gutters, or only roofs?',
          'We handle gutters as part of roofing work. Is there damage now?',
          'One section is sagging. Not a rush.',
          'Would you like a visit, or a text with next steps?',
          'A text is fine.',
          'Sent. Reply with a photo whenever you are ready.',
        ],
      },
      {
        name: 'Tom Ridley', phone: '(830) 555-0116', duration: 126, sentiment: 'Urgent', score: 86,
        intent: 'Hail damage inspection', value: 11000, urgency: 'High',
        slot: 'Tomorrow, 10:30 AM', received: 'Yesterday',
        turns: [
          'We had hail and my neighbors are all getting inspections.',
          'I can arrange one. Do you see missing shingles or any leaks?',
          'A few shingles are in the yard. No leaks yet.',
          'Has your insurance claim been opened?',
          'Not yet.',
          'An inspector can come tomorrow at 10:30 and document what they find.',
          'Please do.',
          'You are on the schedule.',
        ],
      },
      {
        name: 'Vendor Call', phone: '(214) 555-0182', duration: 39, sentiment: 'Inquiry', score: 18,
        intent: 'Supplier sales pitch', value: 0, urgency: 'Low',
        slot: null, received: 'Yesterday',
        turns: [
          'I am calling to offer a discount on marketing services.',
          'I can take a message for the office manager. What company are you with?',
          'I will just email.',
          'Thank you for calling.',
        ],
      },
    ]),
    queue: build('summit-live', 'Summit Roofing and Solar', [
      {
        name: 'Carmen Ibarra', phone: '(512) 555-0147', duration: 133, sentiment: 'Positive', score: 95,
        intent: 'Solar plus battery backup', value: 31000, urgency: 'Medium',
        slot: 'Thu, Jan 7, 1:00 PM', received: 'Just now',
        turns: [
          'I am interested in solar with a battery for outages.',
          'Good choice to ask about both. Do you own the home, and what is your average bill?',
          'I own it. About 280 a month.',
          'A free site assessment is open Thursday, January 7 at 1 PM.',
          'Let us do it.',
          'Booked. You will receive a confirmation text.',
        ],
      },
      {
        name: 'Greg Nolan', phone: '(737) 555-0165', duration: 98, sentiment: 'Urgent', score: 91,
        intent: 'Fallen limb damaged the roof', value: 6200, urgency: 'High',
        slot: 'Today, 4:15 PM', received: 'Just now',
        turns: [
          'A tree limb just went through part of my roof.',
          'Is everyone safe, and is anything near power lines?',
          'Everyone is fine. No lines nearby.',
          'A crew can be there at 4:15 to secure it.',
          'Please send them.',
          'They are scheduled. Stay clear of the damaged room.',
        ],
      },
    ]),
  },
  {
    id: 'elite',
    name: 'Elite MedSpa',
    city: 'London, UK',
    stats: { calls: 1047, callsTrend: 22.7, hotLeads: 298, booked: 176, avgTicket: 650 },
    calls: build('elite', 'Elite MedSpa', [
      {
        name: 'Charlotte Hughes', phone: '+44 20 7946 0142', duration: 158, sentiment: 'Positive', score: 95,
        intent: 'Bridal skin treatment package', value: 2400, urgency: 'Medium',
        slot: 'Tue, Jan 5, 5:30 PM', received: '9 min ago',
        turns: [
          'I am getting married in June and want a skin plan.',
          'Congratulations. What would you most like to improve?',
          'Texture and a bit of pigmentation.',
          'Have you had any clinical treatments in the past six months?',
          'Just a couple of facials.',
          'A consultation lets our practitioner build the plan. Tuesday, January 5 at 5:30 PM is free.',
          'Lovely, book me in.',
          'Done. You will get a short medical history form beforehand.',
        ],
      },
      {
        name: 'Aisha Khan', phone: '+44 7700 900318', duration: 117, sentiment: 'Positive', score: 90,
        intent: 'Laser hair removal course', value: 1200, urgency: 'Low',
        slot: 'Mon, Jan 11, 12:00 PM', received: '1 hr ago',
        turns: [
          'How many sessions does laser hair removal usually take?',
          'It varies by area and hair type, often six or more. A patch test comes first. Which area are you considering?',
          'Lower legs.',
          'I can book a consultation and patch test on Monday, January 11 at noon.',
          'Yes please.',
          'Reserved. Please avoid tanning before the visit.',
        ],
      },
      {
        name: 'Oliver Grant', phone: '+44 7700 900457', duration: 101, sentiment: 'Urgent', score: 79,
        intent: 'Redness after a recent treatment', value: 0, urgency: 'High',
        slot: 'Today, 6:00 PM', received: '2 hr ago',
        turns: [
          'I had a treatment with you yesterday and my cheek is still very red.',
          'I am sorry. Is there blistering, severe pain, swelling, or any trouble breathing?',
          'No, just warm and red.',
          'I am flagging this for our clinician now and can hold a review at 6 PM.',
          'Thank you, I will come in.',
          'Booked. If symptoms worsen before then, seek medical help immediately.',
        ],
      },
      {
        name: 'Emily Watson', phone: '+44 20 7946 0199', duration: 86, sentiment: 'Inquiry', score: 72,
        intent: 'Gift voucher enquiry', value: 200, urgency: 'Low',
        slot: null, received: '5 hr ago',
        turns: [
          'Do you sell gift vouchers?',
          'We do, for any amount or treatment. Is it for a particular occasion?',
          'My mum has a birthday this month.',
          'I can text you a link to choose a voucher.',
          'That would be great.',
          'Sent to this number.',
        ],
      },
      {
        name: 'Daniel Price', phone: '+44 7700 900622', duration: 149, sentiment: 'Positive', score: 87,
        intent: 'Body contouring consultation', value: 1800, urgency: 'Medium',
        slot: 'Fri, Jan 8, 4:00 PM', received: 'Yesterday',
        turns: [
          'I am curious about non surgical body contouring.',
          'Happy to help. Which area are you thinking about?',
          'Mainly the stomach.',
          'Do you have any medical conditions or implants our practitioner should know about?',
          'None.',
          'The next consultation is Friday, January 8 at 4 PM.',
          'I will take it.',
          'You are booked. Suitability is confirmed at the consultation.',
        ],
      },
      {
        name: 'Grace Lin', phone: '+44 7700 900784', duration: 58, sentiment: 'Inquiry', score: 46,
        intent: 'Parking and directions', value: 0, urgency: 'Low',
        slot: null, received: 'Yesterday',
        turns: [
          'Is there parking near the clinic?',
          'There is paid public parking nearby. Would you like directions by text?',
          'Yes please.',
          'Sent. Is there anything else I can help with?',
          'No, that is all.',
        ],
      },
    ]),
    queue: build('elite-live', 'Elite MedSpa', [
      {
        name: 'Isabella Moore', phone: '+44 7700 900815', duration: 109, sentiment: 'Positive', score: 93,
        intent: 'Anti wrinkle consultation', value: 950, urgency: 'Medium',
        slot: 'Wed, Jan 6, 3:00 PM', received: 'Just now',
        turns: [
          'I would like a consultation about fine lines.',
          'Of course. Have you had any injectable treatments before?',
          'No, this would be my first.',
          'Our prescriber has Wednesday, January 6 at 3 PM.',
          'That suits me.',
          'Booked. A medical history form is on its way.',
        ],
      },
      {
        name: 'Henry Adeyemi', phone: '+44 20 7946 0176', duration: 95, sentiment: 'Positive', score: 91,
        intent: 'Membership sign up', value: 1500, urgency: 'Low',
        slot: 'Thu, Jan 7, 6:30 PM', received: 'Just now',
        turns: [
          'Can I join your monthly skin membership?',
          'Absolutely. Are you an existing client?',
          'Yes, I visited in November.',
          'Your review can be Thursday, January 7 at 6:30 PM.',
          'Perfect.',
          'All set. See you then.',
        ],
      },
    ]),
  },
];
