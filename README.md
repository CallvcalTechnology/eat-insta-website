# eatinsta-website

Eatinsta's public website: one product page for EatInsta POS IQ, and the legal pages that the
Play Store, Google sign-in verification and Razorpay ask for.

| Page | Path | Source |
|---|---|---|
| Home | `/` | `src/app/page.tsx` |
| Privacy policy | `/privacy/` | `src/content/legal/privacy.md` |
| Terms of service | `/terms/` | `src/content/legal/terms.md` |
| Refunds and cancellations | `/refunds/` | `src/content/legal/refunds.md` |
| Delete your account or data | `/delete-account/` | `src/content/legal/delete-account.md` (the Play Store's account-deletion URL) |
| Contact and grievances | `/contact/` | `src/app/contact/page.tsx` |

It is a fully static site (Next.js 16, `output: 'export'`): no server, no cookies, no analytics,
no outside scripts. Fonts are downloaded at build time and served from the site itself.

## Run it

```bash
npm install
npm run dev          # http://localhost:3330
npm run build        # writes the site to out/
npm run preview      # serves out/ at http://localhost:3331
npm test             # unit tests: the bill adds up, every legal fact resolves, banned claims
npm run lint
npm run typecheck
```

## Editing the words

- **Company facts** (legal name, address, emails, grievance officer, retention periods, refund
  window…) live only in `src/content/company.ts`. The legal texts use them as `{{name}}`, so each
  is written once.
  - Set `confirmed: true` once the owner (and, for legal terms, the lawyer) has signed off a value.
  - An unconfirmed value is highlighted on the page, and the legal pages say they are a draft.
- **Legal texts** are plain Markdown in `src/content/legal/`, so a lawyer can edit them directly.
  `## ` headings become the contents list. Change the `version` in `src/lib/legal.ts` with any
  change to the text.
  - The privacy policy's version must match the in-app notice (`privacy_notice.dart`, 2026-12-07).
- When a lawyer has signed off a whole text, set its flag in `LEGAL_REVIEW` (`company.ts`).

## Before going public

```bash
npm run check:launch
```

It fails, and lists what is left, while any company fact is unconfirmed or any legal text is not
signed off. Point the public domain at the site only once it passes.

## Deploy

`npm run build` with these set (see `.env.example`):

- `NEXT_PUBLIC_SITE_URL`: the public address, e.g. `https://eatinsta.com`;
- `NEXT_PUBLIC_SITE_ENV=production`: only then do search engines get to index it. Any other value
  serves a `robots.txt` that disallows everything, which is right for qa.

Then serve `out/` as static files from any web server (Apache, Nginx, S3 + CloudFront). Because
`trailingSlash` is on, `/privacy/` is `out/privacy/index.html` and needs no rewrite rules.
Set the security headers in the server, for example in Apache:

```apache
Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'"
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
ErrorDocument 404 /404.html
```

After it is live, give the URLs to:

- the app's release build: `--dart-define=EATINSTA_PRIVACY_URL=https://<domain>/privacy/`;
- Google Cloud → OAuth consent screen: home page, privacy policy and terms of service links;
- Play Console: privacy policy URL, and `/delete-account/` as the account-deletion URL;
- Razorpay: website, terms, refunds and contact pages for the account's website review.

## Design

The design record is `../EATINSTA_WEBSITE_DESIGN.md`.
