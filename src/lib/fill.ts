import { COMPANY, factFor, type FactName } from '@/content/company';

/** The link scheme the Markdown renderer turns into a "to be confirmed" mark. */
export const PENDING_SCHEME = 'tbc:';

const escapeMarkdown = (s: string) => s.replace(/([\\[\]*_`<>])/g, '\\$1');

/**
 * Puts each `{{fact}}` of a legal text in place. A settled value goes in as plain text; an
 * unsettled one as a `tbc:` link, which the renderer marks. An unknown name fails the build, so a
 * typo can never reach the page as `{{...}}`.
 */
export function fillFacts(markdown: string): string {
  return markdown.replace(/\{\{\s*([a-zA-Z]+)\s*\}\}/g, (_, name: string) => {
    if (!(name in COMPANY)) throw new Error(`Unknown company fact {{${name}}} in a legal text`);
    const { text, pending } = factFor(name as FactName);
    const safe = escapeMarkdown(text);
    return pending ? `[${safe}](${PENDING_SCHEME}${name})` : safe;
  });
}

/** The `## ` headings of a text, in order: the contents list. */
export function headingsOf(markdown: string): string[] {
  return markdown
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.slice(3).trim());
}
