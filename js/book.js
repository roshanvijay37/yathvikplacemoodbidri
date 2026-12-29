// The /book/ form: checks the request, then opens it in WhatsApp (or the
// visitor's email app) as a ready-to-send message to the hotel. Nothing is
// stored or sent by this site itself. Built by pages.js.

const form = document.getElementById('book-form');
const done = document.getElementById('book-done');
const error = document.getElementById('book-error');
const $ = (name) => form.elements[name];

// Dates in the visitor's own time zone, as yyyy-mm-dd.
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const nice = (s) => parse(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };

const today = iso(new Date());
$('checkin').min = today;
$('checkout').min = addDays(today, 1);

// A room chosen elsewhere (?room=Super%20Deluxe) is preselected.
const wanted = new URLSearchParams(location.search).get('room');
if (wanted && [...$('room').options].some((o) => o.value === wanted)) $('room').value = wanted;

// Check-out follows check-in: never before it, one night by default.
$('checkin').addEventListener('change', () => {
  if (!$('checkin').value) return;
  const next = addDays($('checkin').value, 1);
  $('checkout').min = next;
  if (!$('checkout').value || $('checkout').value < next) $('checkout').value = next;
});

const nights = () => Math.round((parse($('checkout').value) - parse($('checkin').value)) / 86400000);
const num = (name) => Math.max(0, parseInt($(name).value, 10) || 0);

// Some dates have their own rates (SPECIAL in policies.js). Each night of the
// stay is checked, so the last morning does not count.
const specialDates = JSON.parse(form.dataset.specialDates || '[]');
const isSpecial = (night) => specialDates.some((r) => night >= r.from && night <= r.to);
function specialNights() {
  if (!$('checkin').value) return 0;
  if (!$('checkout').value) return isSpecial($('checkin').value) ? 1 : 0;
  let n = 0;
  for (let d = $('checkin').value; d < $('checkout').value; d = addDays(d, 1)) if (isSpecial(d)) n += 1;
  return n;
}
function rateText(opt) {
  const special = specialNights();
  if (!special) return `${opt.dataset.rate} incl. GST & breakfast`;
  if (!$('checkout').value || special >= nights()) return `${opt.dataset.special}, special date rate`;
  return `${opt.dataset.special} for ${special} special date night${special === 1 ? '' : 's'}; ${opt.dataset.rate} incl. GST & breakfast for the other ${nights() - special}`;
}
const hint = document.getElementById('bk-rate-hint');
const regularHint = hint.textContent;
function showRates() {
  const special = specialNights();
  const all = special && (!$('checkout').value || special >= nights());
  for (const o of $('room').options) {
    const rate = !special ? o.dataset.rate : all ? o.dataset.special : `${o.dataset.rate} / ${o.dataset.special}`;
    o.textContent = `${o.value} · ${rate} · ${o.dataset.guests} guests`;
  }
  hint.textContent = !special ? regularHint
    : all ? 'Special date rates apply to your stay. GST is extra.'
      : `Your stay has ${special} night${special === 1 ? '' : 's'} at the special date rate (GST extra). The other nights are at the regular rate.`;
}
$('checkin').addEventListener('change', showRates);
$('checkout').addEventListener('change', showRates);
showRates();

function problem() {
  if (!$('checkin').value || !$('checkout').value) return ['checkin', 'Please choose your check-in and check-out dates.'];
  if ($('checkin').value < today) return ['checkin', 'Check-in cannot be in the past.'];
  if (nights() < 1) return ['checkout', 'Check-out must be after check-in.'];
  if (num('rooms') < 1) return ['rooms', 'Please book at least one room.'];
  if (num('adults') < 1) return ['adults', 'At least one adult (12 or older) must stay.'];
  if (!$('name').value.trim()) return ['name', 'Please give your name.'];
  if ($('phone').value.replace(/\D/g, '').length < 10) return ['phone', 'Please give a mobile number we can call back (10 digits).'];
  if ($('email').value && !$('email').checkValidity()) return ['email', 'That email address does not look right.'];
  return null;
}

function message() {
  const opt = $('room').selectedOptions[0];
  const n = nights();
  const lines = [
    'Room booking request – Yathvik Place',
    '',
    `Room: ${opt.value} (${rateText(opt)}; ${opt.dataset.guests} guests)`,
    `Rooms: ${num('rooms')}`,
    `Check-in: ${nice($('checkin').value)}`,
    `Check-out: ${nice($('checkout').value)} (${n} night${n === 1 ? '' : 's'})`,
    `Adults (12+): ${num('adults')}`,
    `Children 5–11: ${num('children')}`,
    `Children 0–4: ${num('infants')}`,
    '',
    `Name: ${$('name').value.trim()}`,
    `Mobile: ${$('phone').value.trim()}`,
  ];
  if ($('email').value.trim()) lines.push(`Email: ${$('email').value.trim()}`);
  if ($('notes').value.trim()) lines.push('', `Requests: ${$('notes').value.trim()}`);
  return lines.join('\n');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = problem();
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  if (bad) {
    error.textContent = bad[1];
    error.hidden = false;
    $(bad[0]).setAttribute('aria-invalid', 'true');
    $(bad[0]).focus();
    return;
  }
  error.hidden = true;
  const text = message();
  const via = (e.submitter && e.submitter.value) || 'whatsapp';
  const url = via === 'email'
    ? `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Room booking request: ${$('room').value}, ${nice($('checkin').value)}`)}&body=${encodeURIComponent(text)}`
    : `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
  if (window.gtag) window.gtag('event', 'booking_request', { method: via, room: $('room').value });
  if (via === 'email') location.href = url;
  else if (!window.open(url, '_blank', 'noopener')) location.href = url; // pop-up blocked: open it here
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

document.getElementById('book-again').addEventListener('click', () => {
  done.hidden = true;
  form.hidden = false;
  $('room').focus();
});
