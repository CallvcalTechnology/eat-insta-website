import { COMPANY, isSettled, type CompanyFact } from '@/content/company';

/** The subject a new owner's email opens with. */
export const START_SUBJECT = 'EatInsta POS IQ for my store';

/** A mailto: link, or null while the address is unconfirmed or is not an address. */
export function emailHrefFor(f: CompanyFact, subject?: string): string | null {
  if (!isSettled(f) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim())) return null;
  const href = `mailto:${f.value.trim()}`;
  return subject ? `${href}?subject=${encodeURIComponent(subject)}` : href;
}

export const emailHref = (subject?: string) => emailHrefFor(COMPANY.contactEmail, subject);
