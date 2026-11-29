// Shared page shell, helpers and icons.

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const fmtDate = (iso) =>
  iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

const svg = (d, extra = '') =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

export const icons = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  pin: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
  doc: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  heart: svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
  drop: svg('<path d="M12 2.7s7 7.3 7 12.3a7 7 0 0 1-14 0c0-5 7-12.3 7-12.3z"/>'),
  health: svg('<path d="M3 12h4l2-5 4 10 2-5h6"/>'),
  basket: svg('<path d="M5 11h14l-1.5 9h-11z"/><path d="m9 11 3-7 3 7"/>'),
  shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  briefcase: svg('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>'),
  cross: svg('<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>'),
  school: svg('<path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
  computer: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  hands: svg('<path d="M7 11V7a2 2 0 0 1 4 0v4M11 9V5a2 2 0 0 1 4 0v6M15 10V8a2 2 0 0 1 4 0v5a8 8 0 0 1-8 8h-1a7 7 0 0 1-6-3.3L2 15a2 2 0 0 1 3.4-2L7 15"/>'),
  copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  check: svg('<path d="m5 12 5 5 9-10"/>'),
  menu: svg('<path d="M3 6h18M3 12h18M3 18h18"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  camera: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  candle: svg('<path d="M12 2c1.5 2 2 3 2 4a2 2 0 0 1-4 0c0-1 .5-2 2-4z"/><rect x="9" y="10" width="6" height="12" rx="1"/>'),
  calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
  facebook: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1V8H8v3.4h2.6V22H14V11.4h2.7l.4-3.4z"/></svg>',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/office-bearers/', label: 'Office Bearers' },
  { href: '/news/', label: 'News & Events' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/obituaries/', label: 'Obituaries' },
  { href: '/contact/', label: 'Contact' },
];

export const documents = [
  { file: 'nbea-objectives.pdf', title: 'Memorandum & Objectives of NBEA', meta: 'PDF · 3 pages' },
  { file: 'nbea-bylaws.pdf', title: 'NBEA Rules & By-Laws (registered copy)', meta: 'PDF · 13 pages · 6 MB' },
  { file: 'nbea-appeal-2023-english.pdf', title: 'Appeal for donations, 2023 (English)', meta: 'PDF · 1 page' },
  { file: 'nbea-appeal-2023-kannada.pdf', title: 'ದೇಣಿಗೆಗಾಗಿ ಮನವಿ, 2023 (Kannada)', meta: 'PDF · 1 page', lang: 'kn' },
  { file: 'nbea-souvenir-requisition-form.pdf', title: 'Souvenir advertisement requisition form', meta: 'PDF · 1 page' },
];

export const docList = (items = documents) => `
  <ul class="doc-list">
    ${items.map((d) => `<li><a href="/documents/${d.file}" ${d.lang ? `lang="${d.lang}"` : ''} target="_blank" rel="noopener">${icons.doc}<span><strong>${esc(d.title)}</strong><small>${esc(d.meta)}</small></span></a></li>`).join('')}
  </ul>`;

export const pageHero = ({ eyebrow, title, lead }) => `
  <section class="page-hero">
    <div class="wrap">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
  </section>`;

export function layout({ page, data, body }) {
  const { site } = data;
  const title = page.path === '/' ? `${site.name} (${site.shortName}) | ${site.motto}` : `${page.title} | ${site.shortName}`;
  const canonical = site.url + (page.path === '/404.html' ? '/' : page.path);
  const isCurrent = (href) => (href === '/' ? page.path === '/' : page.path.startsWith(href));
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.name,
    alternateName: site.shortName,
    slogan: site.motto,
    url: site.url,
    logo: site.url + '/images/nbea-logo.png',
    email: site.email,
    telephone: site.phoneHref,
    foundingDate: '2010-07-10',
    address: { '@type': 'PostalAddress', streetAddress: 'No. 10 & 11, Krupa Complex, Kalathur Layout, Gangamma Circle, Jalahalli East', addressLocality: 'Bengaluru', postalCode: '560013', addressRegion: 'Karnataka', addressCountry: 'IN' },
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/images/og-card.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e213d">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
${page.path === '/' ? `<script type="application/ld+json">${JSON.stringify(orgLd)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="topbar">
  <div class="wrap">
    <span class="topbar-motto">“${esc(site.motto)}”</span>
    <span class="topbar-links">
      <a href="tel:${site.phoneHref}">${icons.phone}<span>${esc(site.phone)}</span></a>
      <a href="mailto:${site.email}">${icons.mail}<span>${esc(site.email)}</span></a>
    </span>
  </div>
</div>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)}, home">
      <picture><source srcset="/images/nbea-logo-96.webp 1x, /images/nbea-logo-192.webp 2x" type="image/webp"><img src="/images/nbea-logo-96.png" width="56" height="56" alt=""></picture>
      <span class="brand-text"><strong>NBEA</strong><span>North Bangalore Ex-Servicemen Association</span></span>
    </a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav"><span class="open">${icons.menu}</span><span class="shut">${icons.close}</span><span class="label">Menu</span></button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <ul>
        ${nav.map((n) => `<li><a href="${n.href}"${isCurrent(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
      <div class="nav-cta">
        <a class="btn btn-outline btn-sm" href="/donate/"${isCurrent('/donate/') ? ' aria-current="page"' : ''}>Donate</a>
        <a class="btn btn-gold btn-sm" href="/join/"${isCurrent('/join/') ? ' aria-current="page"' : ''}>Join NBEA</a>
      </div>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-about">
      <img src="/images/nbea-logo-96.png" width="64" height="64" alt="NBEA emblem" loading="lazy">
      <p><strong>${esc(site.name)}</strong><br>Uniting veterans of the Army, Navy and Air Force in and around North Bengaluru since ${esc(site.founded)}.</p>
      <p class="small">Registered society, Reg. No. ${esc(site.registration)}. Donations are eligible for tax exemption under Section 80G of the Income Tax Act.</p>
    </div>
    <div>
      <h2>Visit us</h2>
      <p class="small"><strong>Registered office</strong><br>${site.registeredOffice.lines.map(esc).join('<br>')}</p>
      <p class="small"><strong>Office</strong><br>${site.office.lines.map(esc).join('<br>')}</p>
    </div>
    <div>
      <h2>Get in touch</h2>
      <ul class="footer-contact">
        <li><a href="tel:${site.phoneHref}">${icons.phone}${esc(site.phone)}</a></li>
        <li><a href="mailto:${site.email}">${icons.mail}${esc(site.email)}</a></li>
        ${site.facebook ? `<li><a href="${esc(site.facebook)}" rel="noopener">${icons.facebook}Facebook</a></li>` : ''}
      </ul>
    </div>
    <div>
      <h2>Quick links</h2>
      <ul class="footer-links">
        <li><a href="/join/">Become a member</a></li>
        <li><a href="/donate/">Donate</a></li>
        <li><a href="/about/#documents">By-laws &amp; documents</a></li>
        <li><a href="/obituaries/">Inform us of a bereavement</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}. Apolitical, non-religious and free from regional, communal, caste or creed considerations.</p>
  </div>
</footer>
<script src="/js/site.js" defer></script>
${page.scripts || ''}
</body>
</html>`;
}
