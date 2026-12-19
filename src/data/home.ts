// Home page content. Kept separate from markup so copy can be edited in one place.
const tints = [
  { tint: '#DFF3F1', ink: '#00665E' },
  { tint: '#EEF6E0', ink: '#3F5A0D' },
  { tint: '#EFEFEF', ink: '#333333' },
];

export const needs = [
  'Understand your accounts',
  'Reduce your tax',
  'Fix cash flow problems',
  'Get a virtual office',
  'Automate your bookkeeping',
  'Grow your business',
  'Stay up to date',
  'Master Xero',
].map((label, i) => ({ label, num: String(i + 1).padStart(2, '0'), ...tints[i % 3] }));

export const services = [
  { title: 'Accounts & tax', body: 'Year-end accounts, corporation tax and personal tax, with planning that looks ahead.', bg: '#F4FAF8', bar: '#00A094' },
  { title: 'Bookkeeping', body: 'Tidy, up-to-date books in Xero, so you always know where you stand.', bg: '#F7FAF0', bar: '#8BC53C' },
  { title: 'Payroll', body: 'Payslips, RTI and pensions handled every month, without the admin.', bg: '#F6F6F6', bar: '#333333' },
  { title: 'Business growth', body: 'Cash flow advice, forecasts and planning for your next big decision.', bg: '#F4FAF8', bar: '#00A094' },
];

export const barriers = [
  'Finding and keeping customers',
  'The people problem',
  'The cash problem',
  'The relationship with your accountant',
  'Lack of understanding of your numbers',
  'Being disorganised',
  'No work life balance',
  'Business over reliant on you',
  'Feeling isolated',
  'No idea where you are going',
  'Not being efficient',
  'Constant change',
];

export const reviews = [
  { text: 'Accsys Accountants have changed the way that we view our accounting at Buckmore Park Karting over the last few years… What makes Accsys different is that they actually care about our business and strive to make it better for everyone involved.', who: 'Philip Ling', org: 'Buckmore Park Karting', bar: '#00A094' },
  { text: 'From the first meeting with Will, Megan and the team we realised that we had nothing to fear… The professionalism, the quality of service and advice, the speed they operate, and the proactive communication is fantastic.', who: 'J S', org: 'Google review', bar: '#8BC53C' },
  { text: 'Helpful, supportive, great sense of humour! A fab dedicated team helping me and just knowing they have everything in hand and the place runs like clockwork.', who: 'Annabelle Webster', org: 'Google review', bar: '#333333' },
];

export const posts = [
  { tag: 'Budget', title: 'Autumn Budget 2026: 12 tax changes every business owner should know', body: 'Changes for employers, landlords and anyone thinking of selling their company.', ...tints[0] },
  { tag: 'VAT', title: 'Claiming VAT: why we need your receipts', body: 'What evidence you need to reclaim VAT safely.', ...tints[1] },
  { tag: 'Compliance', title: 'GDPR changes in 2026: what Kent businesses need to know', body: 'What the latest rules mean for how you handle customer data.', ...tints[2] },
];

export const contact = {
  phone: '01622 671 835',
  phoneHref: 'tel:01622671835',
  email: 'info@accsysltd.co.uk',
  address: 'Trade Fair House, 2 West Court, Enterprise Road, Maidstone ME15 6JD',
};
