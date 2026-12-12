import Link from 'next/link';
import type { ComponentProps } from 'react';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PENDING_SCHEME } from '@/lib/fill';
import { slugify } from '@/lib/slug';
import styles from './legal.module.css';

const textOf = (children: unknown): string =>
  Array.isArray(children) ? children.map(textOf).join('') : typeof children === 'string' ? children : '';

function Anchor({ href = '', children }: ComponentProps<'a'>) {
  // An unconfirmed company fact (src/lib/fill.ts): marked, never a link.
  if (href.startsWith(PENDING_SCHEME)) {
    return (
      <mark className="pending-fact" title="To be confirmed">
        {children}
      </mark>
    );
  }
  if (href.startsWith('/')) return <Link href={href}>{children}</Link>;
  return <a href={href}>{children}</a>;
}

/** A legal text from src/content/legal, rendered to React elements: no raw HTML ever reaches the page. */
export function LegalMarkdown({ markdown }: { markdown: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      urlTransform={(url) => (url.startsWith(PENDING_SCHEME) ? url : defaultUrlTransform(url))}
      components={{
        a: Anchor,
        h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
        table: ({ children }) => (
          // A wide table scrolls inside its own frame on a phone, not the whole page.
          <div className={styles.tableFrame} role="region" aria-label="Table" tabIndex={0}>
            <table>{children}</table>
          </div>
        ),
      }}
    >
      {markdown}
    </Markdown>
  );
}
