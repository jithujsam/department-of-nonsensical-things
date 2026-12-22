/**
 * THE DEPARTMENT OF NONSENSICAL THINGS — MAIL CLUB DATA
 * Edit pricing, editions, and copy here in one place.
 */

export const PRICING_PLANS = [
  {
    id: 'monthly',
    code: '1 MONTH',
    name: '1 Month',
    months: 1,
    price: 499,
    effectiveMonthly: 499,
    savings: 0,
    badge: null,
    accent: 'neutral',
    summary: 'Try one envelope. No strings attached.',
    included: [
      '1 monthly physical envelope',
      'Mini-zine + letter + 4–6 printed pieces',
      'Physical reply card included',
      'Free shipping across India',
    ],
  },
  {
    id: 'quarterly',
    code: '3 MONTHS',
    name: '3 Months',
    months: 3,
    price: 1399,
    effectiveMonthly: 466,
    savings: 98,
    badge: 'POPULAR',
    accent: 'marigold',
    summary: 'Three consecutive drops. Save ₹98.',
    included: [
      '3 monthly physical envelopes',
      'All 5 categories in every issue',
      'Priority filing of your reply cards',
      'Free shipping across India',
    ],
  },
  {
    id: 'biannual',
    code: '6 MONTHS',
    name: '6 Months',
    months: 6,
    price: 2699,
    effectiveMonthly: 450,
    savings: 295,
    badge: null,
    accent: 'forest',
    summary: 'Half a year of strange post. Save ₹295.',
    included: [
      '6 monthly physical envelopes',
      'All 5 categories in every issue',
      'Occasional bonus archival slips',
      'Free shipping across India',
    ],
  },
  {
    id: 'annual',
    code: '12 MONTHS',
    name: '12 Months',
    months: 12,
    price: 4999,
    effectiveMonthly: 417,
    savings: 989,
    badge: 'BEST VALUE',
    accent: 'terracotta',
    summary: 'Full year + Correspondent ID card. Save ₹989.',
    included: [
      '12 monthly physical envelopes',
      'Printed Correspondent ID card',
      'Annual printed edition index',
      'Free shipping across India',
    ],
  },
];

export const ENVELOPE_CATEGORIES = [
  {
    key: 'read',
    label: 'READ',
    title: 'Mini-zines & stories',
    description: 'Short, funny, slightly absurd essays, field notes, and a monthly letter from the Head of Department.',
    image: '/images/zine-closeup.jpg',
    tint: 'butter',
    itemTag: 'Zine + Letter',
  },
  {
    key: 'discover',
    label: 'DISCOVER',
    title: 'Findings & photos',
    description: 'Peculiar observations, analog-style photo prints, and tiny research slips on things nobody else bothered documenting.',
    image: '/images/envelope-burst.jpg',
    tint: 'sage',
    itemTag: 'Prints + Notes',
  },
  {
    key: 'play',
    label: 'PLAY',
    title: 'Puzzles & ciphers',
    description: 'Crosswords, visual brainteasers, and paper experiments built to be scribbled on with a real pen.',
    image: '/images/zine-closeup.jpg',
    tint: 'blush',
    itemTag: 'Puzzle Sheet',
  },
  {
    key: 'keep',
    label: 'KEEP',
    title: 'Collectible artefacts',
    description: 'Risograph postcards, employee slips, mini posters, and weird official-looking documents you’ll actually pin on your wall.',
    image: '/images/envelope-burst.jpg',
    tint: 'butter',
    itemTag: 'Postcards + Art',
  },
  {
    key: 'return',
    label: 'RETURN',
    title: 'Reply cards',
    description: 'A physical postcard to write back, vote on department drama, or report a tiny anomaly from your own city.',
    image: '/images/envelope-flatlay.jpg',
    tint: 'sage',
    itemTag: 'Write Back',
  },
];

export const CLOSER_LOOK_ITEMS = [
  {
    num: '01',
    title: 'The Head’s Monthly Letter',
    desc: 'Sets the tone for the issue in one crisp page — dry, witty, and printed on thick uncoated stock.',
  },
  {
    num: '02',
    title: 'Departmental Mini-Zine',
    desc: 'A staple-bound pocket read filled with odd lists, micro-essays, and illustrations.',
  },
  {
    num: '03',
    title: 'Paper Puzzle or Cipher',
    desc: 'No apps, no QR codes. Just a grid, a pencil, and a slightly stubborn afternoon.',
  },
  {
    num: '04',
    title: 'Collectible Postcards & Photos',
    desc: 'Colorful prints designed to live on your desk, fridge, or pinboard.',
  },
  {
    num: '05',
    title: 'The Reply Card',
    desc: 'Your ticket into the next issue. We read every card that lands back in our mailbox.',
  },
];

export const EMPLOYEES = [
  {
    id: 'venkataraman',
    name: 'S. Venkataraman',
    role: 'Measurements & Mild Obsessions',
    initials: 'SV',
    color: 'var(--forest)',
    bio: 'Times how long railway tea takes to cool and refuses to round fourteen minutes up to fifteen.',
    line: '“Numbers have feelings. Mostly annoyance.”',
  },
  {
    id: 'deshmukh',
    name: 'Meera Deshmukh',
    role: 'Minor Anomalies',
    initials: 'MD',
    color: 'var(--terracotta)',
    bio: 'Logs left-handed staircases, unscheduled sparrows, and every weird note mailed in by subscribers.',
    line: '“The city is full of objects that lost their instructions.”',
  },
  {
    id: 'chatterjee',
    name: 'Arjun Chatterjee',
    role: 'Puzzles & Paperwork',
    initials: 'AC',
    color: 'var(--marigold)',
    bio: 'Owns forty-three rubber stamps and turns simple errands into solvable mini-mysteries.',
    line: '“If a form is too easy, you miss the joke.”',
  },
  {
    id: 'nair',
    name: 'Rukmini Nair',
    role: 'Archives & Misplaced Paper',
    initials: 'RN',
    color: '#2d3a4a',
    bio: 'Packs every envelope, defends cotton twine, and believes paper never asks for a software update.',
    line: '“Paper doesn’t crash. It just gets softer.”',
  },
];

export const PREVIOUS_EDITIONS = [
  {
    id: 'jan-2027',
    month: 'January 2027',
    tag: 'LATEST DROP',
    title: 'The Missing Tuesday Issue',
    desc: 'Sample edition mockup — transit timetables, a crossword about excuses, and two risograph postcards.',
    image: '/images/envelope-burst.jpg',
    tint: 'butter',
    isCurrent: true,
  },
  {
    id: 'dec-2026',
    month: 'December 2026',
    tag: 'ARCHIVE #03',
    title: 'Unclaimed Umbrellas & Alibis',
    desc: 'Sample edition mockup — weather forecasts that aged terribly, plus a pocket mini-zine of rainy-day observations.',
    image: '/images/zine-closeup.jpg',
    tint: 'sage',
    isCurrent: false,
  },
  {
    id: 'nov-2026',
    month: 'November 2026',
    tag: 'ARCHIVE #02',
    title: 'Quiet Tea Stalls of Nowhere',
    desc: 'Sample edition mockup — illustrated field notes, a folded tea-cooling chart, and a stamped reply card.',
    image: '/images/envelope-flatlay.jpg',
    tint: 'blush',
    isCurrent: false,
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
  return `DNT-${year}-${block}-${suffix}`;
}
