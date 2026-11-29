import { esc, icons, pageHero, docList, documents } from '../layout.mjs';

const copyBtn = (v) => `<span class="copy-cell"><button type="button" class="copy-btn" data-copy="${esc(v)}" aria-label="Copy ${esc(v)}">${icons.copy}<span>Copy</span></button></span>`;

export default {
  path: '/donate/',
  title: 'Donate',
  description: 'Support the North Bangalore Ex-Servicemen Association by bank transfer, UPI, cheque or cash. Donations are eligible for tax exemption under Section 80G.',
  render: ({ site }) => {
    const b = site.bank;
    const rows = [['Account name', b.accountName], ['Account number', b.accountNumber], ['IFSC', b.ifsc], ['Bank', `${b.bank}, ${b.branch} branch`]];
    return `
${pageHero({ eyebrow: 'Support our work', title: 'Donate', lead: 'Extend a helping hand and give hope to veterans and their families in need.' })}

<section class="section">
  <div class="wrap split">
    <div>
      <h2>Where your money goes</h2>
      <div class="grid" style="gap:1rem">
        <div class="card"><span class="card-icon">${icons.shield}</span><h3>A home for NBEA</h3><p>We are raising funds to buy land and build the association's own office, from which to run our social and charitable work.</p></div>
        <div class="card"><span class="card-icon">${icons.heart}</span><h3>A specific cause</h3><p>Support a cause of your choice, such as help for families in hardship, medical support for the widows of ex-servicemen, or education for children who need it.</p></div>
        <div class="card"><span class="card-icon">${icons.hands}</span><h3>General donation</h3><p>Used wherever the need is greatest, across all the causes NBEA supports.</p></div>
      </div>
      <div class="callout" style="margin-top:1.5rem"><p><strong>Tax benefit:</strong> donations to NBEA are eligible for exemption under Section 80G of the Income Tax Act. Please share your name, address and PAN so that we can issue a receipt.</p></div>
    </div>

    <div id="bank">
      <h2>How to give</h2>
      <div class="bank">
        <div class="bank-head"><h3>Bank transfer (NEFT / IMPS / RTGS)</h3></div>
        <dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>${k === 'Bank' ? '<span class="copy-cell"></span>' : copyBtn(v)}`).join('')}</dl>
      </div>

      ${site.upiId || site.upiQr ? `
      <div class="card" style="margin-top:1rem;text-align:center">
        <h3>UPI</h3>
        ${site.upiQr ? `<img src="${esc(site.upiQr)}" alt="UPI QR code for NBEA" width="220" height="220" style="margin:1rem auto">` : ''}
        ${site.upiId ? `<p><strong>${esc(site.upiId)}</strong></p>` : ''}
      </div>` : `
      <div class="card" style="margin-top:1rem"><h3>UPI</h3><p>Call <a href="tel:${site.phoneHref}">${esc(site.phone)}</a> for the association's UPI ID or QR code.</p></div>`}

      <div class="card" style="margin-top:1rem">
        <h3>Cheque or cash</h3>
        <p>Make cheques payable to <strong>North Bangalore Ex-Servicemen Association</strong>. Cheques and cash can be handed to the Treasurer at our office:</p>
        <p>${site.office.lines.map(esc).join('<br>')}</p>
      </div>
      <p class="muted small" style="margin-top:1rem">After donating, please email <a href="mailto:${site.email}">${esc(site.email)}</a> with the amount, date and transaction reference so that we can thank you and send a receipt.</p>
    </div>
  </div>
</section>

<section class="section section-cream">
  <div class="wrap split">
    <div>
      <p class="eyebrow">NBEA Souvenir</p>
      <h2>Advertise in our souvenir</h2>
      <p>Businesses and well-wishers can support NBEA by placing an advertisement in the association's souvenir. All pages are printed in colour.</p>
      <table class="tariff">
        <thead><tr><th scope="col">Size</th><th scope="col">Contribution</th></tr></thead>
        <tbody><tr><td>Full page</td><td>₹10,000</td></tr><tr><td>Half page</td><td>₹5,000</td></tr><tr><td>Quarter page</td><td>₹3,000</td></tr></tbody>
      </table>
      <p class="small muted" style="margin-top:1rem">Send advertisement material, preferably as a soft copy, to <a href="mailto:${site.email}">${esc(site.email)}</a> with the requisition form.</p>
    </div>
    <div>
      <h2>Appeal documents</h2>
      ${docList(documents.slice(2))}
    </div>
  </div>
</section>`;
  },
};
