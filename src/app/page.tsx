import Link from 'next/link';
import { ButtonLink } from '@/components/button-link';
import { BillPair } from '@/components/drawings/bill-pair';
import { EmailButton } from '@/components/email-button';
import styles from './home.module.css';

/*
 * Only what the app does today goes here (EATINSTA_BUSINESS_SITE_DESIGN §4): no prices, no iPhone,
 * no "GST-compliant", no speed numbers, no testimonials. test/content-guard.test.ts enforces it.
 */
const FEATURES: { term: string; detail: string }[] = [
  { term: 'Orders', detail: 'Dine-in at tables, takeaway and delivery. Sizes and add-ons, and a barcode scan for packaged items.' },
  { term: 'Kitchen', detail: 'Each KOT prints at its own kitchen’s printer, or waits on a kitchen screen until it is served.' },
  {
    term: 'Tax and charges',
    detail:
      'CGST and SGST, or IGST, worked out from your rates. Service, packing and delivery charges, discounts and round-off. Your GSTIN and FSSAI number on the bill.',
  },
  { term: 'Payments', detail: 'Cash, UPI, card or on account. A UPI QR on the bill, and dues kept for your regulars.' },
  {
    term: 'Staff',
    detail: 'Everyone signs in with their own PIN or password and sees only what their job needs. Every void, refund and discount keeps its reason.',
  },
  { term: 'More phones', detail: 'Captains’ and kitchen phones join the counter phone over your store’s Wi-Fi. The internet can be off.' },
  { term: 'Printing', detail: 'Bluetooth, USB and Wi-Fi thermal printers, A4 through Android, or a PDF to share.' },
  { term: 'Backups', detail: 'A locked copy on the phone every day, and passphrase-locked backups you can save wherever you choose.' },
  { term: 'Eatinsta Insights', detail: 'Your sales on the web, by item, payment, staff and tax, once you verify with Google.' },
];

const STAYS = [
  'Your customers’ birthdays, and your notes about them',
  'Your suppliers’ bank details',
  'The log of what your staff do',
  'Every movement of your stock',
];

const SENT_CHECK_IN =
  'Your store’s name, type, address and contact details, its GSTIN and FSSAI number, the app version, details of the phone, and counts such as how many bills (numbers only).';
const SENT_SALES = 'Bills with their items, taxes and totals; payments by method; voids and refunds with their reasons; your menu with prices; staff names and roles; your store’s city and GSTIN.';
const SENT_DAILY =
  'Your menu, stock, suppliers, settings, bills and orders; your customers’ names, mobile numbers, addresses and dues; your staff’s names, mobile numbers and roles, with their PINs and passwords locked. It brings your shop back if the phone is lost.';

export default function HomePage() {
  return (
    <>
      <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroText}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Billing that stays on your phone.
          </h1>
          <p className={styles.lead}>
            EatInsta POS IQ runs your store’s counter on an Android phone. Bills, KOTs and printing keep going with no
            internet. Your customers’ details come to us only if you ask us to keep a copy of your shop.
          </p>
          <div className={styles.actions}>
            <EmailButton />
            <ButtonLink href="#your-data" variant="secondary">
              See what Eatinsta receives
            </ButtonLink>
          </div>
          <p className={styles.fit}>For restaurants, cafés, cloud kitchens and shops in India. Android 7 or newer.</p>
        </div>
        <div className={styles.heroFigure}>
          <BillPair />
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="features-title">
        <h2 id="features-title" className={styles.sectionTitle}>
          What it does at the counter
        </h2>
        <p className={styles.sectionLead}>
          No computer and no time limit offline. One phone is enough to start; add a printer and more phones when you
          need them.
        </p>
        <dl className={styles.features}>
          {FEATURES.map((f) => (
            <div key={f.term} className={styles.feature}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="your-data" className={`wrap ${styles.section}`} aria-labelledby="data-title">
        <h2 id="data-title" className={styles.sectionTitle}>
          What Eatinsta receives, and what it never does
        </h2>
        <div className={styles.ledger}>
          <div className={styles.sheetYours}>
            <h3>Stays with you</h3>
            <p className={styles.sheetNote}>
              Never sent to Eatinsta, except inside a locked cloud backup if your store has one.
            </p>
            <ul>
              {STAYS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className={styles.sheetCopy}>
            <h3>Eatinsta’s copy</h3>
            <dl>
              <div>
                <dt>A few facts about your store and your phone, which you can switch off</dt>
                <dd>{SENT_CHECK_IN}</dd>
              </div>
              <div>
                <dt>Your sales, only after you verify with Google and while sending is on</dt>
                <dd>{SENT_SALES}</dd>
              </div>
              <div>
                <dt>A daily copy of your shop, only after you say yes to it in the app</dt>
                <dd>{SENT_DAILY}</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className={styles.ledgerAfter}>
          Stop any of these at any time in the app, and have Eatinsta erase its copy. Billing keeps working, and the bills on
          your phone are never touched. We do not sell your data or use it for advertising.
        </p>
        <p className={styles.links}>
          <Link href="/privacy/">Read the privacy policy</Link>
          <Link href="/delete-account/">Delete your account or data</Link>
        </p>
      </section>

      <section className={`wrap ${styles.section} ${styles.split}`} aria-labelledby="plans-title">
        <h2 id="plans-title" className={styles.sectionTitle}>
          Plans and payment
        </h2>
        <div className={styles.splitBody}>
          <p>
            You pay for a plan in the app, one period at a time, and see the price before you pay. Razorpay handles the
            payment: we never see your card, UPI or bank details.
          </p>
          <p>
            Nothing renews on its own, so there is nothing to cancel. When a plan ends, billing keeps working and the
            app reminds you to renew.
          </p>
          <p className={styles.links}>
            <Link href="/refunds/">Refunds and cancellations</Link>
            <Link href="/terms/">Terms of service</Link>
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.split}`} aria-labelledby="start-title">
        <h2 id="start-title" className={styles.sectionTitle}>
          Getting started
        </h2>
        <div className={styles.splitBody}>
          <ol className={styles.steps}>
            <li>Email us, and we send you the app.</li>
            <li>Continue with Google in the app, or type the activation key we give you.</li>
            <li>Add your menu and your printer. This needs no internet.</li>
            <li>Start billing.</li>
          </ol>
          <EmailButton />
        </div>
      </section>
    </>
  );
}
