/**
 * SOONISH — THE DEPARTMENT OF MISCELLANEOUS AFFAIRS
 * Central content & product configuration.
 */

export const FOUNDING_BATCH = {
  price: 499,
  priceLabel: '₹499/month',
  batchSize: 10,
  firstDispatchDate: '10 January 2027',
  shippingStatus: 'Domestic shipping details to be confirmed prior to payment collection.',
};

export const PRICING_PLANS = [
  {
    id: 'monthly',
    code: 'FOUNDING BATCH · 01',
    name: 'Founding Correspondent',
    months: 1,
    price: 499,
    effectiveMonthly: 499,
    savings: 0,
    badge: 'FIRST 10',
    accent: 'olive',
    summary: 'Monthly physical correspondence from The Department of Miscellaneous Affairs.',
    included: [
      '1 monthly physical envelope',
      'Letter from the department head + reports & stories',
      'Puzzles, activities & collectible printed pieces',
      'Occasional opportunities to write back',
    ],
  },
];

export const ENVELOPE_CATEGORIES = [
  {
    key: 'read',
    label: 'READ',
    title: 'Letters, reports & stories',
    description: 'Letters from the department head, departmental reports, and curious narratives from a forgotten desk.',
    image: '/images/zine-closeup.jpg',
    itemTag: 'Letter + Report',
  },
  {
    key: 'discover',
    label: 'DISCOVER',
    title: 'Unusual findings',
    description: 'Forgotten stories, peculiar observations, and interesting facts nobody else bothered filing away.',
    image: '/images/envelope-burst.jpg',
    itemTag: 'Field Notes',
  },
  {
    key: 'play',
    label: 'PLAY',
    title: 'Puzzles & activities',
    description: 'Paper puzzles, ciphers, and small activities meant to be solved with an actual pen.',
    image: '/images/zine-closeup.jpg',
    itemTag: 'Puzzle Sheet',
  },
  {
    key: 'keep',
    label: 'KEEP',
    title: 'Collectible artefacts',
    description: 'Printed ephemera, archival slips, and unexpected little objects worth pinning up or keeping in a drawer.',
    image: '/images/envelope-burst.jpg',
    itemTag: 'Collectibles',
  },
  {
    key: 'return',
    label: 'RETURN',
    title: 'Ongoing correspondence',
    description: 'Occasional reply cards and invitations to write back and take part in the department’s ongoing files.',
    image: '/images/envelope-flatlay.jpg',
    itemTag: 'Write Back',
  },
];

export const ARCHIVE_TIMELINE = [
  {
    ref: 'FILE 01 / ORIGIN',
    title: 'Established for the overlooked',
    body: 'The Department of Miscellaneous Affairs was founded to investigate the unusual, the overlooked, and the unnecessarily interesting—matters too small for a ministry, yet too curious to ignore.',
  },
  {
    ref: 'FILE 02 / INTERRUPTION',
    title: 'Quietly forgotten by the rest',
    body: 'Somewhere between budget revisions and reshuffled corridors, the rest of the administration forgot the department existed. The memos stopped arriving. Nobody turned off the desk lamps.',
  },
  {
    ref: 'FILE 03 / CONTINUITY',
    title: 'The employees never stopped',
    body: 'Out of habit, pride, or mild stubbornness, its staff kept logging reports, collecting findings, and stamping documents as though the nation still depended on them.',
  },
  {
    ref: 'FILE 04 / PRESENT DAY',
    title: 'Reaching out by snail mail',
    body: 'Now they are trying to restore the department’s former glory by writing to people outside the building. They chose physical mail largely because they haven’t quite figured out email yet.',
  },
];

/**
 * Existing project character roster (preserved verbatim from source data).
 */
export const EMPLOYEES = [
  {
    id: 'venkataraman',
    name: 'S. Venkataraman',
    role: 'Measurements & Mild Obsessions',
    initials: 'SV',
    portrait: '/images/emp-venkataraman.jpg',
    object: 'Brass stopwatch & kulhad tea',
    habit: 'Times every cup of tea before taking the first sip.',
    bio: 'Times how long railway tea takes to cool and refuses to round fourteen minutes up to fifteen.',
    contribution: 'Field measurements, curious tables & annotated slips.',
    line: '“Numbers have feelings. Mostly annoyance.”',
  },
  {
    id: 'deshmukh',
    name: 'Meera Deshmukh',
    role: 'Minor Anomalies',
    initials: 'MD',
    portrait: '/images/emp-meera.jpg',
    object: 'Magnifying glass & field notebook',
    habit: 'Always keeps a spare pencil tucked in her hair.',
    bio: 'Logs left-handed staircases, unscheduled sparrows, and every weird note mailed in by subscribers.',
    contribution: 'Unusual discoveries & correspondent field reports.',
    line: '“The city is full of objects that lost their instructions.”',
  },
  {
    id: 'chatterjee',
    name: 'Arjun Chatterjee',
    role: 'Puzzles & Paperwork',
    initials: 'AC',
    portrait: '/images/emp-arjun.jpg',
    object: '43 rubber stamps & paper planes',
    habit: 'Stamps envelopes slightly crooked on purpose.',
    bio: 'Owns forty-three rubber stamps and turns simple errands into solvable mini-mysteries.',
    contribution: 'Monthly puzzles, ciphers & bureaucratic activities.',
    line: '“If a form is too easy, you miss the joke.”',
  },
  {
    id: 'nair',
    name: 'Rukmini Nair',
    role: 'Archives & Misplaced Paper',
    initials: 'RN',
    portrait: '/images/emp-rukmini.jpg',
    object: 'Cotton twine & kraft stacks',
    habit: 'Double-knots every parcel before letting it leave.',
    bio: 'Packs every envelope, defends cotton twine, and believes paper never asks for a software update.',
    contribution: 'Assembled envelopes, collectibles & archival packaging.',
    line: '“Paper doesn’t crash. It just gets softer.”',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What exactly is the Department of Miscellaneous Affairs?',
    a: 'It is a fictional government department created by SOONISH. Its employees investigate the unusual, the overlooked, and the unnecessarily interesting—and share their work with subscribers through monthly physical mail.',
  },
  {
    q: 'Is the department real?',
    a: 'The department is fictional. The mail is real. Every month, a physical envelope filled with printed correspondence actually arrives at your doorstep.',
  },
  {
    q: 'What is this mail club?',
    a: 'It is SOONISH’s first product: a monthly physical correspondence club priced at ₹499/month, opening with a founding batch of 10 correspondents.',
  },
  {
    q: 'What will I receive every month?',
    a: 'Each envelope contains a letter from the department head, departmental reports and curious stories, unusual discoveries, puzzles or small activities, collectible printed items, and occasional opportunities to write back.',
  },
  {
    q: 'When will my first envelope be dispatched?',
    a: 'The founding batch of 10 envelopes is scheduled for dispatch on 10 January 2027.',
  },
  {
    q: 'Is shipping included in the price?',
    a: 'To be confirmed: exact shipping inclusion and delivery coverage details are still being finalised and will be confirmed clearly before any payment is collected.',
  },
  {
    q: 'Can I write back to the department?',
    a: 'Yes. Envelopes include occasional opportunities to correspond with the department and send notes back into its ongoing files.',
  },
  {
    q: 'Is this a recurring subscription?',
    a: 'The product is structured as a monthly mail club at ₹499/month. Final billing mechanics (manual renewal vs. automatic recurring payment) will be confirmed once payment integration is connected.',
  },
  {
    q: 'Can I gift a subscription?',
    a: 'To be confirmed: gifting options have not yet been finalised for the founding batch of 10 correspondents.',
  },
  {
    q: 'What happens if my envelope doesn’t arrive?',
    a: 'To be confirmed: the formal replacement and lost-mail policy will be published alongside checkout before the 10 January 2027 dispatch.',
  },
];

export const CLOSER_LOOK_ITEMS = [
  { num: '01', title: 'Letter from the Department Head', desc: 'Opens each month’s dispatch on thick uncoated stock.' },
  { num: '02', title: 'Departmental Reports & Stories', desc: 'Curious narratives and odd little investigations.' },
  { num: '03', title: 'Puzzles & Paper Activities', desc: 'Designed to be solved with a pen, not a screen.' },
  { num: '04', title: 'Collectible Printed Artefacts', desc: 'Postcards, archival slips, and keepsakes.' },
  { num: '05', title: 'Reply Opportunities', desc: 'Write back and become part of the department’s story.' },
];

export const PREVIOUS_EDITIONS = [
  {
    id: 'jan-2027',
    month: 'January 2027',
    tag: 'FOUNDING DISPATCH',
    title: 'Batch 01 — Inaugural Correspondence',
    desc: 'First dispatch for the founding 10 correspondents. Scheduled for 10 January 2027.',
    image: '/images/envelope-burst.jpg',
    isCurrent: true,
  },
];

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateRegistrationNumber() {
  const year = new Date().getFullYear();
  const block = Math.floor(1000 + Math.random() * 9000);
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix = letters[Math.floor(Math.random() * letters.length)];
  return `DMA-${year}-${block}-${suffix}`;
}
