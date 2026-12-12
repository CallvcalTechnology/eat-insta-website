import { SAMPLE_BILL, SAMPLE_GST_PERCENT, money } from '@/lib/sample-bill';
import styles from './bill-pair.module.css';

type Side = 'original' | 'copy';

/**
 * A line the privacy policy says is never sent (section 4b): printed on the store's bill, blank on
 * Eatinsta's copy.
 */
function Private({ side, label, value }: { side: Side; label: string; value: string }) {
  return (
    <div className={styles.row}>
      <span>{label}</span>
      {side === 'original' ? <span>{value}</span> : <span className={styles.blank}>not sent</span>}
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`${styles.row} ${strong ? styles.strong : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Receipt({ side }: { side: Side }) {
  const b = SAMPLE_BILL;
  const half = SAMPLE_GST_PERCENT / 2;
  return (
    <div className={styles.receipt}>
      <p className={styles.stamp}>{side === 'original' ? 'ORIGINAL' : 'EATINSTA’S COPY'}</p>
      <p className={styles.store}>CAFE MONSOON</p>
      <Row label="GSTIN" value="21ABCDE1234F1Z5" />
      <Private side={side} label="FSSAI" value="12025123000456" />
      <hr className={styles.cut} />
      <Row label="Bill A/2627/000123" value="13:42" />
      <Row label="Table 4" value="Guests 3" />
      <Private side={side} label="Customer" value="Meera Das" />
      <Private side={side} label="Phone" value="98xxxxxx10" />
      <hr className={styles.cut} />
      {b.lines.map((l) => (
        <div key={l.name} className={styles.item}>
          <span>{l.name}</span>
          <span>{l.qty}</span>
          <span>{money(l.amount)}</span>
        </div>
      ))}
      <hr className={styles.cut} />
      <Row label="Subtotal" value={money(b.subtotal)} />
      <Row label={`CGST ${half}%`} value={money(b.cgst)} />
      <Row label={`SGST ${half}%`} value={money(b.sgst)} />
      <Row label="Round off" value={money(b.roundOff)} />
      <Row label="TOTAL" value={`₹${b.total}`} strong />
      <Row label="Paid by UPI" value={`₹${b.total}`} />
      <Private side={side} label="Note" value="Less spicy" />
    </div>
  );
}

export function BillPair() {
  return (
    <figure className={styles.figure}>
      <div className={styles.stack} aria-hidden="true">
        <div className={`${styles.paper} ${styles.copy}`}>
          <div className={styles.slip}>
            <Receipt side="copy" />
          </div>
        </div>
        <div className={`${styles.paper} ${styles.original}`}>
          <div className={styles.slip}>
            <Receipt side="original" />
          </div>
        </div>
      </div>
      <figcaption className={styles.caption}>
        A sample bill. The original stays on your phone. If you turn on sales sending, Eatinsta gets a copy, with the
        customer, their phone number, the note and your FSSAI number left blank.
      </figcaption>
    </figure>
  );
}
