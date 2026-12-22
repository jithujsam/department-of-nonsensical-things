/**
 * CENTRAL DEPARTMENTAL CONFIGURATION & CONTENT
 * Pricing is defined here so rates can be updated in a single place.
 */

export const PRICING_PLANS = [
  {
    id: 'monthly',
    code: 'APPT-01',
    name: 'Monthly Correspondence',
    durationLabel: '1 Month',
    price: 499,
    currency: 'INR',
    billingNote: 'Per monthly dispatch',
    effectiveMonthly: 499,
    savingsText: null,
    summary: 'For citizens who wish to evaluate our administrative seriousness on a trial basis.',
    included: [
      'Letter from the Head of Department',
      'Four thematic departmental contributions',
      'Physical Reply Card (postage instructions enclosed)',
      'Occasional surprises as deemed necessary',
    ],
    recommended: false,
  },
  {
    id: 'quarterly',
    code: 'APPT-03',
    name: 'Three-Month Appointment',
    durationLabel: '3 Months',
    price: 1399,
    currency: 'INR',
    billingNote: 'One-time fee for 3 monthly dispatches',
    effectiveMonthly: 466,
    savingsText: 'Save ₹98',
    summary: 'Sufficient time to observe at least one ongoing departmental investigation unfold.',
    included: [
      'Three consecutive monthly envelopes',
      'All four departmental contributions per issue',
      'Priority filing of returned Reply Cards',
      'Unofficial Correspondent Reference Number',
    ],
    recommended: true,
  },
  {
    id: 'biannual',
    code: 'APPT-06',
    name: 'Six-Month Tenure',
    durationLabel: '6 Months',
    price: 2699,
    currency: 'INR',
    billingNote: 'One-time fee for 6 monthly dispatches',
    effectiveMonthly: 450,
    savingsText: 'Save ₹295',
    summary: 'Recommended for individuals comfortable receiving peculiar mail during both monsoon and winter.',
    included: [
      'Six consecutive monthly envelopes',
      'All four departmental contributions per issue',
      'Periodic supplementary memoranda',
      'Eligibility for archival re-issues',
    ],
    recommended: false,
  },
  {
    id: 'annual',
    code: 'APPT-12',
    name: 'Annual Commission',
    durationLabel: '12 Months',
    price: 4999,
    currency: 'INR',
    billingNote: 'One-time fee for 12 monthly dispatches',
    effectiveMonthly: 417,
    savingsText: 'Save ₹989',
    summary: 'Full-year institutional standing. Includes an official identification artefact upon filing.',
    included: [
      'Twelve consecutive monthly envelopes',
      'Printed Unofficial Correspondent ID Card',
      'Guaranteed inclusion of annual ledger index',
      'Direct reply acknowledgment from the Registry',
    ],
    recommended: false,
  },
];

export const DEPARTMENT_NOTICES = [
  {
    ref: 'NTC/2026/114',
    text: 'We regret to inform you that the department has been unable to establish the whereabouts of the original Tuesday. Investigations remain ongoing.',
  },
  {
    ref: 'NTC/2026/118',
    text: 'Correspondents are advised not to fold Reply Cards into paper aeroplanes prior to posting. The postal service has lodged a mild objection.',
  },
  {
    ref: 'NTC/2026/121',
    text: 'The ceiling fan in Room 14 now rotates at three distinct speeds: slow, slower, and contemplative. Maintenance has been notified.',
  },
];

export const DIVISIONS = [
  {
    code: 'DIV-I',
    name: 'Bureau of Unfinished Measurements',
    lead: 'S. Venkataraman',
    purpose: 'Documents quantities that resist polite rounding — such as the exact length of an awkward silence or the cooling rate of railway tea.',
    artifactType: 'Field Log & Data Sheet',
  },
  {
    code: 'DIV-II',
    name: 'Office of Minor Anomalies',
    lead: 'Meera Deshmukh',
    purpose: 'Records ordinary occurrences that feel slightly misplaced: left-handed staircases, unscheduled sparrows, and doors that open inwards for no clear reason.',
    artifactType: 'Illustrated Observation',
  },
  {
    code: 'DIV-III',
    name: 'Section for Administrative Puzzles',
    lead: 'Arjun Chatterjee',
    purpose: 'Designs quiet, paper-based exercises originally intended to test clerical patience. Released to citizens without an official answer key.',
    artifactType: 'Printed Problem Folio',
  },
  {
    code: 'DIV-IV',
    name: 'Sub-Committee on Forgotten Correspondence',
    lead: 'Rukmini Nair',
    purpose: 'Recovers, annotates, and reproduces unsent memos, marginalia, and misdirected postcards discovered inside old filing cabinets.',
    artifactType: 'Archival Facsimile',
  },
];

export const EMPLOYEES = [
  {
    id: 'head',
    name: 'A. K. Subramanian',
    role: 'Head of Department (Acting, Since 1998)',
    room: 'Room 01 — Corner Annex',
    initials: 'AKS',
    division: 'Office of the Head',
    temperament: 'Measured, impeccably punctual, deeply suspicious of ballpoint pens.',
    responsibility: 'Drafts the opening monthly letter, approves envelope seal ink density, and decides when a matter warrants a third staple.',
    statement: 'It has never been proven that we are unnecessary. Until such proof is submitted in triplicate, we shall continue to post letters.',
  },
  {
    id: 'venkataraman',
    name: 'S. Venkataraman',
    role: 'Senior Clerk of Unfinished Measurements',
    room: 'Room 04 — Near the Water Cooler',
    initials: 'SV',
    division: 'Bureau of Unfinished Measurements',
    temperament: 'Patient, literal-minded, carries two rulers of slightly differing lengths.',
    responsibility: 'Compiles monthly quantitative observations and maintains the department’s Ledger of Mildly Concerning Trends.',
    statement: 'Fourteen minutes is not “about fifteen minutes.” It is fourteen minutes, and it should be respected accordingly.',
  },
  {
    id: 'deshmukh',
    name: 'Meera Deshmukh',
    role: 'Observer-in-Charge, Minor Anomalies',
    room: 'Room 07 — East Corridor',
    initials: 'MD',
    division: 'Office of Minor Anomalies',
    temperament: 'Quietly observant, drinks black coffee without sugar, refuses to explain her filing system.',
    responsibility: 'Reviews incoming Reply Cards and logs unusual civic details reported by unofficial correspondents.',
    statement: 'The city is full of objects that have lost their instructions. I simply take attendance.',
  },
  {
    id: 'chatterjee',
    name: 'Arjun Chatterjee',
    role: 'Custodian of Administrative Puzzles',
    room: 'Room 11 — Adjacent to the Stairs',
    initials: 'AC',
    division: 'Section for Administrative Puzzles',
    temperament: 'Amused by procedure, fond of circular forms, owns forty-three rubber stamps.',
    responsibility: 'Constructs each month’s paper puzzle, cipher, or logical detour — all solvable with a pencil and modest stubbornness.',
    statement: 'If a form is too easy to understand, people finish it before noticing the joke.',
  },
  {
    id: 'nair',
    name: 'Rukmini Nair',
    role: 'Archivist & Keeper of Misplaced Paper',
    room: 'Basement Vault B (Do Not Knock)',
    initials: 'RN',
    division: 'Sub-Committee on Forgotten Correspondence',
    temperament: 'Protective of cotton twine, skeptical of digital backups, remembers the exact year every drawer jammed.',
    responsibility: 'Curates archival facsimiles, selects occasional surprises, and oversees physical dispatch assembly.',
    statement: 'Paper does not crash, ask for updates, or forget who sent it. It merely turns slightly softer with age.',
  },
];

export const ENVELOPE_CONTENTS = [
  {
    code: 'A',
    title: 'Letter from the Head',
    description: 'A short, typewritten-style monthly letter establishing the current departmental predicament and introducing the month’s theme.',
    detail: 'Printed on warm 120gsm uncoated cotton paper.',
  },
  {
    code: 'B',
    title: 'Four Departmental Contributions',
    description: 'One folio from each division — combining an observation, a measurement log, a quiet paper puzzle, and an archival document.',
    detail: 'All four pieces connect to the central theme of the month.',
  },
  {
    code: 'C',
    title: 'The Reply Card',
    description: 'A physical postcard inviting you to vote on internal matters, report a local anomaly, or submit your solution to the Registry.',
    detail: 'Selected replies are cited in future dispatches.',
  },
  {
    code: 'D',
    title: 'Occasional Surprises',
    description: 'Employee identification slips, errata sheets, numbered seals, or small printed artefacts included whenever the budget permits.',
    detail: 'Never announced in advance.',
  },
];

export const ARCHIVE_RECORDS = [
  {
    id: 'DISP-019',
    issue: 'Dispatch No. 019',
    date: 'November 2026',
    category: 'Dispatch',
    title: 'On the Question of Missing Tuesdays',
    excerpt: 'An inquiry launched after two clerks separately arrived at the office believing it was Wednesday. Includes a reprinted transit timetable with one unexplained column.',
    annotation: 'Registry Note: Three correspondents wrote in claiming they had found Tuesday in Pune. No physical proof was attached.',
    division: 'Bureau of Unfinished Measurements',
    status: 'Archived',
  },
  {
    id: 'NTC-088',
    issue: 'Internal Notice No. 088',
    date: 'October 2026',
    category: 'Notice',
    title: 'Circular Regarding the Use of Polite Exclamation Marks',
    excerpt: 'Effective immediately, exclamation marks are rationed to one per fiscal quarter. Exceptions require written approval from the Acting Head.',
    annotation: 'Margin Pencil: Approved after someone submitted a memo titled “The Printer Is Working Again!”',
    division: 'Office of the Head',
    status: 'Active Policy',
  },
  {
    id: 'DISP-018',
    issue: 'Dispatch No. 018',
    date: 'September 2026',
    category: 'Dispatch',
    title: 'A Catalogue of Unclaimed Umbrellas & Alibis',
    excerpt: 'Catalogues eleven umbrellas left in the waiting room between 1984 and 2025, alongside the remarkably specific weather predictions attributed to their owners.',
    annotation: 'Registry Note: Umbrella #07 was returned in August 2026 with a new wooden handle and no explanation.',
    division: 'Office of Minor Anomalies',
    status: 'Archived',
  },
  {
    id: 'MEMO-042',
    issue: 'Employee Memo 042',
    date: 'July 2026',
    category: 'Communication',
    title: 'Re: The Unexplained Hum Behind Cabinet D',
    excerpt: 'Meera Deshmukh reports that Cabinet D hums in B-flat on humid afternoons. Arjun Chatterjee has proposed charging it rent.',
    annotation: 'Registry Note: Proposal tabled indefinitely pending acoustic verification.',
    division: 'Section for Administrative Puzzles',
    status: 'Pending Review',
  },
  {
    id: 'REC-007',
    issue: 'Historical Record 007',
    date: 'March 1994',
    category: 'Record',
    title: 'Minutes of the Committee for Postponing Decisions',
    excerpt: 'A four-page transcript documenting the committee’s unanimous agreement to reconvene next Tuesday to decide whether it should continue meeting.',
    annotation: 'Registry Note: The committee has not been dissolved and technically remains on a tea break.',
    division: 'Sub-Committee on Forgotten Correspondence',
    status: 'Historical',
  },
  {
    id: 'DISP-016',
    issue: 'Dispatch No. 016',
    date: 'June 2026',
    category: 'Dispatch',
    title: 'The Approximate Geography of Quiet Tea Stalls',
    excerpt: 'A folded chart mapping six fictional and two real corners where a cup of tea takes exactly as long to cool as it takes to read a short letter.',
    annotation: 'Registry Note: One correspondent annotated their map with bus numbers that no longer exist.',
    division: 'Bureau of Unfinished Measurements',
    status: 'Archived',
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
