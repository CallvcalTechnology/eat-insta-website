import Link from 'next/link';
import styles from './site-chrome.module.css';

/** The app's own icon and the name, as they appear on the phone's home screen. */
export function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="Eatinsta, home">
      {/* A plain img: the site is a static export, and the icon is already the right size. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/eatinsta-pos-iq.png" alt="" width={36} height={36} className={styles.brandIcon} />
      <span className={styles.brandName}>Eatinsta</span>
    </Link>
  );
}
