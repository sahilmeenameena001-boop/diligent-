// All site copy. Facts come from diligentlawyers.in (Home, About, Contact, Disclaimer), reworded.
// No superlatives or result claims: the Bar Council of India restricts advocates' advertising.

export const site = {
  firm: 'Diligent Lawyers',
  legal: 'Diligent Lawyers Law Firm',
  founded: 1999,
  lead: 'Advocate Amit Sharma',
  email: 'connect@diligentlawyers.in',
  tagline: 'Your issue is our responsibility.',
};

export const offices = [
  {
    city: 'New Delhi',
    role: 'Head office',
    address: ['B-108, Malviya Nagar', 'New Delhi'],
    phone: '+91 99582 99393',
    tel: '+919958299393',
    coords: '28.5355° N, 77.2100° E',
  },
  {
    city: 'Gurugram',
    role: 'Branch office',
    address: ['138, Centrum Plaza', 'Gurugram, Haryana'],
    phone: null, // no separate number published; the card points to the Delhi line
    tel: '+919958299393',
    coords: '28.4595° N, 77.0266° E',
  },
  {
    city: 'Bengaluru',
    role: 'Branch office',
    address: ['123, Sri Skanda, 1st AA Cross', '2nd H Main, Kasturi Nagar, Bengaluru'],
    phone: '+91 99580 11650',
    tel: '+919958011650',
    coords: '13.0035° N, 77.6619° E',
  },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Practice', href: '/practice-areas/' },
  { label: 'Offices', href: '/contact/#offices' },
];

export const forums = ['District Courts', 'High Courts', 'Supreme Court of India', 'Tribunals', 'Arbitration', 'Mediation'];

// Figures derived from the firm's own statements (est. 1999; "over 50 years of combined experience"; three offices).
export const numbers = [
  { n: new Date().getFullYear() - 1999, suffix: '+', label: 'Years since 1999' },
  { n: 50, suffix: '+', label: 'Years of combined experience' },
  { n: 3, suffix: '', label: 'Offices: Delhi, Gurugram, Bengaluru' },
  { n: 10, suffix: '', label: 'Areas of practice' },
];

export const practices = [
  {
    slug: 'criminal-law',
    title: 'Criminal Law',
    image: 'criminal',
    short: 'Defence and prosecution across assault, theft, fraud, dowry harassment and serious offences.',
    intro:
      'Criminal law changes often, and every case carries real consequences for liberty and reputation. Our lawyers represent clients in matters involving physical assault, theft, homicide, sexual offences, extortion, dowry harassment, caste atrocities and financial fraud.',
    points: ['Bail and anticipatory bail', 'Trial representation', 'Financial and economic offences', 'Dowry harassment matters', 'Caste atrocity proceedings', 'Appeals and revisions'],
  },
  {
    slug: 'civil-law',
    title: 'Civil Litigation',
    image: 'civil',
    short: 'Suits, appeals and every stage of civil proceedings, from the first notice to execution.',
    intro:
      'Our civil team handles court matters across the full range of civil disputes. We take a case from pleadings through evidence and arguments, and stay with it through appeal and execution.',
    points: ['Civil suits and recovery', 'Injunctions and declarations', 'Appeals and revisions', 'Execution of decrees', 'Contractual disputes', 'Legal notices and replies'],
  },
  {
    slug: 'family-law',
    title: 'Divorce & Family',
    image: 'family',
    short: 'Divorce, custody, maintenance, adoption and domestic violence, handled with care and discretion.',
    intro:
      'Family matters involve emotion as much as law. We advise on marriage, adoption, custody, marital breakdown, maintenance and alimony, and on sensitive cases of domestic violence and divorce, with confidentiality throughout.',
    points: ['Mutual and contested divorce', 'Child custody and guardianship', 'Maintenance and alimony', 'Domestic violence', 'Adoption', 'Property settlements'],
  },
  {
    slug: 'corporate-commercial',
    title: 'Corporate & Commercial',
    image: 'corporate',
    short: 'Company formation, contracts, compliance, joint ventures and M&A for startups to established groups.',
    intro:
      'We advise businesses from startups to large corporate groups on company formation, mergers and acquisitions, joint ventures, corporate governance, compliance and contract management, so they can move forward with legal certainty.',
    points: ['Company formation', 'Mergers and acquisitions', 'Joint ventures', 'Corporate governance', 'Regulatory compliance', 'Contract drafting and review'],
  },
  {
    slug: 'dispute-resolution',
    title: 'Litigation & Dispute Resolution',
    image: 'courtroom',
    short: 'Representation before courts and tribunals, with arbitration and mediation as alternatives.',
    intro:
      'Our litigation team represents clients before courts and tribunals across India in civil, criminal and commercial disputes. Where it serves the client better, we pursue arbitration and mediation as faster routes to resolution.',
    points: ['Commercial disputes', 'Arbitration', 'Mediation', 'Tribunal proceedings', 'High Court matters', 'Supreme Court matters'],
  },
  {
    slug: 'intellectual-property',
    title: 'Patents & Trademarks',
    image: 'ipr',
    short: 'Trademark registration, patent filings, copyright protection and enforcement of IP rights.',
    intro:
      'A trademark identifies the source of your products and services; a patent protects what you invent. We help clients register, protect and enforce their trademarks, patents and copyrights.',
    points: ['Trademark search and registration', 'Patent filings', 'Copyright protection', 'Oppositions and objections', 'Infringement actions', 'IP enforcement'],
  },
  {
    slug: 'cyber-law',
    title: 'Cyber Law',
    image: 'cyber',
    short: 'Disputes arising from online transactions, data, digital fraud and e-commerce.',
    intro:
      'Business has moved online, and so have its disputes. Our cyber law practice addresses online transactions, digital fraud, data misuse and other issues in this fast-changing field.',
    points: ['Online fraud', 'E-commerce disputes', 'Data and privacy issues', 'Cyber crime complaints', 'Social media matters', 'IT Act proceedings'],
  },
  {
    slug: 'taxation',
    title: 'Taxation',
    image: 'tax',
    short: 'Tax and regulatory advice, monitoring and dispute support for businesses and individuals.',
    intro:
      'Our tax and regulatory specialists combine legal knowledge with industry understanding. We monitor tax and business developments proactively and build solutions around each client’s circumstances.',
    points: ['Direct tax matters', 'Indirect tax and GST', 'Tax notices and assessments', 'Appeals before tax authorities', 'Regulatory compliance', 'Advisory for businesses'],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Property',
    image: 'property',
    short: 'Acquisitions, leases, title due diligence and property disputes.',
    intro:
      'We advise on real estate transactions, including property acquisition, lease agreements and title due diligence, and represent clients in property disputes, so that deals are legally sound and risks are kept low.',
    points: ['Property acquisition', 'Title due diligence', 'Lease agreements', 'Property disputes', 'Partition and possession', 'Documentation and registration'],
  },
  {
    slug: 'employment-law',
    title: 'Employment & Labour',
    image: 'employment',
    short: 'Labour compliance, employment contracts, workplace disputes and terminations.',
    intro:
      'We advise employers and employees on labour compliance, employment contracts, workplace disputes and termination procedures, aiming for fair relationships and full compliance with labour law.',
    points: ['Labour law compliance', 'Employment contracts', 'Workplace disputes', 'Termination procedures', 'Policies and handbooks', 'Representation before labour forums'],
  },
];

export const pillars = [
  { title: 'Transparent', body: 'We work as one team with our clients. Mutual trust is the foundation of every result we pursue together.' },
  { title: 'Responsive', body: 'Being available is part of the job. We keep you informed and answer your questions without delay.' },
  { title: 'Accessible', body: 'Meeting regularly matters. Our offices in Delhi, Gurugram and Bengaluru are easy to reach.' },
];

export const whyUs = [
  { title: 'Expertise and experience', body: 'Qualified lawyers with over 50 years of combined experience across family, tax, criminal, civil and intellectual property law.' },
  { title: 'Client-centred', body: 'Your objectives set the direction. Advice is personal and practical, not one-size-fits-all.' },
  { title: 'Transparency and integrity', body: 'Clear communication, honest assessments and the highest standards of professional conduct.' },
  { title: 'End-to-end support', body: 'From the first consultation and advisory work through to representation in court.' },
];

export const value = [
  'Efficient processes for tracking and reporting on your matter.',
  'Creative approaches to reducing legal risk.',
  'Greater certainty on cost.',
];

export const testimonials = [
  { quote: 'I can’t say enough about the help Amit ji gave us to get out of a difficult situation and protect us from harassment.', name: 'Abdul J.' },
  { quote: 'I admire the patience and clarity of thought in discussing our divorce case and in helping me with the custody of my child.', name: 'Sangeeta' },
  { quote: 'Keep up the good work. The obstacles vanished and our troubles eased. Sincere thanks and good luck to all!', name: 'Vidya Patel' },
];

export const disclaimer =
  'The Bar Council of India does not permit advertisement or solicitation of work by advocates. By clicking “I agree”, you acknowledge that you are visiting this website of your own accord, that there has been no solicitation, advertisement or inducement of any kind from Diligent Lawyers or its advocates, and that the information here is for general purposes only. It is not legal advice and does not create an advocate–client relationship.';

export const credits = [
  'The Constitution of India (calligraphic edition), Preamble page: Constituent Assembly of India, via Wikimedia Commons.',
  'Supreme Court of India photograph by Subhashish Panigrahi, CC BY-SA 4.0, via Wikimedia Commons.',
];
