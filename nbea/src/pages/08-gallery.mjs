import { esc, icons, pageHero } from '../layout.mjs';

export default {
  path: '/gallery/',
  title: 'Gallery',
  description: 'Photographs from events, camps and celebrations of the North Bangalore Ex-Servicemen Association.',
  render: ({ gallery, site }) => `
${pageHero({ eyebrow: 'Moments', title: 'Gallery', lead: 'Photographs from our camps, celebrations and gatherings.' })}

<section class="section">
  <div class="wrap">
    ${gallery.length ? `
    <div class="gallery">
      ${gallery.map((g) => `<figure style="margin:0">
        <button type="button" data-full="${esc(g.src)}" data-caption="${esc(g.caption || '')}" aria-label="View larger${g.caption ? `: ${esc(g.caption)}` : ''}">
          <img src="${esc(g.thumb || g.src)}" alt="${esc(g.alt || g.caption || '')}" loading="lazy" width="400" height="300">
        </button>
        ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}
      </figure>`).join('')}
    </div>
    <dialog class="lightbox" aria-label="Photo viewer"><button type="button" class="close" aria-label="Close">${icons.close}</button><img alt=""><p></p></dialog>`
    : `<div class="empty"><span class="card-icon">${icons.camera}</span><h2 style="font-size:1.5rem">Photographs coming soon</h2><p>We are gathering photographs from NBEA events. Have pictures from a camp, Raising Day or AGM? Email them to <a href="mailto:${site.email}">${esc(site.email)}</a>.</p></div>`}
  </div>
</section>`,
};
