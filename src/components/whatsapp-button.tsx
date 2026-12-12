import { whatsappHref } from '@/lib/contact-links';
import { ButtonLink, WhatsAppIcon } from './button-link';

/**
 * "Message us on WhatsApp". Until the number is confirmed it opens the contact page instead, so a
 * visitor never lands on a broken wa.me link.
 */
export function WhatsAppButton({ variant = 'primary' }: { variant?: 'primary' | 'secondary' }) {
  return (
    <ButtonLink href={whatsappHref() ?? '/contact/'} variant={variant} icon={<WhatsAppIcon />}>
      Message us on WhatsApp
    </ButtonLink>
  );
}
