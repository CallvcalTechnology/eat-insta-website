import { Fact } from '@/components/fact';
import { PageHead } from '@/components/page-head';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { COMPANY } from '@/content/company';
import { emailHrefFor, phoneHrefFor, whatsappHref } from '@/lib/contact-links';
import { pageMetadata } from '@/lib/page-metadata';
import type { FactName } from '@/content/company';
import styles from './contact.module.css';

export const metadata = pageMetadata({
  title: 'Contact and grievances',
  description: 'How to reach Eatinsta for support, payments and privacy requests, and who our grievance officer is.',
  path: '/contact/',
});

/** A fact, linked when it is a confirmed address that can be opened. */
function Reach({ name, href }: { name: FactName; href: string | null }) {
  return href ? (
    <a href={href}>
      <Fact name={name} />
    </a>
  ) : (
    <Fact name={name} />
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHead title="Contact and grievances">
        <p className={styles.lead}>
          Questions about the app, a payment, or your data: write or message us, and a person answers.
        </p>
        {/* Until the number is confirmed the button would only lead back to this page. */}
        {whatsappHref() && (
          <div className={styles.action}>
            <WhatsAppButton />
          </div>
        )}
      </PageHead>

      <div className={`wrap ${styles.grid}`}>
        <section aria-labelledby="talk">
          <h2 id="talk">Talk to us</h2>
          <dl className={styles.facts}>
            <div>
              <dt>Email</dt>
              <dd>
                <Reach name="contactEmail" href={emailHrefFor(COMPANY.contactEmail)} />
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <Reach name="phone" href={phoneHrefFor(COMPANY.phone)} />
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <Fact name="whatsapp" />
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                <Fact name="supportHours" />
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="company">
          <h2 id="company">The company</h2>
          <dl className={styles.facts}>
            <div>
              <dt>Name</dt>
              <dd>
                <Fact name="legalName" />
              </dd>
            </div>
            <div>
              <dt>Registered office</dt>
              <dd>
                <Fact name="registeredAddress" />
              </dd>
            </div>
            <div>
              <dt>Head office</dt>
              <dd>
                <Fact name="headOffice" />
              </dd>
            </div>
            <div>
              <dt>Registration</dt>
              <dd>
                <Fact name="registration" />
              </dd>
            </div>
            <div>
              <dt>GSTIN</dt>
              <dd>
                <Fact name="gstin" />
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="grievance" className={styles.wide}>
          <h2 id="grievance">Grievance officer</h2>
          <p>
            For a privacy request or a complaint about how we handle your data, write to our grievance officer. We reply
            within <Fact name="grievanceReplyDays" /> days.
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Name</dt>
              <dd>
                <Fact name="grievanceName" />, <Fact name="grievanceRole" />
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <Reach name="grievanceEmail" href={emailHrefFor(COMPANY.grievanceEmail)} />
              </dd>
            </div>
          </dl>
          <p>
            So that we can find your store, write from the email address of the Google account you use with Eatinsta,
            or tell us your store’s name or your activation key’s short name. If you are not satisfied with our answer,
            you may complain to the Data Protection Board of India.
          </p>
        </section>
      </div>
    </>
  );
}
