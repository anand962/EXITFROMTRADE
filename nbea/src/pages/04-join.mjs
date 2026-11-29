import { esc, icons, pageHero } from '../layout.mjs';

const field = (label, name, { type = 'text', req = false, full = false, hint = '', ph = '', auto = '', attrs = '' } = {}) => {
  const id = 'f-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `<div class="field${full ? ' full' : ''}">
    <label for="${id}">${esc(label)}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</label>
    <input id="${id}" name="${esc(label)}" type="${type}"${req ? ' required' : ''}${ph ? ` placeholder="${esc(ph)}"` : ''}${auto ? ` autocomplete="${auto}"` : ''} ${attrs}>
  </div>`;
};
const select = (label, name, options, { req = false, full = false } = {}) => {
  const id = 'f-' + name;
  return `<div class="field${full ? ' full' : ''}">
    <label for="${id}">${esc(label)}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>
    <select id="${id}" name="${esc(label)}"${req ? ' required' : ''}><option value="">Select…</option>${options.map((o) => `<option>${esc(o)}</option>`).join('')}</select>
  </div>`;
};
const blood = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−', 'Not known'];
const depField = (label, key, type = 'text') =>
  `<div class="field"><label data-for="${key}">${label} <span class="req" aria-hidden="true">*</span></label><input data-name="${label}" data-key="${key}" type="${type}" required${type === 'number' ? ' min="0" max="120"' : ''}></div>`;

export default {
  path: '/join/',
  title: 'Join NBEA: Membership',
  description: 'Apply for membership of the North Bangalore Ex-Servicemen Association. Open to Army, Navy and Air Force veterans in North Bengaluru and the spouses of deceased ex-servicemen.',
  render: ({ site }) => `
${pageHero({ eyebrow: 'Membership', title: 'Join NBEA today', lead: 'Become part of a fraternity of more than 1,100 veterans and their families in North Bengaluru.' })}

<section class="section">
  <div class="wrap split">
    <div>
      <h2>Who can join</h2>
      <p>Membership is open to all ex-servicemen retired, discharged or released from the <strong>Army, Navy and Air Force</strong> who live in and around North Bengaluru, and to the <strong>spouses of deceased ex-service personnel</strong>, who agree to abide by the association's rules.</p>
      <table class="tariff" style="margin-top:1.5rem">
        <thead><tr><th scope="col">Category</th><th scope="col">Fee</th></tr></thead>
        <tbody>
          <tr><td>Life Member</td><td>₹500</td></tr>
          <tr><td>Associate Member (family pensioner of a deceased ex-serviceman)</td><td>₹500</td></tr>
          <tr><td>Family pensioner of a deceased NBEA member</td><td>Free</td></tr>
          <tr><td>Patron (by nomination)</td><td>Free</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <h2>How to apply</h2>
      <ol class="steps">
        <li><strong>Fill in the form below</strong>Your details, service details and dependents.</li>
        <li><strong>Pay the membership fee</strong>By bank transfer, cheque or cash at the office. <a href="/donate/#bank">See payment details</a>.</li>
        <li><strong>Send two passport-size photographs</strong>Email them to <a href="mailto:${site.email}">${esc(site.email)}</a> or hand them in at the office.</li>
        <li><strong>Approval</strong>The office bearers review your application and the Executive Committee approves it at its monthly meeting. You will hear from us within 30 days of the decision.</li>
      </ol>
    </div>
  </div>
</section>

<section class="section section-cream" id="form">
  <div class="narrow">
    <div class="section-head">
      <h2>Membership application</h2>
      <p>Fields marked <span class="req" style="color:var(--ember)">*</span> are required. You can also print the filled-in form and hand it in at the office.</p>
    </div>
    <p class="print-only"><strong>${esc(site.name)}: membership application</strong></p>
    <form class="form" data-nbea-form novalidate
      data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.email)}" data-phone="${esc(site.phone)}"
      data-subject="NBEA membership application"
      data-success="Thank you. Your application has been received. Please pay the fee and send two passport-size photographs to complete it."
      data-mailto-note="Your email app should now open with your application filled in. Please attach two passport-size photographs and press Send.">

      <fieldset>
        <legend>Personal details</legend>
        <div class="fields">
          ${field('Full name', 'name', { req: true, full: true, auto: 'name' })}
          ${field('Date of birth', 'dob', { type: 'date', req: true, auto: 'bday' })}
          ${select('Blood group', 'blood', blood, { req: true })}
          ${field('Educational qualification', 'qualification', { req: true })}
          ${field('Aadhaar number', 'aadhaar', { hint: 'Optional', attrs: 'inputmode="numeric" pattern="[0-9 ]{12,14}"' })}
        </div>
      </fieldset>

      <fieldset>
        <legend>Service details</legend>
        <div class="fields">
          ${select('Service', 'service', ['Army', 'Navy', 'Air Force'], { req: true })}
          ${field('Rank', 'rank', { req: true })}
          ${field('Service number', 'service-number', { req: true })}
          ${field('Date of release / retirement', 'release', { type: 'date', req: true })}
          ${select('Pension status', 'pension', ['Pensioner', 'Non-pensioner', 'Family pensioner'])}
          ${field('Sainik Board ID number', 'sainik', { hint: 'Optional' })}
          ${select('Membership category', 'category', ['Life Member', 'Associate Member (family pensioner)'], { req: true, full: true })}
        </div>
      </fieldset>

      <fieldset>
        <legend>Contact details</legend>
        <div class="fields">
          ${field('Mobile number', 'mobile', { type: 'tel', req: true, auto: 'tel', ph: '+91 98765 43210' })}
          ${field('Office / alternate number', 'office-phone', { type: 'tel' })}
          ${field('Email address', 'email', { type: 'email', req: true, auto: 'email', full: true })}
          ${field('Emergency contact (name and number)', 'emergency', { full: true })}
          ${field('Address line 1', 'address1', { req: true, full: true, auto: 'address-line1' })}
          ${field('Address line 2', 'address2', { full: true, auto: 'address-line2' })}
          ${field('City', 'city', { req: true, auto: 'address-level2', attrs: 'value="Bengaluru"' })}
          ${field('PIN code', 'pin', { req: true, auto: 'postal-code', attrs: 'inputmode="numeric" pattern="[0-9]{6}" maxlength="6"' })}
        </div>
      </fieldset>

      <fieldset>
        <legend>Present occupation</legend>
        <div class="fields">
          ${field('Present occupation and details', 'occupation', { full: true })}
          ${field('If self-employed, details', 'self-employed', { full: true })}
        </div>
      </fieldset>

      <fieldset>
        <legend>Dependents</legend>
        <p class="muted small" style="margin:0">Add up to four family members who depend on you.</p>
        <div id="dependents"></div>
        <button type="button" class="btn btn-outline btn-sm no-print" id="add-dependent" style="margin-top:1rem">+ Add a dependent</button>
        <template id="dependent-template">
          <div class="dependent">
            <div class="dependent-head"><h3>Dependent</h3><button type="button" class="link-btn remove-dependent no-print">Remove</button></div>
            <div class="fields">
              ${depField('Full name', 'name')}
              ${depField('Relationship', 'relationship')}
              ${depField('Age', 'age', 'number')}
              <div class="field"><label data-for="gender">Gender <span class="req" aria-hidden="true">*</span></label><select data-name="Gender" data-key="gender" required><option value="">Select…</option><option>Female</option><option>Male</option><option>Other</option></select></div>
              <div class="field"><label data-for="blood">Blood group <span class="req" aria-hidden="true">*</span></label><select data-name="Blood group" data-key="blood" required><option value="">Select…</option>${blood.map((b) => `<option>${b}</option>`).join('')}</select></div>
              ${depField('Qualification', 'qualification')}
              ${depField('Occupation', 'occupation')}
            </div>
          </div>
        </template>
      </fieldset>

      <fieldset>
        <legend>Declaration</legend>
        <label class="check"><input type="checkbox" name="Declaration" value="Agreed" required>
          <span>I declare that the information given is true, and I agree to abide by the rules and by-laws of the North Bangalore Ex-Servicemen Association as amended from time to time.</span></label>
      </fieldset>

      <div class="visually-hidden" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="form-status" role="status" tabindex="-1" hidden></div>
      <div class="btn-row no-print">
        <button type="submit" class="btn btn-navy">Submit application</button>
        <button type="button" class="btn btn-outline" data-print>Print form</button>
      </div>
    </form>
  </div>
</section>`,
};
