// The separate pages linked from the very bottom of the site: the rate card and
// the owner's four policy documents. tools/build.mjs turns each entry into
// <slug>/index.html, so edit the wording here and run the build. The list of
// footer links is `legal` in content.js; every slug here must be linked there.
//
// Wording comes from the owner's Word documents and rate card image (5 Nov 2026).
// Do not reword a policy: only the owner can change what it says.
// 21 Nov 2026: the owner asked for Child Policy and Amenities as separate
// pages, and for the amenities on the rate card too.

const EMAIL = '<a href="mailto:info@yathvikplacemoodbidri.com">info@yathvikplacemoodbidri.com</a>';
const PHONE_A = '<a href="tel:+919008626663">9008626663</a>';
const PHONE_B = '<a href="tel:+916364626664">6364626664</a>';

const table = (caption, head, rows) => `<table>
  <caption>${caption}</caption>
  <thead><tr>${head.map((h, i) => `<th scope="col"${i ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead>
  <tbody>
${rows.map(([first, ...rest]) => `    <tr><th scope="row">${first}</th>${rest.map((v) => `<td class="num">${v}</td>`).join('')}</tr>`).join('\n')}
  </tbody>
</table>`;

// From the owner's Child Policy document (5 Nov 2026), unchanged.
const WASHROOM = [
  ['Dental Kit', '1'],
  ['Shaving Kit', '1'],
  ['Shower Cap', '1'],
  ['Sanitary Bag', '1'],
  ['Comb', '1'],
  ['Shower Gel', '1'],
  ['Shampoo', '1'],
  ['Bath Soap', '1'],
  ['Bath Towel', '2'],
  ['Hand Towel', '2'],
  ['Bath Mat', '1'],
  ['Hair Dryer', '1'],
];
const ROOM = [
  ['Tea/Coffee Kettle', '1'],
  ['Coffee Mug', '2'],
  ['Tea Sachets – Green Tea, Black Tea &amp; Coffee', '1 Set'],
  ['Water Bottle – 500 ml', '2'],
  ['Hangers', '2'],
  ['Bathrobe', '1'],
  ['Room Slippers', '1 Pair'],
  ['Laundry Bag', '1'],
  ['Mini Refrigerator', '1'],
  ['Wardrobe', '1'],
];

// The highlight grid: every item from both lists, as short tiles.
const grid = (title, rows) => `<section class="amenity-block">
  <h2>${title}</h2>
  <ul class="amenity-grid">
${rows.map(([name, qty]) => `    <li><span class="amenity-name">${name}</span><span class="amenity-qty">${qty}</span></li>`).join('\n')}
  </ul>
</section>`;

const BOOK = '<p class="page-cta"><a class="btn" href="/book/">Book Now</a> <a class="btn btn-outline" href="tel:+919008626663">Call +91 90086 26663</a></p>';

// The owner's rate card (5 Nov 2026). Rates include GST & breakfast. Also
// used by the booking form (/book/).
export const RATES = [
  { room: 'Executive Room', rate: '₹4,200/-', guests: '2' },
  { room: 'Deluxe Room', rate: '₹5,775/-', guests: '2' },
  { room: 'Suite Room', rate: '₹7,770/-', guests: '2' },
  { room: 'Executive Premium', rate: '₹4,935/-', guests: '2' },
  { room: 'Super Deluxe', rate: '₹6,300/-', guests: '2' },
  { room: 'Deluxe Triple', rate: '₹6,825/-', guests: '3' },
];
// The owner's rates for set dates (29 Dec 2026), GST extra. Every date is a
// night of the stay, first and last included. The sheet gave no year (2027 is
// meant) and does not mention breakfast, so the site does not promise it here.
// Suite Room 10,000 and Super Deluxe 8,000 are corrections to the sheet (8,499 and 7,400).
// Outside these dates RATES applies. The booking form switches by itself.
export const SPECIAL = {
  dates: [
    { from: '2027-01-04', to: '2027-01-12', label: '4–12 January 2027' },
    { from: '2027-01-20', to: '2027-01-25', label: '20–25 January 2027' },
    { from: '2027-02-10', to: '2027-02-15', label: '10–15 February 2027' },
    { from: '2027-02-16', to: '2027-03-02', label: '16 February – 2 March 2027' },
  ],
  rates: {
    'Executive Room': '₹5,500 + GST',
    'Deluxe Room': '₹6,700 + GST',
    'Suite Room': '₹10,000 + GST',
    'Executive Premium': '₹6,100 + GST',
    'Super Deluxe': '₹8,000 + GST',
    'Deluxe Triple': '₹7,400 + GST',
  },
};
export const EXTRA = { child: '₹1,000/-', adult: '₹1,500/-' };

export const policies = [
  {
    slug: 'rate-card',
    title: 'Rate Card',
    description: 'Room rates at Yathvik Place, Moodbidri: Executive, Deluxe, Suite, Executive Premium, Super Deluxe and Deluxe Triple rooms.',
    body: `<p class="lead">Regular room rates include GST &amp; breakfast. On the special dates below, different rates apply and GST is extra.</p>
${table('Regular room rates', ['Room category', 'Discounted rate', 'Guests'], RATES.map((r) => [r.room, r.rate, r.guests]))}
${table('Special date rates', ['Room category', 'Discounted rate', 'Guests'], RATES.map((r) => [r.room, SPECIAL.rates[r.room], r.guests]))}
<p>These rates apply on:</p>
<ul>
${SPECIAL.dates.map((d) => `  <li>${d.label}</li>`).join('\n')}
</ul>
${table('Child and adult charges', ['Guest', 'Charge'], [
  ['Child (5–11 years)', '₹1,000/-'],
  ['Adult (12 years and above)', '₹1,500/-'],
])}
<p>Call <a href="tel:+919008626663">+91 90086 26663</a> to check availability, or book online.</p>
${BOOK}
<h2>Included in every room</h2>
<p>Every stay comes with these amenities. <a href="/amenities/">See the full list</a>.</p>
${grid('Room amenities', ROOM)}
${grid('Washroom amenities', WASHROOM)}`,
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'How Yathvik Place, Moodbidri collects, uses and safeguards your personal information.',
    body: `<p class="lead">At <strong>Yathvik Place</strong> we value your trust and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or make a reservation with us.</p>

<h2>1. Information We Collect</h2>
<p>When you interact with our website or services, we may collect:</p>
<ul>
  <li><strong>Personal Information:</strong> Name, email address, phone number, address, and payment details when you make a booking or inquiry.</li>
  <li><strong>Booking Information:</strong> Dates of stay, room preferences, and special requests.</li>
  <li><strong>Technical Information:</strong> IP address, browser type, device information, and website usage patterns (collected through cookies and analytics tools).</li>
</ul>

<h2>2. How We Use Your Information</h2>
<p>We use your information to:</p>
<ul>
  <li>Process reservations and payments.</li>
  <li>Communicate booking confirmations, offers, and important updates.</li>
  <li>Enhance your stay experience by personalizing services.</li>
  <li>Improve our website functionality and services through analytics.</li>
  <li>Comply with legal, regulatory, and security requirements.</li>
</ul>

<h2>3. Sharing of Information</h2>
<p>We do not sell or rent your personal data. Your information may be shared only:</p>
<ul>
  <li>With trusted third-party partners (e.g., payment gateways, booking platforms) strictly for processing reservations.</li>
  <li>With government or regulatory authorities, if required by law.</li>
</ul>

<h2>4. Data Security</h2>
<p>We implement reasonable technical and organizational measures to safeguard your personal information against unauthorized access, misuse, or loss. Payment transactions are encrypted and processed securely through verified gateways.</p>

<h2>5. Your Rights</h2>
<p>As a guest, you have the right to:</p>
<ul>
  <li>Access, correct, or update your personal data.</li>
  <li>Request deletion of your personal data (subject to legal obligations).</li>
  <li>Withdraw consent to receive promotional communications.</li>
</ul>
<p>For any requests, please contact us at ${EMAIL} or call (+91) ${PHONE_A}, ${PHONE_B}.</p>

<h2>6. Policy Updates</h2>
<p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Updates will be posted on this page with a revised effective date.</p>

<h2>7. Contact Us</h2>
<p>For any queries or concerns regarding this Privacy Policy, please reach us at:</p>
<address><strong>Yathvik Place Moodbidri.</strong><br>Mangalore, Karnataka.<br><a href="tel:+919008626663">+91 9008626663</a><br><a href="https://yathvikplacemoodbidri.com/">www.yathvikplacemoodbidri.com</a></address>`,
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms &amp; Conditions',
    description: 'The terms and conditions for using the Yathvik Place website and services.',
    updated: 'Last updated on 25-09-2026',
    body: `<p class="lead">These Terms and Conditions, along with privacy policy or other terms (“Terms”) constitute a binding agreement by and between <strong>Yathvik Place (Moodbidri)</strong> (“Website Owner” or “we” or “us” or “our”) and you (“you” or “your”) and relate to your use of our website, goods (as applicable) or services (as applicable) (collectively, “Services”).</p>
<p>By using our website and availing the Services, you agree that you have read and accepted these Terms (including the Privacy Policy). We reserve the right to modify these Terms at any time and without assigning any reason. It is your responsibility to periodically review these Terms to stay informed of updates.</p>

<h2>The use of this website or availing of our Services is subject to the following terms of use:</h2>
<ul>
  <li>To access and use the Services, you agree to provide true, accurate and complete information to us during and after registration, and you shall be responsible for all acts done through the use of your registered account.</li>
  <li>Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials offered on this website or through the Services, for any specific purpose.</li>
  <li>You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.</li>
  <li>Your use of our Services and the website is solely at your own risk and discretion. You are required to independently assess and ensure that the Services meet your requirements.</li>
  <li>The contents of the Website and the Services are proprietary to Us and you will not have any authority to claim any intellectual property rights, title, or interest in its contents.</li>
  <li>You acknowledge that unauthorized use of the Website or the Services may lead to action against you as per these Terms or applicable laws.</li>
  <li>You agree to pay us the charges associated with availing the Services.</li>
  <li>You agree not to use the website and/or Services for any purpose that is unlawful, illegal or forbidden by these Terms, or Indian or local laws that might apply to you.</li>
  <li>You agree and acknowledge that website and the Services may contain links to other third party websites.</li>
  <li>On accessing these links, you will be governed by the terms of use, privacy policy and such other policies of such third party websites.</li>
  <li>You understand that upon initiating a transaction for availing the Services you are entering into a legally binding and enforceable contract with us for the Services.</li>
  <li>You shall be entitled to claim a refund of the payment made by you in case we are not able to provide the Service.</li>
  <li>The timelines for such return and refund will be according to the specific Service you have availed or within the time period provided in our policies (as applicable).</li>
  <li>In case you do not raise a refund claim within the stipulated time, then this would make you ineligible for a refund.</li>
  <li>Notwithstanding anything contained in these Terms, the parties shall not be liable for any failure to perform an obligation under these Terms if performance is prevented or delayed by a force majeure event.</li>
  <li>These Terms and any dispute or claim relating to it, or its enforceability, shall be governed by and construed in accordance with the laws of India.</li>
  <li>All disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Mangalore Karnataka.</li>
  <li>All concerns or communications relating to these Terms must be communicated to us using the contact information provided on this website.</li>
</ul>`,
  },
  {
    slug: 'cancellation-refund-policy',
    title: 'Cancellation &amp; Refund Policy',
    description: 'Cancellation, refund and rescheduling terms for bookings at Yathvik Place, Moodbidri.',
    body: `<p class="lead">At <strong>Yathvik Place</strong> we value your trust and understand that plans may change. Below is our transparent cancellation and refund policy:</p>

<h2>General Policy</h2>
<ul>
  <li>All cancellation requests must be made in writing via email or through the official booking platform.</li>
  <li>Refunds, where applicable, will be processed to the original source of payment within 7–14 working days.</li>
  <li>Guests opting for rescheduling must confirm new dates within the timeline mentioned below. Rescheduling is subject to availability.</li>
</ul>

<h2>Cancellation &amp; Refund Terms</h2>
<ul>
  <li><strong>15 Days or More Before Check-In:</strong> 100% refund OR reschedule within 2 months.</li>
  <li><strong>7 to 14 Days Before Check-In:</strong> 50% refund OR reschedule within 1 month.</li>
  <li><strong>0 to 6 Days Before Check-In / No Show:</strong> No refund and no rescheduling.</li>
</ul>

<h2>Important Notes</h2>
<ul>
  <li>Refunds/rescheduling apply only to bookings made directly with <strong>Yathvik Place</strong> official channels.</li>
  <li>Bookings made through OTAs (MakeMyTrip, Goibibo, Booking.com, etc.) follow their respective policies.</li>
  <li>Force Majeure cases (natural calamities, strikes, lockdowns, or government restrictions) will be reviewed at the management’s discretion.</li>
</ul>`,
  },
  {
    slug: 'child-policy',
    title: 'Child Policy',
    description: 'The child policy at Yathvik Place, Moodbidri: complimentary stay for young children, child and adult charges.',
    body: `<ul>
  <li>Children aged 0–4 years: Complimentary stay, subject to the hotel’s applicable terms and conditions.</li>
  <li>Children aged 5 years and above: Child charges will be applicable.</li>
  <li>Guests aged 12 years and above: Will be considered Adults and charged at the applicable adult rate.</li>
  <li>Child charges and extra-bed/meal charges, if applicable, will be communicated at the time of booking.</li>
</ul>
<p>Child and adult charges are on the <a href="/rate-card/">rate card</a>. The amenities in every room are on their <a href="/amenities/">own page</a>.</p>`,
  },
  {
    slug: 'amenities',
    title: 'Amenities',
    description: 'Room and washroom amenities in every room at Yathvik Place, Moodbidri: hair dryer, tea and coffee kettle, mini refrigerator, bathrobe, slippers, toiletries and more.',
    body: `<p class="lead">Every room at Yathvik Place comes with these, for every stay.</p>
${grid('Room amenities', ROOM)}
${grid('Washroom amenities', WASHROOM)}
${BOOK}`,
  },
];
