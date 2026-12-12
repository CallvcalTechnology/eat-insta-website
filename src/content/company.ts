/**
 * Every company fact the site prints, in one place. The legal texts in `src/content/legal/*.md`
 * use them as `{{key}}`, and the pages through `<Fact name="key" />`.
 *
 * `confirmed: false` means the value is a suggestion or a placeholder that the owner (and, for the
 * legal terms, the lawyer) has not yet signed off. While any value is unconfirmed:
 *   - the legal pages say they are a draft, and mark each unconfirmed value where it appears;
 *   - `npm run check:launch` fails and lists what is left.
 *
 * A value in [SQUARE BRACKETS] is a pure placeholder; it can never be confirmed as it is.
 */

export interface CompanyFact {
  value: string;
  confirmed: boolean;
  /** What the value is for, so whoever fills it knows what to write. */
  note: string;
}

const fact = (value: string, confirmed: boolean, note: string): CompanyFact => ({ value, confirmed, note });

export const COMPANY = {
  // Who we are
  legalName: fact('Callvcal Technology Private Limited', true, 'The registered company that owns Eatinsta, exactly as registered.'),
  registeredAddress: fact('Guntur, Andhra Pradesh, India', true, 'The registered office address, in one line.'),
  headOffice: fact('Hosa Road, Bengaluru, Karnataka, India', true, 'Where the company works from, as the privacy policy gives it.'),
  registration: fact('[CIN OR REGISTRATION NUMBER]', false, 'CIN for a company, LLPIN for an LLP, or the registration number.'),
  gstin: fact('[GSTIN]', false, 'The company’s GSTIN, shown on the contact page. Write "Not registered" if there is none.'),

  // How to reach us
  contactEmail: fact('tech@callvcal.com', true, 'The address owners write to for support and privacy requests.'),
  phone: fact('[PHONE NUMBER]', false, 'A phone number with +91, for the contact page.'),
  whatsapp: fact('[WHATSAPP NUMBER]', false, 'The WhatsApp number with + and the country code, e.g. +91 98xxx xxxxx.'),
  supportHours: fact('10 am to 7 pm, Monday to Saturday', false, 'When someone answers WhatsApp and the phone.'),

  // Grievance officer (DPDP Act 2023; IT Act 2000 s.43A and the SPDI Rules 2011)
  grievanceName: fact('[NAME]', false, 'The person who answers privacy questions and grievances.'),
  grievanceRole: fact('Privacy & Grievance Officer', true, 'Their role, e.g. Grievance Officer.'),
  grievanceEmail: fact('tech@callvcal.com', true, 'Their email. It may be the same as the contact email.'),
  grievanceReplyDays: fact('30', false, 'Days within which we answer a grievance. The SPDI Rules ask for one month at most.'),

  // Where data lives
  hosting: fact(
    'Amazon Web Services (AWS), Mumbai region',
    false,
    'Our hosting provider and region. The deploy configs use ap-south-1 (Mumbai); confirm the database is there too.',
  ),
  dataLocation: fact('India', false, 'The country where our server and database are.'),

  // How long we keep things
  installFactsAfterPilot: fact('90 days', false, 'How long an install’s latest facts are kept after the pilot ends.'),
  salesAfterStop: fact('12 months', false, 'How long sales are kept after an owner stops sending without erasing.'),
  salesAfterPilot: fact('12 months', false, 'The most we keep sales after the pilot ends.'),
  backupPeriod: fact('35 days', false, 'How long our encrypted database backups are kept.'),
  signInRecords: fact('12 months', false, 'How long sign-in records (time, IP address, browser) are kept.'),
  webLogDays: fact('30 days', false, 'How long the web server keeps its request logs for this site.'),
  paymentRecordYears: fact('8 years', false, 'How long payment records are kept for tax and accounting law.'),
  deletionDays: fact('30 days', false, 'Days within which we delete an account after confirming the request.'),

  // Payments and refunds
  priceTaxNote: fact('inclusive of GST', false, 'Whether the price shown in the app includes GST.'),
  refundWindow: fact('7 days', false, 'How long after a first payment an owner can ask for a full refund.'),
  errorClaimDays: fact('30 days', false, 'How long an owner has to tell us about a double or wrong charge.'),
  refundReplyDays: fact('2 working days', false, 'How fast we answer a refund request.'),
  refundProcessing: fact('5 to 7 working days', false, 'How long Razorpay takes to return an approved refund.'),

  // Legal
  jurisdictionCity: fact('[CITY]', false, 'The city whose courts hear disputes under the terms.'),
  termsNoticeDays: fact('15 days', false, 'Notice we give before a change to the terms takes effect.'),
  languages: fact('Hindi and Odia', false, 'Languages we can give the privacy policy in, on request.'),
  effectiveDate: fact('[DATE OF PUBLICATION]', false, 'The day the policies are published and take effect.'),
} as const satisfies Record<string, CompanyFact>;

export type FactName = keyof typeof COMPANY;

/** Each legal text must also be signed off as a whole, not only its values. */
export const LEGAL_REVIEW = {
  // The owner's own text, published 2026-12-12.
  privacy: true,
  terms: false,
  refunds: false,
  deleteAccount: false,
} as const;

export function isPlaceholder(value: string): boolean {
  return /\[[^\]]+\]/.test(value);
}

export function isSettled(f: CompanyFact): boolean {
  return f.confirmed && !isPlaceholder(f.value) && f.value.trim() !== '';
}

/** Every fact confirmed and every legal text signed off: what `npm run check:launch` checks. */
export function isLaunchReady(): boolean {
  const facts: CompanyFact[] = Object.values(COMPANY);
  return facts.every(isSettled) && Object.values(LEGAL_REVIEW).every(Boolean);
}

/** The value as the page prints it, and whether to mark it as still to be confirmed. */
export function factFor(name: FactName): { text: string; pending: boolean } {
  const f: CompanyFact = COMPANY[name];
  return { text: f.value, pending: !isSettled(f) };
}
