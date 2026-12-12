'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './site-chrome.module.css';

const LINKS = [
  { href: '/privacy/', label: 'Privacy' },
  { href: '/terms/', label: 'Terms' },
  { href: '/contact/', label: 'Contact' },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className={styles.navList}>
      {LINKS.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={styles.navLink} aria-current={pathname === l.href ? 'page' : undefined}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
