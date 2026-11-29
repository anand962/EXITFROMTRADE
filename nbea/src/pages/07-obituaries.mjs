import { esc, icons, pageHero, fmtDate } from '../layout.mjs';

export default {
  path: '/obituaries/',
  title: 'Obituaries',
  description: 'In memory of members of the North Bangalore Ex-Servicemen Association who have passed away.',
  render: ({ obituaries, site }) => `
${pageHero({ eyebrow: 'In memoriam', title: 'Obituaries', lead: '“Lives are like rivers: eventually they go where they must.” We remember the members of our fraternity who have left us.' })}

<section class="section">
  <div class="narrow">
    ${obituaries.length ? `<div class="grid" style="gap:1.25rem">${obituaries.map((o) => `
      <article class="obit">
        ${o.photo ? `<img src="${esc(o.photo)}" alt="${esc(o.name)}" loading="lazy">` : `<div class="avatar"></div>`}
        <div>
          <h2 style="font-size:1.4rem;margin-bottom:.2rem">${esc(o.name)}</h2>
          ${o.service ? `<p class="muted" style="margin:0">${esc(o.service)}</p>` : ''}
          <p class="dates">${[o.born && `Born ${fmtDate(o.born)}`, o.date && `Passed away ${fmtDate(o.date)}`].filter(Boolean).join(' · ')}</p>
          ${o.text ? `<p>${esc(o.text)}</p>` : ''}
        </div>
      </article>`).join('')}</div>`
    : `<div class="empty"><span class="card-icon">${icons.candle}</span><h2 style="font-size:1.5rem">No notices published</h2><p>Obituary notices for NBEA members will appear here.</p></div>`}
  </div>
</section>

<section class="section section-cream">
  <div class="narrow">
    <h2>Informing the association of a bereavement</h2>
    <p>If a member of NBEA has passed away, please let us know so that the association can stand with the family and publish a notice here.</p>
    <p>Call <a href="tel:${site.phoneHref}">${esc(site.phone)}</a> or email <a href="mailto:${site.email}">${esc(site.email)}</a> with the member's name, service details, a photograph (if the family wishes) and the date of passing.</p>
    <div class="callout"><p><strong>Continuing membership for the family:</strong> under the NBEA by-laws, the family pensioner of a deceased member may become an Associate Member without paying any membership fee.</p></div>
  </div>
</section>`,
};
