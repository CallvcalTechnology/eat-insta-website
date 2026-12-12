import { Brand } from './brand';
import { NavLinks } from './nav-links';
import styles from './site-chrome.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.headerInner}`}>
        <Brand />
        <nav aria-label="Main">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
