import Link from 'next/link';
import { Fact } from '@/components/fact';
import { PageHead } from '@/components/page-head';
import { LEGAL_DOCS, draftStateOf, loadLegal, type LegalKey } from '@/lib/legal';
import { slugify } from '@/lib/slug';
import { LegalMarkdown } from './legal-markdown';
import styles from './legal.module.css';

function Contents({ headings }: { headings: string[] }) {
  return (
    <ol className={styles.contentsList}>
      {headings.map((h) => (
        <li key={h}>
          <a href={`#${slugify(h)}`}>{h}</a>
        </li>
      ))}
    </ol>
  );
}

/** The frame every policy page shares: title, version, draft notice, contents and text. */
export function LegalDocument({ docKey }: { docKey: LegalKey }) {
  const meta = LEGAL_DOCS[docKey];
  const { markdown, headings } = loadLegal(docKey);
  const draft = draftStateOf(docKey);
  const isDraft = !draft.reviewed || draft.pendingFacts.length > 0;
  const others = Object.values(LEGAL_DOCS).filter((d) => d.key !== docKey);

  return (
    <article>
      <PageHead title={meta.title}>
        <dl className={styles.meta}>
          <div>
            <dt>Version</dt>
            <dd>{meta.version}</dd>
          </div>
          <div>
            <dt>Effective from</dt>
            <dd>
              <Fact name="effectiveDate" />
            </dd>
          </div>
        </dl>
        {isDraft && (
          <p className={styles.draft} role="note">
            <strong>This is a draft, not yet in effect.</strong> It is being reviewed before publication.{' '}
            {draft.pendingFacts.length > 0 && (
              <>
                Details marked <mark className="pending-fact">like this</mark> are still to be confirmed.
              </>
            )}
          </p>
        )}
      </PageHead>

      <div className={`wrap ${styles.body}`}>
        <aside className={styles.aside}>
          <nav aria-label="Contents" className={styles.contentsWide}>
            <p className={styles.contentsTitle}>Contents</p>
            <Contents headings={headings} />
          </nav>
          <details className={styles.contentsNarrow}>
            <summary>Contents</summary>
            <nav aria-label="Contents">
              <Contents headings={headings} />
            </nav>
          </details>
        </aside>

        <div className={styles.text}>
          <section className={styles.short} aria-labelledby="in-short">
            <h2 id="in-short">In short</h2>
            <ul>
              {meta.summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <LegalMarkdown markdown={markdown} />

          <nav className={styles.others} aria-labelledby="other-policies">
            <h2 id="other-policies">Other policies</h2>
            <ul>
              {others.map((d) => (
                <li key={d.key}>
                  <Link href={d.path}>{d.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact/">Contact and grievances</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </article>
  );
}
