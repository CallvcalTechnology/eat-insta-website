import { readFileSync } from 'node:fs';
import path from 'node:path';
import { LEGAL_REVIEW, factFor, type FactName } from '@/content/company';
import { fillFacts, headingsOf } from './fill';

export type LegalKey = keyof typeof LEGAL_REVIEW;

export interface LegalDocMeta {
  key: LegalKey;
  path: string;
  title: string;
  /** The page's search and share description. */
  description: string;
  version: string;
  /** The date the text itself gives as its effective date; otherwise the shared `effectiveDate` fact is shown. */
  effectiveFrom?: string;
  /** A few plain lines read before the full text. */
  summary: string[];
}

export const LEGAL_DOCS: Record<LegalKey, LegalDocMeta> = {
  privacy: {
    key: 'privacy',
    path: '/privacy/',
    title: 'Privacy policy',
    description:
      'How Callvcal Technology Private Limited collects, uses, shares and protects information across EatInsta’s apps, websites and services, and the choices and rights you have.',
    // Must match the version of the in-app notice owners agree to (privacy_notice.dart).
    version: '2026-12-07',
    effectiveFrom: '7 December 2026',
    summary: [
      'This policy covers every EatInsta service run by Callvcal Technology Private Limited: the POS apps, ECOM, the User App, delivery, Ads and our websites.',
      'EatInsta POS IQ works offline. Business information goes to our servers only when the merchant turns on online synchronisation.',
      'We do not sell personal information as a standalone data product.',
      'To use your rights, or to delete your account, write to tech@callvcal.com.',
    ],
  },
  terms: {
    key: 'terms',
    path: '/terms/',
    title: 'Terms of service',
    description: 'The agreement between your store and Eatinsta for the EatInsta POS IQ app, Eatinsta Insights and Eatinsta plans.',
    version: '2026-12-24',
    summary: [
      'Eatinsta is for businesses: you use it to run your store.',
      'One activation key is for one store. Keep it safe and do not share it.',
      'You set your own tax rates and invoice details, and you remain responsible for your tax filings.',
      'Plans are paid in the app, one period at a time, and never renew on their own.',
      'Billing on your phone keeps working when a plan ends.',
    ],
  },
  refunds: {
    key: 'refunds',
    path: '/refunds/',
    title: 'Refunds and cancellations',
    description: 'How Eatinsta plans are paid, why there is nothing to cancel, and when and how you get a refund.',
    version: '2026-12-12',
    summary: [
      'A plan is paid for one period at a time. Nothing renews automatically, so there is no subscription to cancel.',
      'A double or wrong charge is always refunded in full.',
      'Refunds go back to the way you paid, through Razorpay.',
    ],
  },
  deleteAccount: {
    key: 'deleteAccount',
    path: '/delete-account/',
    title: 'Delete your account or data',
    description:
      'How to stop sending data to Eatinsta, have Eatinsta erase its copy of your sales, or delete your Eatinsta account.',
    version: '2026-12-24',
    summary: [
      'You can stop sending and erase Eatinsta’s copy of your sales yourself, in the app.',
      'To delete your whole Eatinsta account, write to us from the Google account you use with Eatinsta.',
      'The bills on your phone are yours: we cannot see them or delete them.',
    ],
  },
};

const FILES: Record<LegalKey, string> = {
  privacy: 'privacy.md',
  terms: 'terms.md',
  refunds: 'refunds.md',
  deleteAccount: 'delete-account.md',
};

export function readLegalSource(key: LegalKey): string {
  return readFileSync(path.join(process.cwd(), 'src/content/legal', FILES[key]), 'utf8');
}

/** The text with its facts in place, and its contents list. Runs at build time only. */
export function loadLegal(key: LegalKey): { markdown: string; headings: string[] } {
  const source = readLegalSource(key);
  return { markdown: fillFacts(source), headings: headingsOf(source) };
}

/** What still keeps one legal text from being final: its own review, and each unsettled fact it uses. */
export function draftStateOf(key: LegalKey): { reviewed: boolean; pendingFacts: FactName[] } {
  const used = new Set<FactName>(LEGAL_DOCS[key].effectiveFrom ? [] : ['effectiveDate']);
  for (const m of readLegalSource(key).matchAll(/\{\{\s*([a-zA-Z]+)\s*\}\}/g)) used.add(m[1] as FactName);
  return { reviewed: LEGAL_REVIEW[key], pendingFacts: [...used].filter((n) => factFor(n).pending) };
}
