import { COMPANY, isSettled, type CompanyFact } from '@/content/company';

/** The message a new owner's WhatsApp chat opens with. */
export const WHATSAPP_GREETING = 'Hi, I would like to try EatInsta POS IQ at my store.';

/**
 * A wa.me link, or null while the number is unconfirmed or lacks + and the country code
 * (wa.me opens an error page for a number without them).
 */
export function whatsappHrefFor(f: CompanyFact, text = WHATSAPP_GREETING): string | null {
  if (!isSettled(f)) return null;
  const compact = f.value.replace(/[\s().-]/g, '');
  if (!/^\+[1-9]\d{9,14}$/.test(compact)) return null;
  return `https://wa.me/${compact.slice(1)}?text=${encodeURIComponent(text)}`;
}

export function emailHrefFor(f: CompanyFact): string | null {
  return isSettled(f) && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim()) ? `mailto:${f.value.trim()}` : null;
}

export function phoneHrefFor(f: CompanyFact): string | null {
  if (!isSettled(f)) return null;
  const compact = f.value.replace(/[\s().-]/g, '');
  return /^\+[1-9]\d{9,14}$/.test(compact) ? `tel:${compact}` : null;
}

export const whatsappHref = () => whatsappHrefFor(COMPANY.whatsapp);
export const emailHref = () => emailHrefFor(COMPANY.contactEmail);
