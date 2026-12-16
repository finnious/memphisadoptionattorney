# Memphis Adoption Attorneys — memphisadoptionattorney.com

Rebuild of the WordPress/Divi site as **Astro + Tailwind CSS v4**, deployed to **Cloudflare Workers (static assets)**. All page copy is carried over from the live site; layout, typography, navigation, mobile UX, and SEO are new.

## Pages
| Path | Source |
|---|---|
| `/` | Home |
| `/adoption/` | Adoption |
| `/stepparent-adoption/` | Stepparent Adoption |
| `/termination-of-parental/` | Termination of Parental Rights (URL kept for SEO) |
| `/faqs/` | FAQs (expandable, with FAQPage schema) |
| `/contact-us/` | Contact, hours, map |

Redirects (`public/_redirects`): the old `/links/` citation page and the 2020 `/covid-19-virus-policy/` page 301 to `/contact-us/`.

## What's improved
- Sticky header with click-to-call; sticky mobile call / message bar
- `LegalService` JSON-LD (NAP, hours, service area, attorney) + `FAQPage` schema
- Sitemap, robots.txt, canonical tags, unique meta descriptions
- Accessible markup: skip link, semantic headings, `<details>` FAQs, labeled form fields
- No jQuery/Divi — static HTML, self-hosted fonts (Fraunces + Inter)

## Edit content
- Firm details (phone, address, hours, service area): `src/data/site.ts`
- FAQs: `src/data/faqs.ts`
- Page copy: `src/pages/*.astro`
- **Attorney headshot:** copy `CURTIS.png` from WP Media into `public/images/curtis-runger.png` and set `attorneyPhoto: '/images/curtis-runger.png'` in `src/data/site.ts` (a monogram shows until then).

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
npm run preview    # build + wrangler dev (includes /api/contact)
npm run deploy     # build + wrangler deploy
```

## Contact form
`worker/index.js` handles `POST /api/contact` and emails the inquiry through [Resend](https://resend.com).
1. Verify the sending domain in Resend (or change `CONTACT_FROM` in `wrangler.jsonc`).
2. `npx wrangler secret put RESEND_API_KEY`
3. `CONTACT_TO` defaults to `help@douglassrunger.com`.

Until the key is set, the form shows a "please call us" fallback message.
