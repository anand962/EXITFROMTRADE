import { esc, icons, fmtDate, docList, documents } from '../layout.mjs';
import { activities } from '../activities.mjs';

export default {
  path: '/',
  title: 'Home',
  description: 'North Bangalore Ex-Servicemen Association (NBEA) brings together veterans of the Army, Navy and Air Force living in and around North Bengaluru, and supports them and their families.',
  render: ({ site, news }) => `
<section class="hero">
  <div class="wrap hero-inner">
    <div>
      <p class="eyebrow">North Bangalore Ex-Servicemen Association</p>
      <h1>Once a Soldier,<em>Always a Soldier.</em></h1>
      <p class="lead">Since 2010 we have brought together veterans of the Army, Navy and Air Force living in and around North Bengaluru: to look after one another, support their families, and keep serving the community.</p>
      <div class="btn-row">
        <a class="btn btn-gold" href="/join/">Become a member ${icons.arrow}</a>
        <a class="btn btn-ghost-light" href="/donate/">Support our work</a>
      </div>
    </div>
    <div class="hero-emblem">
      <img src="/images/nbea-logo.png" width="420" height="420" alt="NBEA emblem: an eagle over an anchor and crossed swords, representing the Air Force, Navy and Army" fetchpriority="high">
    </div>
  </div>
</section>

<div class="wrap">
  <div class="stats" role="list">
    ${site.stats.map((s) => `<div class="stat" role="listitem"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('')}
  </div>
</div>

<section class="section">
  <div class="wrap split split-wide">
    <div>
      <p class="eyebrow">About NBEA</p>
      <h2>A home for every veteran in North Bengaluru</h2>
      <p>NBEA was formed to bring all ex-servicemen and their families in and around North Bengaluru under one umbrella, so that they can help each other and build lasting bonds. The association was formally inaugurated on <strong>10 July 2010</strong> at the Acharya Institute of Management and Science, Peenya, and registered as a society in 2012.</p>
      <p>Over the years NBEA has delivered most of the objectives set out by its founder chairman, Vet. P.G.K. Nair, at that first meeting, and has grown to more than 1,100 members.</p>
      <a class="btn btn-outline" href="/about/">Our story and objectives ${icons.arrow}</a>
    </div>
    <div class="card">
      <h3>Who can join</h3>
      <p>Retired, discharged or released personnel of the Army, Navy and Air Force living in and around North Bengaluru, and the spouses of deceased ex-servicemen.</p>
      <p class="muted small">Membership fee: ₹500. Family pensioners of deceased members are enrolled as Associate Members free of charge.</p>
      <a class="btn btn-navy btn-sm" href="/join/">Apply for membership</a>
    </div>
  </div>
</section>

<section class="section section-cream">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">What we do</p>
      <h2>Service did not end with retirement</h2>
      <p>Some of the social and charitable work NBEA members have carried out together.</p>
    </div>
    <div class="grid grid-2">
      ${activities.map((a) => `<div class="feature"><span class="card-icon">${icons[a.icon]}</span><p>${esc(a.title)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-navy">
  <div class="wrap pledge">
    <p class="eyebrow" style="color:var(--gold-2)">The NBEA Pledge</p>
    <span class="mark" aria-hidden="true">“</span>
    <blockquote>
      <p>We, the Members of North Bangalore Ex-Servicemen Association, hereby declare our unflinching loyalty to our association. We shall do everything possible to uphold the unity and integrity of our Motherland.</p>
      <p>It shall be our endeavour to support the ex-service personnel and their families through our association.</p>
      <p>We shall remain united forever and keep our association free from politics, religion, regionalism, caste, creed or any other consideration which may adversely affect our unity, and we shall work for the success of our association.</p>
    </blockquote>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <p class="eyebrow">News &amp; events</p>
      <h2>Latest from NBEA</h2>
      ${news.slice(0, 2).map((n) => `
        <article class="card" style="margin-bottom:1rem">
          <span class="tag">${esc(n.tag || 'News')}</span>
          <h3>${esc(n.title)}</h3>
          <p class="muted small">${fmtDate(n.date)}</p>
          <p>${esc(n.body[0])}</p>
        </article>`).join('')}
      <a class="btn btn-outline" href="/news/">All news &amp; events ${icons.arrow}</a>
    </div>
    <div>
      <p class="eyebrow">Downloads</p>
      <h2>Documents</h2>
      ${docList(documents)}
    </div>
  </div>
</section>

<section class="section section-cream">
  <div class="wrap">
    <div class="cta-band">
      <div>
        <h2>Help NBEA build a home of its own</h2>
        <p>We are raising funds to buy land for our own office for social and charitable work. Donations are eligible for tax exemption under Section 80G.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-gold" href="/donate/">Donate now</a>
        <a class="btn btn-ghost-light" href="/contact/">Talk to us</a>
      </div>
    </div>
  </div>
</section>`,
};
