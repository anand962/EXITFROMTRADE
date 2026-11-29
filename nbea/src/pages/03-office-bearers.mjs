import { esc, icons, pageHero } from '../layout.mjs';

const initials = (name) => name.replace(/\b(Vet|Lt|Gen|Wg|Cdr|Sqn|Ldr|Dr|Retd|Hc|Manav|Ratna)\b\.?/gi, '').replace(/[().,]/g, ' ').trim().split(/\s+/).filter((w) => w.length > 1).slice(-2).map((w) => w[0]).join('').toUpperCase();
const avatar = (p) => `<div class="avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy">` : esc(initials(p.name))}</div>`;
const person = (p, cls = '') => `
  <article class="person ${cls}">
    ${avatar(p)}
    <div>
      <p class="role">${esc(p.role)}</p>
      <h3>${esc(p.name)}</h3>
      ${p.note ? `<p>${esc(p.note)}</p>` : ''}
    </div>
  </article>`;

export default {
  path: '/office-bearers/',
  title: 'Office Bearers',
  description: 'The patrons, advisors and elected office bearers of the North Bangalore Ex-Servicemen Association.',
  render: ({ bearers, site }) => `
${pageHero({ eyebrow: 'Leadership', title: 'Office Bearers', lead: 'NBEA is run by an Executive Committee elected by its members every two years.' })}

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Patrons</h2></div>
    <div class="grid grid-2">${bearers.patrons.map((p) => person(p, 'person-lg')).join('')}</div>

    <div class="section-head" style="margin-top:3.5rem"><h2>Executive Committee</h2><p>Elected office bearers.</p></div>
    <div class="people">${bearers.bearers.map((p) => person(p)).join('')}</div>

    <div class="section-head" style="margin-top:3.5rem"><h2>Advisors</h2></div>
    <div class="people">${bearers.advisors.map((p) => person(p)).join('')}</div>

    <p class="muted small" style="margin-top:2.5rem">As listed in ${esc(bearers.source)}. To reach any office bearer, please contact the association office on <a href="tel:${site.phoneHref}">${esc(site.phone)}</a> or <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
  </div>
</section>

<section class="section section-cream">
  <div class="wrap">
    <div class="cta-band">
      <div><h2>Want to serve on the committee?</h2><p>Any member of 12 consecutive months may stand for election at the AGM. See the by-laws for details.</p></div>
      <div class="btn-row"><a class="btn btn-gold" href="/about/#documents">Read the by-laws</a></div>
    </div>
  </div>
</section>`,
};
