import Link from 'next/link';
import { emailHref, whatsappHref } from '@/lib/contact-links';
import { Brand } from './brand';
import { Fact } from './fact';
import styles from './site-chrome.module.css';

const POLICIES = [
  { href: '/privacy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms of service' },
  { href: '/refunds/', label: 'Refunds and cancellations' },
  { href: '/delete-account/', label: 'Delete your account or data' },
];

export function SiteFooter() {
  const wa = whatsappHref();
  const mail = emailHref();
  return (
    <footer className={styles.footer}>
      {/* The tear-off line of a bill book: what is below it is the company's own stub. */}
      <div className={styles.perforation} aria-hidden="true" />
      <div className={`wrap ${styles.footerGrid}`}>
        <div className={styles.footerAbout}>
          <Brand />
          <p>
            EatInsta POS IQ and Eatinsta Insights are made by <Fact name="legalName" />, <Fact name="registeredAddress" />.
          </p>
        </div>
        <nav aria-labelledby="footer-policies">
          <h2 id="footer-policies" className={styles.footerHeading}>
            Policies
          </h2>
          <ul className={styles.footerList}>
            {POLICIES.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={styles.footerHeading}>
            Talk to us
          </h2>
          <ul className={styles.footerList}>
            <li>
              <Link href="/contact/">Contact and grievances</Link>
            </li>
            {wa && (
              <li>
                <a href={wa}>WhatsApp</a>
              </li>
            )}
            {mail && (
              <li>
                <a href={mail}>
                  <Fact name="contactEmail" />
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className={`wrap ${styles.footerBase}`}>
        <p>
          © 2026 <Fact name="legalName" />
        </p>
      </div>
    </footer>
  );
}
