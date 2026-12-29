# Yathvik Place, Moodbidri — project notes

Everything known about the business, brand, domain and hosting, in one place.
The site built from it is described under "Current state".

## The business

**Yathvik Place** has four parts under one roof:

1. **Yashodhe**, a pure veg restaurant ("Authentic Indian & International
   Flavours", "By Yathvik Place"). It was listed as "multi-cuisine" until
   15 Oct 2026; the official accounts say pure veg, so the site now does too.
2. Modern stay rooms (the accounts call them "Premium Stays")
3. **AURAM Fine Dine.** Until 21 Nov 2026 the site called this "the bar"
   (the accounts said "Lounge & Bar"). On 21 Nov 2026 the owner asked for every
   mention of "Bar" on the site to become "Fine Dine", and for a page for
   AURAM Fine Dine (`/auram/`). The word "bar" must not come back on any page.
4. Function / banquet hall

Tagline on the Facebook page: "Stay. Dine. Celebrate."

Room types (from the owner's Drive folder, now named "YATHVIK ROOM PHOTOS",
yathvikplacemarketing@gmail.com, folder 164gS9YtJLd-T8jlgGqJSzqfvekKf9KE4; one
subfolder per type): **Suite Room, Executive Room, Deluxe King Bed, Deluxe Three
Bed** (24 Oct 2026), and **Executive Premium, Super Deluxe** (added 9–15 Nov
2026: phone photos, WhatsApp JPEGs and iPhone HEICs). Six of each new type were
picked and are on the site since 21 Nov 2026; the originals are in that folder.

**Provided 5 Nov 2026, and the only source for these facts:** the owner's rate
card image and four Word documents (Privacy Policy, Terms & Conditions,
Cancellation & Refund Policy, Child Policy with washroom and room amenities).
They are in `policies.js`, built to `/rate-card/`, `/privacy-policy/`,
`/terms-and-conditions/`, `/cancellation-refund-policy/` and `/child-policy/`,
and linked from the last row of the footer. The rate card's six room names
(Executive, Deluxe, Suite, Executive Premium, Super Deluxe, Deluxe Triple) do
not match the four photo folders above one to one, so the room photo cards show
no prices. The Privacy Policy document left its Effective Date blank, so the
page shows none.

**Special date rates** (29 Dec 2026, rate sheet via Roshan): 4–12 Jan,
20–25 Jan, 10–15 Feb and 16 Feb – 2 Mar 2027, GST extra; `SPECIAL` in
`policies.js`. Suite is 10,000 and Super Deluxe 8,000 + GST (Roshan's corrections; the sheet said
8,499 and 7,400). Regular rates apply on all other dates. Assumed, not stated: the year
2027. Not stated: whether breakfast is included on those dates.

**21 Nov 2026 update list from the owner** (via Roshan): two new room
categories, an AURAM Fine Dine page, Yashodhe and AURAM menus, new music for
the banquet hall, online room booking with a Book Now button, numbers per
business (below), Child Policy and Amenities as separate pages, amenities
highlighted and on the rate card, a 360° virtual tour page, and "Bar" replaced
by "Fine Dine" everywhere. All done on the site except what needs material not
yet received:

- **Menus** (Yashodhe and AURAM): `content.js` `menus` is empty, so `/menu/`
  is not built and no menu buttons show. Fill it from the owner's menu, word
  for word, and rebuild.
- **360° tour**: `/virtual-tour/` is built and its viewer tested, but no
  panoramas exist yet; until `content.js` `tour` has scenes it says the tour
  is coming and shows the room photos.
- **Online booking** is a request, not a confirmed reservation: `/book/` sends
  the guest's request to WhatsApp +91 90086 26663 (or by email); nothing is
  paid or stored online. **Not confirmed that 90086 26663 is on WhatsApp.**
- **Hall music**: changed from nadaswaram/thavil to a CC0 veena recording
  (Kiravani, L. Ramakrishnan). The owner did not name a track.

Not yet provided, and so must not be invented on any page: menu or dishes,
opening hours, number of rooms, room sizes, hall capacity, parking, photos of
the restaurant, AURAM or hall, AURAM's cuisine (pure veg or not), GST or
licence details.

## Contact

| | |
|---|---|
| Yathvik Place (main: rooms, hall, AURAM, booking) | +91 90086 26663 (`tel:+919008626663`) |
| Yashodhe (the restaurant) | +91 63646 26664 (`tel:+916364626664`) |

Which number belongs to which: the owner, 21 Nov 2026. Until then the
Yashodhe number was shown first everywhere.
| Email | info@yathvikplacemoodbidri.com (MX → Hostinger mail, checked 15 Oct 2026) |

Official accounts, sent by Dhananjay Sakshathh on 9 Oct 2026 and checked live
on 15 Oct 2026 (each bio links back to yathvikplacemoodbidri.com):

| Account | Link |
|---|---|
| Instagram, Yathvik Place | https://www.instagram.com/yathvikplace/ |
| Facebook page, Yathvik Place | https://www.facebook.com/profile.php?id=61595098535521 |
| Instagram, Yashodhe (the veg restaurant) | https://www.instagram.com/yashodhe_veg/ |

## Address and location

> Yathvik Place, Near Maruti Suzuki Showroom, Bantwala Road,
> Moodbidri - 574227

Structured form (for schema.org / Google Business Profile):

| Field | Value |
|---|---|
| Street | Near Maruti Suzuki Showroom, Bantwala Road |
| Town | Moodbidri |
| District | Dakshina Kannada |
| State | Karnataka |
| PIN | 574227 |
| Country | India |

- **Google Maps:** https://maps.app.goo.gl/iWJNBYz5UcRricFZ9
- **Coordinates:** 13.064638, 75.004501 — a dropped pin, not a named Maps
  listing. There is no Google Business Profile for it yet as far as this link
  shows.
- **Full link:** https://www.google.com/maps/place/13.064638,75.004501
- **Embeddable map (no API key):**
  `https://maps.google.com/maps?q=13.064638,75.004501&z=16&output=embed`

## Brand

### Logo

Source: `brand/logo-source.pdf` — Adobe Illustrator 26.2 export, 1080 × 1080 pt,
all lettering converted to outlines (no fonts embedded). Three pages:

| Page | Version |
|---|---|
| 1 | Black on white |
| 2 | Bronze on white (primary) |
| 3 | White on bronze |

The lockup is a mark — three pairs of arcs meeting over three pillars,
reading as a stylised **Y** and an archway — above **YATHVIK** in a classical
serif and **PLACE** in a wide-tracked geometric sans.

SVGs extracted from the PDF vectors (exact paths, not traced):

| File | Use |
|---|---|
| `brand/logo.svg` | Full lockup, bronze `#986633` — on white/light backgrounds |
| `brand/logo-white.svg` | Full lockup, white — on bronze or dark backgrounds |
| `brand/logo-current.svg` | Full lockup, `fill="currentColor"` — takes the CSS text colour |
| `brand/mark.svg` | Mark only, bronze — favicon, app icon, small spaces |

### Colour

The brand colour is defined in the PDF as CMYK, so print should use the CMYK
value and screens the hex.

| Role | Value |
|---|---|
| **Brand bronze — print** | **C 32 M 58 Y 90 K 18** |
| **Brand bronze — screen** | **`#986633`** (rgb 152 102 51) |
| Black version — print | C 70.7 M 66.4 Y 66 K 78.5 (rich black) |
| Black version — screen | `#1B1A17` approx. |
| Reverse | White `#FFFFFF` on bronze |

The screen hex was measured from the rendered logo (median of solid pixels);
it may differ from a designer's own RGB swatch by a shade. If the designer has
an official RGB/hex, it overrides this one.

### Suggested palette for screen

Built around the bronze. Contrast checked against WCAG 2.1 (AA needs 4.5:1 for
body text).

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `bronze` | `#986633` | Brand, buttons, links | 4.90 on white, 4.59 on cream — AA |
| `bronze-deep` | `#7A4F24` | Hover, small text in bronze | 6.62 on cream — AA |
| `bronze-light` | `#C99A66` | Accent on dark backgrounds | 7.41 on night — AA |
| `cream` | `#FBF7F1` | Page background | — |
| `sand` | `#F1E8DB` | Alternate section background | — |
| `ink` | `#2B2016` | Body text | 14.90 on cream |
| `muted` | `#6E6254` | Secondary text | 5.56 on cream — AA |
| `night` | `#16110C` | Dark sections / dark mode background | — |
| `ivory` | `#F3ECE2` | Text on dark | 15.99 on night |
| — | `#FFFFFF` on `#986633` | White text on bronze buttons | 4.90 — AA |

### Type (suggestion)

The logo's fonts are not named in the file (text is outlined). Close free
matches: **Cormorant Garamond** or **EB Garamond** for headings (like
"YATHVIK"), **Jost** or **Montserrat** with wide letter-spacing for labels
(like "PLACE"). To match exactly, ask the logo designer which typefaces they
used.

## Domain

| | |
|---|---|
| Domain | `yathvikplacemoodbidri.com` |
| Registrar | Hostinger |
| Registered | 23 Sep 2026 |
| Expires | 23 Sep 2027 — renew before then |
| Transfer lock | Registrar transfer blocked until 22 Nov 2026 (60-day new-domain lock) |
| Privacy protection | On |
| Nameservers | Hostinger (`horizon.dns-parking.com`, `orbit.dns-parking.com`) |

## DNS (managed at Hostinger)

| Name | Type | Value |
|---|---|---|
| `@` | A | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `www` | CNAME | `roshanvijay37.github.io.` |

These are GitHub Pages' published addresses. The original parking record
(`@` A `2.57.91.91`) was replaced.

## Hosting

- **Repo:** https://github.com/roshanvijay37/yathvikplacemoodbidri (public —
  GitHub Pages on a private repo needs a paid plan)
- **Pages source:** branch `main`, folder `/` — no build step; every push to
  `main` publishes
- **Custom domain:** set by the `CNAME` file in this repo; `.nojekyll` disables
  Jekyll processing
- **HTTPS:** on and enforced. Certificate covers the apex and `www`, issued
  23 Sep 2026, expires 22 Dec 2026 — GitHub renews it automatically. (It only
  issued after the custom domain was cleared and set again.) `http://`
  redirects to `https://`.

Because the repo is public, everything in it — this file included — is
publicly readable.

## Current state

**v1 website — built 23 Sep 2026.** A scroll-driven 3D site (Three.js r170, no
build step). Scrolling walks the camera through one continuous scene built
from the logo mark, from dawn to night:

| Chapter | Time of day | Scene |
|---|---|---|
| Arrival | Dawn | The mark as a 16 m bronze gateway; the camera passes through a gap between its pillars |
| 01 Restaurant | Midday | Tables under a bronze pergola, beside a colonnade of smaller marks |
| 02 Stay rooms | Dusk | A building whose windows light up one by one |
| 03 AURAM Fine Dine | Night | Counter, a lit display wall and pendant lamps under a canopy (no bottles since 21 Nov 2026) |
| 04 Hall | Event night | A rotunda of eight marks, a chandelier ring and rising lights |
| Visit | Night | Overhead view of the whole place; address, both numbers, directions, map |

- All copy uses only the facts above. Where details are missing the page says
  so and offers a call (e.g. "Call us to book a table or ask about the menu").
- Stay has real room photos (27 Oct 2026): one card per room type in
  `content.js` `rooms`, each opening a full-screen gallery. The other sections
  still have empty `images` lists; see `README.md` for how to add them.
- Checked in desktop Chrome at 390×844 (phone emulation) and 1440×900, with
  WebGL disabled (CSS fallback) and with reduced motion. **Not yet tested on a
  real phone** — performance on low-end Android handsets is unverified.
- Brand assets: `brand/`. Social preview: `images/og/og.jpg`.

### Realism upgrade (23 Sep 2026)

The scene was moved from a stylised look towards photoreal rendering: a
physically based sky with matching reflections per time of day, CC0 PBR
textures (Poly Haven marble, plaster, cherry wood), soft sun shadows, HDR glow
on lamps, film grain; a marble plaza with lawn and coconut palms around it;
chairs, turned lamps and stools, glazed windows with lit rooms. It is still a
3D render of an invented layout, not the real building — real photos or
footage remain the only way to show the actual place.

Checked in desktop Chrome (1440×900, Intel Iris Xe) and 390×844 phone
emulation: all effects hold full frame rate on that laptop once start-up has
settled. **Not yet tested on a real phone.**

### Scanned models (26 Sep 2026)

Desktop only: CC0 Poly Haven models (optimised to 1.3 MB total) replace the
procedural restaurant chairs (tufted leather dining chairs), tables (turned
dark wood), lamps (brass diya lanterns), bar stools and back-bar bottles, and
add terracotta and ceramic potted plants at the gateway, pergola corners,
building entrance, bar and hall. Loaded after the scene appears; if one fails,
its stand-in stays. Phones download none of them. Credits in `models/README.md`.

### Realism pass 2 (26 Sep 2026)

- **Building:** facade is a 35 cm slab with real window openings (reveals,
  recessed frames, stone sills), balconies with glass rails on upper floors,
  outdoor AC units, parapet, black water tanks on the roof, entrance canopy
  down-lights, and the brand lockup (from `brand/logo.svg`) in bronze on the
  roof line, glowing at night.
- **Sky:** drifting procedural clouds per time of day; low mist at dawn.
- **Marble:** faint reflections of the scene (desktop only, dropped first if
  frames are slow); tile-to-tile tone variation.
- **Wear:** rain streaks under sills and the parapet, rising damp on the
  facade base, patina on the bronze.
- Checked in headless desktop Chrome on this PC's Intel GPU, 1440×900 and
  412×741 phone emulation. Not yet tested on a real phone.

### Living scene (26 Sep 2026)

- Palms move in the wind; lamp, diya and brass-lamp flames flicker.
- A reflecting pool along the approach, with 14 floating clay diyas.
- Monsoon rain at dusk and at the bar, with wet, reflective marble (none under
  the bar canopy).
- Hall dressed for an event: marigold swags between the arches, strands from
  the chandelier ring, a stage with cream drapes, brass standing lamps.
- Desktop: ambient occlusion, light shafts through the gateway at dawn, depth
  of field.
- Tap points per chapter open a card with the call button; phones can look
  around by tilting.
- Skipped on purpose: people (no convincing CC0 scans), baked lighting (the
  scene is generated at load, so real-time ambient occlusion is used instead),
  KTX2 textures (the transcoder would outweigh the textures it compresses).
- Checked in headless Chrome on this PC's Intel GPU at 1440×900 and 390×844
  phone emulation (low tier), and with reduced motion; frame diffs confirm the
  wind and flicker move. **Tilt and all of this on a real phone are untested.**

### Realism pass 3 and sound (26 Sep 2026)

- **Desktop:** temporal anti-aliasing, contact-hardening shadows, grass
  blades near the camera. **Everywhere:** fuller palms (dead fronds,
  coconuts), a plantation treeline and hills on the horizon, a hand-carried
  camera feel.
- **Sound:** off by default; a speaker button in the header. Five loops cut
  from Wikimedia Commons recordings (dawn birds recorded at Sakleshpur;
  nadaswaram and thavil from a temple Deeparadhana), credited on
  `sounds/credits.html`, linked from the footer. Three are CC BY-SA, one CC
  BY — keep that page if the sounds stay. **Nobody has listened to the mix:**
  levels and seams were checked by measurement only.
- **Which version a visitor gets** now depends on the GPU the browser reports
  (see README "The 3D scene"). This laptop (Intel Iris Xe) gets the lighter
  version; `?debug&tier=high` shows the full one. Measured here in a real
  Chrome window, not on a phone.
- Checked: both versions at 1440x900 and 390x844, reduced motion, 360 px
  header, sound switching and mix per chapter, no console errors.
  **Not checked:** any real phone, Safari/iOS (sound, tilt), a machine with a
  dedicated GPU.

### Premium pass (27 Sep 2026)

Opening mark-draw reveal; eye adaptation; light beams in the hall and bar;
dust; birds at dawn and dusk; fireflies at night; rain puddles; lens flare at
dawn (the sky's sun was moved into frame for it, the light on the gateway was
not); pool refraction and caustics and a chair sheen (desktop).

- Checked in Chrome on this laptop at 1440x900 (both versions) and 390x844,
  with WebGL off (the reveal alone) and with reduced motion; no console
  errors. Exposure measured: into the bar it rises over ~4 s, back into
  daylight it settles in ~1.5 s.
- Performance: on this Iris Xe the lighter version now settles at 60 fps with
  glow **and sun shadows** off at 1440x900 (before this pass: glow only) — about
  2 ms more at dawn, right on the 60 fps line. Phones render far fewer
  pixels; **not measured on a real phone.**

### Showing the real place (waiting on Roshan)

The 3D scene is an invented layout built from the logo. The biggest step
towards realism is a capture of the actual property:

1. **Video walk-through for a 3D capture** — a slow, steady walk around the
   building and grounds on a phone, in soft daylight. Apps such as Polycam or
   Luma AI turn such video into a photoreal 3D capture ("Gaussian splat")
   that a web page can show. Not tried from here: the result and the steps
   need testing together.
2. **Photos of the real materials** (facade, floor, bar counter, hall
   ceiling) — to rebuild the textures so the scene wears the real finishes.
3. **Front, side and entrance photos** — to reshape the building to the real
   proportions.

### SEO (23 Sep 2026)

- All text, links and structured data are written into the HTML by
  `tools/build.mjs` from `content.js`, so crawlers and link previews that do not
  run JavaScript see the whole page. A GitHub Action fails if they drift.
- Title, description, canonical, Open Graph/Twitter cards, geo tags, and
  schema.org JSON-LD (`LocalBusiness` + `Hotel` + `Restaurant` + `BarOrPub` +
  `EventVenue` with address and coordinates, plus `WebSite`).
- `sitemap.xml`, `robots.txt`, branded `404.html`, 192 px icon.
- Fonts served from the site (no Google Fonts request).
- Lighthouse (mobile): Accessibility 100, Best Practices 100, SEO 100.
  Performance trace on a slow-4G / 4× CPU profile: LCP 1.0 s, CLS 0.
- Analytics: wired for Google Analytics 4 (visits + Call/Directions taps) but
  **off** — needs a measurement ID in `content.js`.

**Waiting on Roshan:**
1. ~~Google Search Console~~ — **done 26 Sep 2026**, see below.
2. **Google Business Profile** — the largest single factor for local ranking.
3. **GA4 measurement ID**, if analytics is wanted.

**Google Search Console** (done 26 Sep 2026): domain property
`sc-domain:yathvikplacemoodbidri.com`, verified by the DNS TXT record
`google-site-verification=…` at Hostinger (**do not delete it** — removing it
un-verifies the domain). Verified through the Site Verification API by the Play
service account (`play-publisher@ezy-photo-uploader…`); owners are that account,
`roshanshetty010100@gmail.com` and `vijayroshan63@gmail.com`. `sitemap.xml`
submitted. Google usually takes a few days to show data.

**Bing and other IndexNow engines** (26 Sep 2026): no account needed. The
key file `c8ab7610d256c37bf0b4f7c2c3b659da.txt` is at the site root (public by design; do not delete it).
After a change, tell them with:

```bash
curl -H 'Content-Type: application/json' https://api.indexnow.org/indexnow   -d '{"host":"yathvikplacemoodbidri.com","key":"c8ab7610d256c37bf0b4f7c2c3b659da","urlList":["https://yathvikplacemoodbidri.com/"]}'
```

First ping accepted (HTTP 202). Bing Webmaster Tools can still be added later
for reports, by importing the Google property.

## Editing the site

See `README.md`. In short: text and photos are in `content.js`; push to
`main` and the live site updates within a minute or two.
