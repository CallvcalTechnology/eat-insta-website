import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './button-link.module.css';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'secondary';
  icon?: ReactNode;
  children: ReactNode;
}

/** The site's one button style; it is always a link, because every action here goes somewhere. */
export function ButtonLink({ href, variant = 'primary', icon, children }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;
  const content = (
    <>
      {icon}
      {children}
    </>
  );
  // Outside links (mailto:) are plain anchors; pages of this site use client navigation.
  return href.startsWith('/') ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

export function MailIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 7 8.5-7" />
    </svg>
  );
}
