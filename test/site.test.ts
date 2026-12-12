import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPANY, type CompanyFact } from '@/content/company';
import { emailHrefFor, whatsappHrefFor } from '@/lib/contact-links';
import { fillFacts, headingsOf } from '@/lib/fill';
import { LEGAL_DOCS, loadLegal, type LegalKey } from '@/lib/legal';
import { SAMPLE_BILL, workOutBill } from '@/lib/sample-bill';
import { isIndexed, robotsFor, sitemapFor } from '@/lib/site';
import { slugify } from '@/lib/slug';

const settled = (value: string): CompanyFact => ({ value, confirmed: true, note: '' });

describe('the sample bill', () => {
  it('adds up: items, CGST and SGST, round-off, total', () => {
    const b = SAMPLE_BILL;
    expect(b.subtotal).toBe(b.lines.reduce((s, l) => s + l.qty * l.rate, 0));
    expect(b.cgst).toBe(b.sgst);
    expect(Math.round((b.subtotal + b.cgst + b.sgst + b.roundOff) * 100) / 100).toBe(b.total);
    expect(Number.isInteger(b.total)).toBe(true);
  });

  it('rounds the total to the nearest rupee', () => {
    expect(workOutBill([{ name: 'Tea', qty: 1, rate: 98 }], 5)).toMatchObject({ cgst: 2.45, total: 103, roundOff: 0.1 });
  });
});

describe('legal texts', () => {
  const keys = Object.keys(LEGAL_DOCS) as LegalKey[];

  it.each(keys)('%s: every {{fact}} exists, and nothing is left unfilled', (key) => {
    const { markdown, headings } = loadLegal(key);
    expect(markdown).not.toMatch(/\{\{|\}\}/);
    expect(headings.length).toBeGreaterThan(3);
    expect(new Set(headings.map(slugify)).size).toBe(headings.length);
  });

  it('refuses an unknown fact', () => {
    expect(() => fillFacts('Write to {{contactEmai}}')).toThrow(/contactEmai/);
  });

  it('marks an unsettled fact for the renderer and escapes its brackets', () => {
    expect(fillFacts('GSTIN {{gstin}}.')).toBe('GSTIN [\\[GSTIN\\]](tbc:gstin).');
  });

  it('reads the contents list from ## headings only', () => {
    expect(headingsOf('# A\n## 1. One\ntext\n### sub\n## 2. Two')).toEqual(['1. One', '2. Two']);
  });

  it('keeps the privacy policy on the version of the in-app notice', () => {
    expect(LEGAL_DOCS.privacy.version).toBe('2026-12-07');
    // The owner's text dates itself 7 December 2026, the day of that version.
    expect(LEGAL_DOCS.privacy.effectiveFrom).toBe('7 December 2026');
    expect(loadLegal('privacy').markdown).toContain('**Last updated:** 7 December 2026');
  });

  it('every internal link in the texts goes to a page that exists', () => {
    const routes = new Set(['/', ...readdirSync(path.join(process.cwd(), 'src/app'), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => `/${d.name}/`)]);
    for (const key of keys) {
      for (const m of loadLegal(key).markdown.matchAll(/\]\((\/[^)]*)\)/g)) expect(routes).toContain(m[1]);
    }
  });
});

describe('claims the site must never make (EATINSTA_BUSINESS_SITE_DESIGN §3, §4)', () => {
  const files = ['src/app/page.tsx', 'src/components/drawings/bill-pair.tsx', 'src/lib/legal.ts'];
  const text = files.map((f) => readFileSync(path.join(process.cwd(), f), 'utf8')).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');

  it.each([
    /seamless/i, /all-in-one/i, /AI-powered/i, /GST-compliant/i, /loyalty/i, /\bSMS\b/, /iPhone|iOS/,
    /testimonial/i, /₹\s?\d+\s*\/\s*(month|year)/i, /lightning|blazing/i,
  ])('home page and summaries avoid %s', (pattern) => {
    expect(text).not.toMatch(pattern);
  });

  it('never says a bill can be deleted: erasing is only ever Eatinsta’s copy', () => {
    expect(text).not.toMatch(/delete (your|the) bills?/i);
  });
});

describe('contact links', () => {
  it('opens WhatsApp only for a confirmed number with its country code', () => {
    expect(whatsappHrefFor(COMPANY.whatsapp)).toBeNull();
    expect(whatsappHrefFor(settled('98765 43210'))).toBeNull();
    expect(whatsappHrefFor(settled('+91 98765 43210'), 'Hi')).toBe('https://wa.me/919876543210?text=Hi');
  });

  it('opens email only for a confirmed real address', () => {
    expect(emailHrefFor(settled('not an address'))).toBeNull();
    expect(emailHrefFor(settled('help@eatinsta.com'))).toBe('mailto:help@eatinsta.com');
  });
});

describe('search engines', () => {
  it('only a launch-ready production build is indexed and has a sitemap', () => {
    expect(isIndexed('qa', true)).toBe(false);
    expect(isIndexed('production', false)).toBe(false);
    expect(isIndexed('production', true)).toBe(true);
    expect(robotsFor('https://eatinsta.com', false)).toEqual({ rules: { userAgent: '*', disallow: '/' } });
    expect(sitemapFor('https://eatinsta.com', false)).toEqual([]);
    expect(robotsFor('https://eatinsta.com', true).sitemap).toBe('https://eatinsta.com/sitemap.xml');
    expect(sitemapFor('https://eatinsta.com', true).map((e) => e.url)).toContain('https://eatinsta.com/privacy/');
  });
});
