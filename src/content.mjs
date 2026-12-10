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
    short: 'Defence and Prosecution across Assault, Theft, Fraud, Dowry Harassment and Serious Offences.',
    intro:
      'Criminal law changes often, and every case carries real consequences for liberty and reputation. Our lawyers represent clients in matters involving Physical Assault, Theft, Homicide, Sexual Offences, Extortion, Dowry Harassment, Caste Atrocities and Financial Fraud.',
    points: ['Bail and Anticipatory Bail', 'Trial Representation', 'Financial and Economic Offences', 'Dowry Harassment Matters', 'Caste Atrocity Proceedings', 'Appeals and Revisions'],
  },
  {
    slug: 'civil-law',
    title: 'Civil Litigation',
    image: 'civil',
    short: 'Suits, Appeals and every stage of Civil Proceedings, from the first Legal Notice to Execution.',
    intro:
      'Our civil team handles court matters across the full range of civil disputes. We take a case from Pleadings through Evidence and Arguments, and stay with it through Appeal and Execution.',
    points: ['Civil Suits and Recovery', 'Injunctions and Declarations', 'Appeals and Revisions', 'Execution of Decrees', 'Contractual Disputes', 'Legal Notices and Replies'],
  },
  {
    slug: 'family-law',
    title: 'Divorce & Family',
    image: 'family',
    short: 'Divorce, Custody, Maintenance, Adoption and Domestic Violence, handled with care and discretion.',
    intro:
      'Family matters involve emotion as much as law. We advise on Marriage, Adoption, Custody, Marital Breakdown, Maintenance and Alimony, and on sensitive cases of Domestic Violence and Divorce, with confidentiality throughout.',
    points: ['Mutual and Contested Divorce', 'Child Custody and Guardianship', 'Maintenance and Alimony', 'Domestic Violence', 'Adoption', 'Property Settlements'],
  },
  {
    slug: 'corporate-commercial',
    title: 'Corporate & Commercial',
    image: 'corporate',
    short: 'Company Formation, Contracts, Compliance, Joint Ventures and M&A for startups to established groups.',
    intro:
      'We advise businesses from startups to large corporate groups on Company Formation, Mergers and Acquisitions, Joint Ventures, Corporate Governance, Compliance and Contract Management, so they can move forward with legal certainty.',
    points: ['Company Formation', 'Mergers and Acquisitions', 'Joint Ventures', 'Corporate Governance', 'Regulatory Compliance', 'Contract Drafting and Review'],
  },
  {
    slug: 'dispute-resolution',
    title: 'Litigation & Dispute Resolution',
    image: 'dispute',
    short: 'Representation before Courts and Tribunals, with Arbitration and Mediation as alternatives.',
    intro:
      'Our litigation team represents clients before courts and tribunals across India in Civil, Criminal and Commercial Disputes. Where it serves the client better, we pursue Arbitration and Mediation as faster routes to resolution.',
    points: ['Commercial Disputes', 'Arbitration', 'Mediation', 'Tribunal Proceedings', 'High Court Matters', 'Supreme Court Matters'],
  },
  {
    slug: 'intellectual-property',
    title: 'Patents & Trademarks',
    image: 'ipr',
    short: 'Trademark Registration, Patent Filings, Copyright Protection and Enforcement of IP Rights.',
    intro:
      'A trademark identifies the source of your products and services; a patent protects what you invent. We help clients with the Registration, Protection and Enforcement of their Trademarks, Patents and Copyrights.',
    points: ['Trademark Search and Registration', 'Patent Filings', 'Copyright Protection', 'Oppositions and Objections', 'Infringement Actions', 'IP Enforcement'],
  },
  {
    slug: 'cyber-law',
    title: 'Cyber Law',
    image: 'cyber',
    short: 'Disputes arising from Online Transactions, Data Misuse, Digital Fraud and E-commerce.',
    intro:
      'Business has moved online, and so have its disputes. Our cyber law practice addresses Online Transactions, Digital Fraud, Data Misuse and other issues in this fast-changing field.',
    points: ['Online Fraud', 'E-commerce Disputes', 'Data and Privacy Issues', 'Cyber Crime Complaints', 'Social Media Matters', 'IT Act Proceedings'],
  },
  {
    slug: 'taxation',
    title: 'Taxation',
    image: 'tax',
    short: 'Tax and Regulatory Advice, Monitoring and Dispute Support for businesses and individuals.',
    intro:
      'Our tax and regulatory specialists combine legal knowledge with industry understanding. We monitor tax and business developments proactively and build solutions around each client’s circumstances.',
    points: ['Direct Tax Matters', 'Indirect Tax and GST', 'Tax Notices and Assessments', 'Appeals before Tax Authorities', 'Regulatory Compliance', 'Advisory for Businesses'],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Property',
    image: 'property',
    short: 'Acquisitions, Leases, Title Due Diligence and Property Disputes.',
    intro:
      'We advise on real estate transactions, including Property Acquisition, Lease Agreements and Title Due Diligence, and represent clients in Property Disputes, so that deals are legally sound and risks are kept low.',
    points: ['Property Acquisition', 'Title Due Diligence', 'Lease Agreements', 'Property Disputes', 'Partition and Possession', 'Documentation and Registration'],
  },
  {
    slug: 'employment-law',
    title: 'Employment & Labour',
    image: 'employment',
    short: 'Labour Compliance, Employment Contracts, Workplace Disputes and Terminations.',
    intro:
      'We advise employers and employees on Labour Compliance, Employment Contracts, Workplace Disputes and Termination Procedures, aiming for fair relationships and full compliance with labour law.',
    points: ['Labour Law Compliance', 'Employment Contracts', 'Workplace Disputes', 'Termination Procedures', 'Policies and Handbooks', 'Representation before Labour Forums'],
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
  { title: 'End-to-end support', body: 'From the first Consultation and Advisory work through to Representation in Court.' },
];

export const value = [
  'Efficient processes for tracking and reporting on your matter.',
  'Creative approaches to reducing legal risk.',
  'Greater certainty on cost.',
];

export const testimonials = [
  { quote: 'I can’t say enough about the help Amit ji gave us to get out of a difficult situation and protect us from harassment.', name: 'Abdul J.' },
  { quote: 'I admire the patience and clarity of thought in discussing our Divorce case and in helping me with the Custody of my child.', name: 'Sangeeta' },
  { quote: 'Keep up the good work. The obstacles vanished and our troubles eased. Sincere thanks and good luck to all!', name: 'Vidya Patel' },
];

export const disclaimer =
  'The Bar Council of India does not permit advertisement or solicitation of work by advocates. By clicking “I agree”, you acknowledge that you are visiting this website of your own accord, that there has been no solicitation, advertisement or inducement of any kind from Diligent Lawyers or its advocates, and that the information here is for general purposes only. It is not legal advice and does not create an advocate–client relationship.';

export const credits = [
  'The Constitution of India (calligraphic edition), Preamble page: Constituent Assembly of India, via Wikimedia Commons.',
  'Supreme Court of India photograph by Subhashish Panigrahi, CC BY-SA 4.0, via Wikimedia Commons.',
  'Criminal Law photograph (crow on barbed wire) by Patrick Hendry, CC BY-SA 4.0, via Wikimedia Commons; cropped and toned, shared under the same licence.',
  'Other practice area photographs: public-domain (CC0) works via Wikimedia Commons, cropped and toned.',
];
