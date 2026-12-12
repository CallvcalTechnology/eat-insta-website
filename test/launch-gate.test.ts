import { describe, expect, it } from 'vitest';
import { COMPANY, LEGAL_REVIEW, isSettled } from '@/content/company';

/**
 * `npm run check:launch`: fails, and lists what is left, while any company fact is unconfirmed or
 * any legal text is not signed off. Run it before pointing the public domain at the site.
 */
describe.runIf(process.env.LAUNCH_CHECK === '1')('ready to publish', () => {
  it('every company fact is confirmed', () => {
    const left = Object.entries(COMPANY)
      .filter(([, f]) => !isSettled(f))
      .map(([name, f]) => `${name}: ${f.value}  (${f.note})`);
    expect(left, `Still to confirm in src/content/company.ts:\n${left.join('\n')}`).toEqual([]);
  });

  it('every legal text is signed off', () => {
    const left = Object.entries(LEGAL_REVIEW).filter(([, ok]) => !ok).map(([k]) => k);
    expect(left, 'Legal texts not yet signed off (LEGAL_REVIEW in src/content/company.ts)').toEqual([]);
  });
});
