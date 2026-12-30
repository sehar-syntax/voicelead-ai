interface Playbook {
  match: RegExp;
  service: string;
  qualify: string[];
  close: string;
  guardrail: string;
}

const PLAYBOOKS: Playbook[] = [
  {
    match: /real\s*estate|realt|property|brokerage/i,
    service: 'your property search',
    qualify: ['Are you looking to buy, sell, or rent?', 'Which area and budget range do you have in mind?', 'When would you like to move?'],
    close: 'book a viewing or a call with a property advisor',
    guardrail: 'Do not quote valuations or promise availability.',
  },
  {
    match: /law|legal|attorney|solicitor/i,
    service: 'your legal matter',
    qualify: ['What type of matter is this?', 'Is there a deadline or court date coming up?', 'Who else is involved, so we can run a conflict check?'],
    close: 'book a consultation with an attorney',
    guardrail: 'Never give legal advice or comment on the likely outcome.',
  },
  {
    match: /dental|dentist|orthodon/i,
    service: 'your dental care',
    qualify: ['Are you in pain, or is this a routine visit?', 'Are you a new or existing patient?', 'Will you be using dental insurance?'],
    close: 'book the earliest suitable chair time',
    guardrail: 'For severe swelling, fever, or uncontrolled bleeding, direct the caller to emergency care.',
  },
  {
    match: /clinic|medical|doctor|health|physio|spa|aesthetic|salon/i,
    service: 'your appointment',
    qualify: ['Which treatment or concern is this about?', 'Have you visited us before?', 'Which days and times suit you best?'],
    close: 'book a consultation',
    guardrail: 'Do not diagnose. Send any emergency to local emergency services.',
  },
  {
    match: /roof|solar|hvac|plumb|electric|contractor|construction|clean/i,
    service: 'your property',
    qualify: ['What is the problem, and is it urgent?', 'Do you own the property, and where is it?', 'Are you paying directly, financing, or claiming on insurance?'],
    close: 'schedule an on-site estimate',
    guardrail: 'If there is a safety hazard, tell the caller to contact emergency services first.',
  },
  {
    match: /restaurant|cafe|hotel|catering/i,
    service: 'your reservation',
    qualify: ['What date and time would you like?', 'How many guests?', 'Any dietary needs or a special occasion?'],
    close: 'confirm the reservation',
    guardrail: 'Do not guarantee allergen safety. Pass allergy questions to staff.',
  },
];

const DEFAULT_PLAYBOOK: Playbook = {
  match: /.*/,
  service: 'your enquiry',
  qualify: ['What can we help you with today?', 'When do you need this by?', 'Do you have a budget range in mind?'],
  close: 'book a discovery call',
  guardrail: 'If unsure, take a message and hand off to a team member.',
};

export function generateScript(niche: string): string {
  const clean = niche.trim().replace(/\s+/g, ' ');
  const playbook = PLAYBOOKS.find((p) => p.match.test(clean)) ?? DEFAULT_PLAYBOOK;
  const [business, ...rest] = clean.split(/ in /i);
  const location = rest.join(' in ');
  const where = location ? ` here in ${location}` : '';

  return [
    'STEP 1: GREETING',
    `"Thank you for calling our ${business.toLowerCase()}${where}. This is Ava, the virtual receptionist. I can help with ${playbook.service}. May I have your name and the best number to reach you?"`,
    '',
    'STEP 2: QUALIFICATION',
    ...playbook.qualify.map((q, i) => `${i + 1}. "${q}"`),
    '',
    'STEP 3: BOOKING AND HANDOFF',
    `"Thank you. The next step is to ${playbook.close}. I have openings tomorrow morning and afternoon. Which do you prefer?"`,
    'After booking: send a text confirmation and log the lead in the CRM.',
    '',
    `GUARDRAIL: ${playbook.guardrail}`,
  ].join('\n');
}
