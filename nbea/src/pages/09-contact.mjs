import { esc, icons, pageHero } from '../layout.mjs';

export default {
  path: '/contact/',
  title: 'Contact Us',
  description: 'Contact the North Bangalore Ex-Servicemen Association: address, phone, email and a message form.',
  render: ({ site }) => `
${pageHero({ eyebrow: 'Get in touch', title: 'Contact us', lead: 'Questions about membership, welfare support, events or donations? We are here to help.' })}

<section class="section">
  <div class="wrap split split-wide">
    <div>
      <h2>Send us a message</h2>
      <form class="form" data-nbea-form novalidate data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.email)}" data-phone="${esc(site.phone)}" data-subject="Message from nbea.in">
        <div class="fields">
          <div class="field"><label for="c-first">First name <span class="req" aria-hidden="true">*</span></label><input id="c-first" name="First name" required autocomplete="given-name"></div>
          <div class="field"><label for="c-last">Last name</label><input id="c-last" name="Last name" autocomplete="family-name"></div>
          <div class="field"><label for="c-email">Email <span class="req" aria-hidden="true">*</span></label><input id="c-email" name="Email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="c-phone">Phone</label><input id="c-phone" name="Phone" type="tel" autocomplete="tel"></div>
          <div class="field full"><label for="c-topic">Topic</label><select id="c-topic" name="Topic"><option>General enquiry</option><option>Membership</option><option>Welfare support</option><option>Donation</option><option>Events</option><option>Bereavement</option></select></div>
          <div class="field full"><label for="c-msg">Message <span class="req" aria-hidden="true">*</span></label><textarea id="c-msg" name="Message" required></textarea></div>
        </div>
        <div class="visually-hidden" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-status" role="status" tabindex="-1" hidden></div>
        <div><button type="submit" class="btn btn-navy">Send message</button></div>
      </form>
    </div>
    <aside class="contact-card">
      <h2>Contact information</h2>
      <ul>
        <li>${icons.phone}<div><strong>Phone</strong><a href="tel:${site.phoneHref}">${esc(site.phone)}</a></div></li>
        <li>${icons.mail}<div><strong>Email</strong><a href="mailto:${site.email}">${esc(site.email)}</a></div></li>
        <li>${icons.pin}<div><strong>Registered office</strong>${site.registeredOffice.lines.map(esc).join('<br>')}<br><a href="${site.registeredOffice.maps}" target="_blank" rel="noopener">Open in Google Maps</a></div></li>
        <li>${icons.pin}<div><strong>Office</strong>${site.office.lines.map(esc).join('<br>')}<br><a href="${site.office.maps}" target="_blank" rel="noopener">Open in Google Maps</a></div></li>
        ${site.facebook ? `<li>${icons.facebook}<div><strong>Facebook</strong><a href="${esc(site.facebook)}" rel="noopener">Follow NBEA</a></div></li>` : ''}
      </ul>
    </aside>
  </div>
</section>`,
};
