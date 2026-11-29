import { esc, icons, pageHero, fmtDate } from '../layout.mjs';

const dateBox = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return `<time class="news-date" datetime="${iso}"><span class="d">${d.getDate()}</span><span class="my">${d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span></time>`;
};

export default {
  path: '/news/',
  title: 'News & Events',
  description: 'News, events and announcements from the North Bangalore Ex-Servicemen Association, and updates on veterans’ affairs.',
  render: ({ news, events, site }) => {
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = events.filter((e) => e.date >= today);
    return `
${pageHero({ eyebrow: 'Stay informed', title: 'News &amp; Events', lead: 'Association activities, upcoming events and news that matters to veterans.' })}

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Upcoming events</h2></div>
    ${upcoming.length ? `<div class="news-list">${upcoming.map((e) => `
      <article class="news-item">${dateBox(e.date)}<div><span class="tag">${esc(e.type || 'Event')}</span><h3>${esc(e.title)}</h3>
      ${e.time || e.venue ? `<p class="muted">${[e.time, e.venue].filter(Boolean).map(esc).join(' · ')}</p>` : ''}
      ${(e.body || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div></article>`).join('')}</div>`
    : `<div class="empty"><span class="card-icon">${icons.calendar}</span><h3>No upcoming events listed</h3><p>Our Raising Day is celebrated every July, and the AGM is held each year after the financial year closes. For dates of upcoming camps and meetings, call <a href="tel:${site.phoneHref}">${esc(site.phone)}</a>.</p></div>`}

    <div class="section-head" style="margin-top:4rem"><h2>News</h2></div>
    <div class="news-list">
      ${news.map((n) => `
      <article class="news-item" id="${n.date}">
        ${dateBox(n.date)}
        <div>
          <span class="tag">${esc(n.tag || 'News')}</span>
          <h3>${esc(n.title)}</h3>
          ${n.body.map((p) => `<p>${esc(p)}</p>`).join('')}
          ${n.link ? `<p><a href="${esc(n.link)}" rel="noopener">Read more ${icons.arrow}</a></p>` : ''}
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>`;
  },
};
