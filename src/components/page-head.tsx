import type { ReactNode } from 'react';
import styles from './page-head.module.css';

/** The title block every inner page opens with (the policies and the contact page). */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className={`wrap ${styles.head}`}>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </header>
  );
}
