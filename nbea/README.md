# nbea.in: North Bangalore Ex-Servicemen Association

A rebuild of [nbea.in](https://www.nbea.in), based on the Wayback Machine snapshot of the old WordPress site
(home page captured March 2025, other pages September/December 2023).

It is a plain static site: no database, no plugins, no dependencies. It runs on any web host, including the
existing cPanel hosting, Netlify, Cloudflare Pages or GitHub Pages.

## Build and preview

Needs Node.js 18 or newer. Nothing to install.

```bash
cd nbea
npm run dev      # builds to dist/ and serves it at http://localhost:8080
npm run build    # builds to dist/ only
```

To publish, upload the **contents** of `dist/` to the web root (`public_html/` on cPanel).

## Pages

| Page | URL | Old WordPress URL (redirected) |
| --- | --- | --- |
| Home | `/` | `/` |
| About, objectives, by-laws summary | `/about/` | `/about-us/` |
| Office bearers | `/office-bearers/` | `/members-directory-2/` |
| Join NBEA (membership application) | `/join/` | `/membership-registration/` |
| News & events | `/news/` | `/news-events/` |
| Donate | `/donate/` | `/donate/` |
| Obituaries | `/obituaries/` | `/obituaries/` |
| Gallery | `/gallery/` | `/gallery/` |
| Contact | `/contact/` | `/contact-us/` |

Old URLs, including the old PDF links under `/wp-content/uploads/`, redirect to the new ones. The build writes
`.htaccess` (Apache/cPanel), `_redirects` (Netlify/Cloudflare) and stub pages that work on any host.

## Editing content

Almost everything the committee will want to update lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `site.json` | Name, phone, email, addresses, member/event counts, bank details, UPI ID/QR, Facebook link, form endpoint |
| `office-bearers.json` | Patrons, advisors and elected office bearers. Add `"photo": "/images/people/name.jpg"` to show a photo |
| `news.json` | News items: `date` (YYYY-MM-DD), `title`, `tag`, `body` (list of paragraphs), optional `link` |
| `events.json` | Upcoming events: `date`, `title`, `type`, `time`, `venue`, `body`. Past dates drop off automatically |
| `obituaries.json` | `name`, `service`, `born`, `date`, `text`, optional `photo` |
| `gallery.json` | Photos: `src`, optional `thumb`, `caption`, `alt` |

Put images in `public/images/` and documents in `public/documents/`, then rebuild.

Example gallery entry:

```json
[{ "src": "/images/gallery/raising-day-2024-1.jpg", "caption": "Raising Day, July 2024" }]
```

Page text is in `src/pages/*.mjs`; the shared header and footer are in `src/layout.mjs`; styles in
`public/css/site.css`.

## Forms (membership and contact)

A static site cannot send email by itself. Two options:

1. **Default (no setup):** submitting opens the visitor's email app with the form filled in, addressed to
   `contact@nbea.in`. Members can also print the membership form and hand it in.
2. **Recommended:** create a free form endpoint (e.g. Formspree, Web3Forms, Basin, or a Google Apps Script) and
   put its URL in `formEndpoint` in `site.json`. Submissions then arrive by email with no email app needed.

## Things to fill in before going live

- **UPI:** the old UPI QR image was never archived. Add `upiId` and/or `upiQr` (e.g. `/images/upi-qr.png`) in
  `site.json`.
- **Facebook:** the old site had a Facebook icon but the link was not captured. Add it as `facebook` in `site.json`.
- **Office bearers:** names come from the September 2023 appeal letter. Update after each election.
- **Gallery and obituaries:** none of the old photos were archived, so these pages start empty and show a
  friendly message until entries are added.
- **Counts:** "1,130 members" and "85 events" are from the March 2025 capture. Update in `site.json`.
- **Member list:** the old site linked a public Google Sheet of members. It is deliberately not linked here,
  because it exposes members' personal details to anyone. If members need it, share it privately.
