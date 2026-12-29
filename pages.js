// Pages of their own that are not policies: room booking, AURAM Fine Dine,
// the 360° virtual tour and the menus. tools/build.mjs turns each entry into
// <slug>/index.html with the same frame as the policy pages. Their facts come
// from content.js and policies.js; nothing here may add new ones.

import { content as c } from './content.js';
import { RATES, EXTRA, SPECIAL } from './policies.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const main = c.phones[0];
// cls 'inline' is a plain number inside a sentence; the others are buttons.
const call = (p = main, cls = 'btn btn-outline') => (cls === 'inline'
  ? `<a href="tel:${esc(p.tel)}" data-track="call">${esc(p.display)}</a>`
  : `<a class="${cls}" href="tel:${esc(p.tel)}" data-track="call">Call ${esc(p.display)}</a>`);
const book = `<a class="btn" href="/${esc(c.booking.href)}" data-track="book">${esc(c.booking.label)}</a>`;

export const hasMenu = (list) => list.some((s) => s.items && s.items.length);
const anyMenu = hasMenu(c.menus.yashodhe) || hasMenu(c.menus.auram);

function menuHTML(list) {
  return list.filter((s) => s.items && s.items.length).map((s) => `<section class="menu-section">
  <h3>${esc(s.title)}</h3>
  <ul class="menu-items">
${s.items.map((it) => `    <li><span class="menu-name">${esc(it.name)}</span>${it.price ? `<span class="menu-price">${esc(it.price)}</span>` : ''}${it.note ? `<span class="menu-note">${esc(it.note)}</span>` : ''}</li>`).join('\n')}
  </ul>
</section>`).join('\n');
}

// ---- /book/ ---------------------------------------------------------------

const today = 'data-min-today'; // the script sets min dates in the visitor's own time zone

const bookPage = {
  slug: 'book',
  title: 'Book a Room',
  description: `Book a room at ${c.name}, Moodbidri: choose your room and dates and send the request on WhatsApp or by email.`,
  wide: true,
  scripts: ['/js/book.js'],
  body: `<p class="lead">Choose your room and dates, and send us the request. We will confirm availability and your booking by phone or WhatsApp. Nothing is paid online.</p>

<form class="book-form" id="book-form" novalidate data-whatsapp="${esc(c.booking.whatsapp)}" data-email="${esc(c.email)}" data-special-dates="${esc(JSON.stringify(SPECIAL.dates))}">
  <fieldset>
    <legend>Your stay</legend>
    <div class="field field--wide">
      <label for="bk-room">Room</label>
      <select id="bk-room" name="room" required>
${RATES.map((r) => `        <option value="${esc(r.room)}" data-rate="${esc(r.rate)}" data-special="${esc(SPECIAL.rates[r.room])}" data-guests="${esc(r.guests)}">${esc(r.room)} · ${esc(r.rate)} · ${esc(r.guests)} guests</option>`).join('\n')}
      </select>
      <p class="hint"><span id="bk-rate-hint" aria-live="polite">Regular rates include GST &amp; breakfast. Special rates apply on some dates.</span> <a href="/rate-card/">See the rate card</a>.</p>
    </div>
    <div class="field">
      <label for="bk-in">Check-in</label>
      <input id="bk-in" name="checkin" type="date" required ${today}>
    </div>
    <div class="field">
      <label for="bk-out">Check-out</label>
      <input id="bk-out" name="checkout" type="date" required ${today}>
    </div>
    <div class="field">
      <label for="bk-rooms">Rooms</label>
      <input id="bk-rooms" name="rooms" type="number" inputmode="numeric" min="1" max="20" value="1" required>
    </div>
    <div class="field">
      <label for="bk-adults">Adults (12+)</label>
      <input id="bk-adults" name="adults" type="number" inputmode="numeric" min="1" max="40" value="2" required>
    </div>
    <div class="field">
      <label for="bk-kids">Children 5–11</label>
      <input id="bk-kids" name="children" type="number" inputmode="numeric" min="0" max="20" value="0">
    </div>
    <div class="field">
      <label for="bk-infants">Children 0–4</label>
      <input id="bk-infants" name="infants" type="number" inputmode="numeric" min="0" max="20" value="0">
    </div>
    <p class="hint field--wide">Children 0–4 stay free. Extra guests: child (5–11) ${esc(EXTRA.child)}, adult (12+) ${esc(EXTRA.adult)}. See the <a href="/child-policy/">child policy</a>.</p>
  </fieldset>

  <fieldset>
    <legend>Your details</legend>
    <div class="field field--wide">
      <label for="bk-name">Name</label>
      <input id="bk-name" name="name" type="text" autocomplete="name" required>
    </div>
    <div class="field">
      <label for="bk-phone">Mobile number</label>
      <input id="bk-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required pattern="[+0-9 ()-]{10,16}">
    </div>
    <div class="field">
      <label for="bk-email">Email <span class="opt">(optional)</span></label>
      <input id="bk-email" name="email" type="email" autocomplete="email">
    </div>
    <div class="field field--wide">
      <label for="bk-notes">Requests <span class="opt">(optional)</span></label>
      <textarea id="bk-notes" name="notes" rows="3" placeholder="Arrival time, extra bed, occasion…"></textarea>
    </div>
  </fieldset>

  <p class="book-error" id="book-error" role="alert" hidden></p>
  <div class="book-actions">
    <button class="btn" type="submit" value="whatsapp">Send booking request on WhatsApp</button>
    <button class="btn btn-outline" type="submit" value="email">Send by email instead</button>
  </div>
  <p class="hint">Your request opens in WhatsApp or your email app, ready to send to ${esc(c.name)}. By sending it you agree to our <a href="/terms-and-conditions/">terms</a>, <a href="/cancellation-refund-policy/">cancellation policy</a> and <a href="/privacy-policy/">privacy policy</a>.</p>
</form>

<div class="book-done" id="book-done" hidden tabindex="-1">
  <h2>Almost done</h2>
  <p>Your request has opened in another window. Press <strong>Send</strong> there, and we will get back to you to confirm.</p>
  <p>If nothing opened, call us instead.</p>
  <p class="page-cta">${call(main, 'btn')} <button class="btn btn-outline" type="button" id="book-again">Change the request</button></p>
</div>

<h2>Prefer to talk?</h2>
<p>Call ${call(main, 'inline')} for rooms and the hall, or ${call(c.phones[1], 'inline')} for Yashodhe.</p>`,
};

// ---- /auram/ --------------------------------------------------------------

const auramPage = {
  slug: 'auram',
  title: 'AURAM Fine Dine',
  description: `AURAM Fine Dine at ${c.name}, Bantwala Road, Moodbidri. Call ${main.display} to reserve a table.`,
  body: `<p class="lead">AURAM is the fine dine at ${esc(c.name)}: an evening table to linger over, under the same roof as Yashodhe, the rooms and the function hall.</p>
<p class="page-cta">${call(main, 'btn')} <a class="btn btn-outline" href="${esc(c.maps.link)}" target="_blank" rel="noopener">Get directions</a></p>

<h2>The AURAM menu</h2>
${hasMenu(c.menus.auram) ? menuHTML(c.menus.auram) : `<p>The AURAM menu is coming to this page. Until then, call ${call(main, 'inline')} to ask about it or to reserve a table.</p>`}

<h2>Also at ${esc(c.name)}</h2>
<ul>
  <li><a href="/#restaurant">Yashodhe</a>, our pure veg restaurant: ${call(c.phones[1], 'inline')}</li>
  <li><a href="/#stay">Stay rooms</a>: <a href="/${esc(c.booking.href)}">book a room</a></li>
  <li><a href="/#hall">Function &amp; banquet hall</a></li>
</ul>
<p class="address">${esc(c.name)}, ${esc(c.address.oneLine)}</p>`,
};

// ---- /virtual-tour/ ---------------------------------------------------------

const PANNELLUM = 'https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6';
const tourReady = c.tour.length > 0;
const roomCards = c.chapters.flatMap((ch) => ch.rooms || []);

const tourPage = {
  slug: 'virtual-tour',
  title: '360° Virtual Tour',
  description: `Look around ${c.name}, Moodbidri in 360°: rooms, Yashodhe, AURAM Fine Dine and the function hall.`,
  wide: true,
  head: tourReady ? `<link rel="stylesheet" href="${PANNELLUM}/pannellum.css">` : '',
  scripts: tourReady ? [`${PANNELLUM}/pannellum.js`, '/js/tour.js'] : [],
  body: tourReady
    ? `<p class="lead">Drag, swipe or tilt your phone to look around. Pick a place below to move to it.</p>
<div class="tour" id="tour" data-scenes="${esc(JSON.stringify(c.tour.map((s) => ({ id: s.id, title: s.title, image: `/${s.image}` }))))}">
  <noscript><p>The 360° tour needs JavaScript.</p></noscript>
</div>
<div class="tour-scenes" id="tour-scenes" role="group" aria-label="Places in the tour">
${c.tour.map((s, i) => `  <button type="button" class="btn btn-outline" data-scene="${esc(s.id)}"${i ? '' : ' aria-pressed="true"'}>${esc(s.title)}</button>`).join('\n')}
</div>
<p class="page-cta">${book} ${call()}</p>`
    : `<p class="lead">A 360° tour of the rooms, Yashodhe, AURAM Fine Dine and the hall is coming to this page.</p>
<p>Until then, here are the rooms as they are today. Each opens on the home page with all its photos.</p>
<ul class="tour-rooms">
${roomCards.map((r) => `  <li><a href="/#stay"><img src="/${esc(r.card)}" alt="" width="720" height="480" loading="lazy" decoding="async"><span>${esc(r.name)}</span></a></li>`).join('\n')}
</ul>
<p class="page-cta">${book} ${call()}</p>`,
};

// ---- /menu/ (only once a menu has items) -------------------------------------

const menuPage = {
  slug: 'menu',
  title: 'Menu',
  description: `The menus at ${c.name}, Moodbidri: Yashodhe pure veg restaurant and AURAM Fine Dine.`,
  body: `<p class="lead">Call Yashodhe on ${call(c.phones[1], 'inline')} or ${esc(c.name)} on ${call(main, 'inline')} to book a table.</p>
<h2 id="yashodhe">Yashodhe, pure veg</h2>
${hasMenu(c.menus.yashodhe) ? menuHTML(c.menus.yashodhe) : '<p>The Yashodhe menu is coming to this page.</p>'}
<h2 id="auram">AURAM Fine Dine</h2>
${hasMenu(c.menus.auram) ? menuHTML(c.menus.auram) : '<p>The AURAM menu is coming to this page.</p>'}`,
};

export const pages = [bookPage, auramPage, tourPage, ...(anyMenu ? [menuPage] : [])];
