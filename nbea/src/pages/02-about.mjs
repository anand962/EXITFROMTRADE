import { esc, icons, pageHero, docList, documents } from '../layout.mjs';

const objects = [
  'Promote oneness among all ex-service personnel living in and around North Bengaluru, and extend help and guidance to needy personnel and their families.',
  'Build an old age home for deserving members who need such care in later life.',
  'Build a community hall with a library and recreation facilities, including indoor games.',
  'Create awareness among the civilian public of the service rendered to the nation by ex-service personnel.',
  'Encourage young people to join the defence services.',
  'Inculcate patriotism among citizens through lectures and seminars.',
  'Provide medical and financial support to the widows of ex-servicemen.',
  'Support poor children with their education.',
  'Conduct blood donation and medical camps.',
];

const rules = [
  { q: 'Membership categories and fees', a: ['<strong>Patron Members:</strong> very senior officers of the defence or civil services, social workers or well-wishers nominated by the association. No fee.', '<strong>Founder Members:</strong> those who gave their time and resources to form the association. ₹500.', '<strong>Life Members:</strong> those who joined after the formation day. ₹500.', '<strong>Associate Members:</strong> family pensioners of deceased ex-servicemen or ex-servicewomen (₹500). The family pensioner of a deceased NBEA member becomes an Associate Member free of charge.'] },
  { q: 'How the association is run', a: ['An Executive Committee of 15 members, elected by the General Body, manages the association: President, Vice President, Secretary, Joint Secretary, Treasurer, Joint Treasurer and nine committee members.', 'The President and Vice President are elected directly by the General Body at the AGM.', 'The term of office is two years. Office bearers may not hold office for more than one consecutive term.', 'The Executive Committee meets every month. Two internal auditors inspect the books every six months.'] },
  { q: 'Meetings and elections', a: ['An Annual General Body Meeting is held within three months of the close of the financial year (1 April to 31 March), with 21 days\' notice.', 'Members of 12 consecutive months may contest elections; members of at least three months may vote.', 'Voting is by secret ballot or electronic voting machine. Canvassing is not allowed within 50 metres of the election venue.'] },
  { q: 'Funds and accounts', a: ['Funds come from membership fees, donations, grants and fundraising projects approved by the General Body.', 'All money received is deposited in the association\'s bank account by the next working day. The Treasurer may hold no more than ₹5,000 in cash.', 'The income of the association is used only for its objectives and is never distributed among members.', 'Accounts are audited every year by a qualified auditor appointed by the General Body.'] },
  { q: 'Raising Day', a: ['NBEA celebrates its Raising Day every year, preferably in July, as the association was formed on 10 July 2010. All members are invited to attend with their families.'] },
];

export default {
  path: '/about/',
  title: 'About NBEA',
  description: 'The story, objectives, vision, mission and rules of the North Bangalore Ex-Servicemen Association, founded on 10 July 2010.',
  render: ({ site }) => `
${pageHero({ eyebrow: 'About us', title: 'About NBEA', lead: 'A welfare association of Army, Navy and Air Force veterans in North Bengaluru, run by veterans, for veterans and their families.' })}

<section class="section">
  <div class="wrap values">
    <div class="card"><h3>Objective</h3><p>To promote oneness among all ex-servicemen living in and around North Bengaluru and extend help and guidance to needy personnel and their families, and to make the public aware of the service ex-servicemen rendered to the nation.</p></div>
    <div class="card"><h3>Vision</h3><p>To develop the association into a strong and vibrant welfare association that provides effective, timely relief to all its members and their families, and serves society at large.</p></div>
    <div class="card"><h3>Mission</h3><p>To network with all members and pool their resources for the common good, take up members' issues with the agencies concerned, and form local committees that give timely help and guidance.</p></div>
    <div class="card"><h3>Policy &amp; philosophy</h3><p>NBEA is apolitical, non-religious and free of regional, communal, caste or creed bias. It works alongside other Army, Navy and Air Force associations and holds itself to the highest standards of discipline.</p></div>
  </div>
</section>

<section class="section section-cream">
  <div class="wrap split">
    <div class="prose">
      <p class="eyebrow">Our story</p>
      <h2>How NBEA was formed</h2>
      <p>NBEA began as an initiative of a few members of ESMA, the Ex-Servicemen Association (Air Force). ESMA had been formed by Air Force veterans living around MS Palya to keep in touch with retired Air Force personnel and their families, and to support one another in times of need. It built a strong bond among its members, took up social and charitable work, and pressed for an ECHS polyclinic at Jalahalli for the ex-servicemen living in the area.</p>
      <p>Vet. P.G.K. Nair, an ESMA member with a mission to serve the ex-servicemen fraternity, saw the need for a larger association: one that brought together veterans of all three services and all ranks, with the strength to take up major issues such as a full-fledged ECHS polyclinic, property tax exemption and One Rank One Pension.</p>
      <p>And so the <strong>North Bangalore Ex-Servicemen Association</strong> was formed on 10 July 2010 at the Acharya Institute of Management and Science (AIMS), Peenya, Bengaluru.</p>
    </div>
    <div>
      <ol class="timeline" aria-label="Milestones">
        <li><strong>Before 2010</strong><p>ESMA, an Air Force veterans' group around MS Palya, takes up welfare work and an ECHS polyclinic at Jalahalli.</p></li>
        <li><strong>10 July 2010</strong><p>NBEA is inaugurated at AIMS, Peenya, under founder chairman Vet. P.G.K. Nair.</p></li>
        <li><strong>25 June 2012</strong><p>Registered as a society under the Karnataka Societies Registration Act, 1960 (Reg. No. ${esc(site.registration)}).</p></li>
        <li><strong>Today</strong><p>${esc(site.stats[0].value)} members and ${esc(site.stats[1].value)} events conducted, from blood donation camps to job fairs.</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="prose">
      <p class="eyebrow">Memorandum of Association</p>
      <h2>Objects of the association</h2>
      <ol>${objects.map((o) => `<li>${esc(o)}</li>`).join('')}</ol>
      <h3>Activities</h3>
      <ul>
        <li>Seminars, classes, tours and other learning to help members in retired life.</li>
        <li>Recreational, cultural, sports and games activities to keep members fit in body and mind.</li>
        <li>Individual and collective activities for national integration.</li>
        <li>Fostering good relationships among members and their families.</li>
        <li>Raising funds for welfare activities.</li>
      </ul>
    </div>
    <div>
      <p class="eyebrow">Rules &amp; by-laws</p>
      <h2>The by-laws at a glance</h2>
      <p class="muted">A plain-language summary. The registered by-laws are the authoritative text.</p>
      ${rules.map((r, i) => `<details class="acc"${i === 0 ? ' open' : ''}><summary>${esc(r.q)}</summary><div class="acc-body"><ul>${r.a.map((x) => `<li>${x}</li>`).join('')}</ul></div></details>`).join('')}
    </div>
  </div>
</section>

<section class="section section-cream" id="documents">
  <div class="narrow">
    <div class="section-head center">
      <p class="eyebrow">Downloads</p>
      <h2>Official documents</h2>
    </div>
    ${docList(documents.slice(0, 2))}
    <p class="center" style="text-align:center;margin-top:2rem"><a class="btn btn-outline" href="/office-bearers/">Meet our office bearers ${icons.arrow}</a></p>
  </div>
</section>`,
};
