import { START_SUBJECT, emailHref } from '@/lib/contact-links';
import { ButtonLink, MailIcon } from './button-link';

/**
 * "Email us", opening a message to the contact address. Until the address is confirmed it opens
 * the contact page instead, so a visitor never gets a broken mailto: link.
 */
export function EmailButton({ variant = 'primary' }: { variant?: 'primary' | 'secondary' }) {
  return (
    <ButtonLink href={emailHref(START_SUBJECT) ?? '/contact/'} variant={variant} icon={<MailIcon />}>
      Email us
    </ButtonLink>
  );
}
