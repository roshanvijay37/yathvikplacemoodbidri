// All text, contact details and image paths for the site live in this file.
// The page is built from it — edit here, not in index.html.
//
// Facts must come from PROJECT.md. Do not add menu items, cuisines, prices,
// opening hours, room counts, hall capacity or anything else until it has
// been provided and recorded there. The word "bar" is not used anywhere on
// the site (owner's request, 21 Nov 2026): it is AURAM Fine Dine.
//
// To add photos to a chapter, put the files in images/<slot>/ and list them in
// that chapter's `images` array, e.g.
//   images: [{ src: 'images/restaurant/restaurant-01.jpg', alt: 'The dining room' }]
// A chapter with an empty `images` array simply shows no photo strip.

export const content = {
  name: 'Yathvik Place',

  // What search engines and link previews show. After editing anything in
  // this file, run `node tools/build.mjs` (see README.md).
  site: {
    url: 'https://yathvikplacemoodbidri.com/',
    title: 'Yathvik Place Moodbidri | Restaurant, Rooms, Fine Dine & Banquet Hall',
    description: 'Yathvik Place on Bantwala Road, Moodbidri: Yashodhe pure veg restaurant, AURAM Fine Dine, modern stay rooms and a function & banquet hall. Book a room online or call +91 90086 26663.',
    shareTitle: 'Yathvik Place, Moodbidri',
    shareDescription: 'Yashodhe pure veg restaurant, AURAM Fine Dine, modern stay rooms and function & banquet hall on Bantwala Road, Moodbidri.',
    shareImage: 'images/og/og.jpg',
    locale: 'en_IN',
    // schema.org types for Google's business listing data
    types: ['LocalBusiness', 'Hotel', 'Restaurant', 'EventVenue'],
    servesCuisine: ['Vegetarian', 'Indian', 'International'],
  },

  // Analytics is off until an ID is set. Paste a Google Analytics 4
  // measurement ID (looks like G-XXXXXXXXXX) to count visits and taps on the
  // Call and Directions buttons. It is public, not a secret.
  analytics: { ga4: '' },

  // The first number is the main one (header, call bar, rooms, hall).
  // A chapter can use another with `phone: <index>`. Owner, 21 Nov 2026.
  phones: [
    { label: 'Yathvik Place', display: '+91 90086 26663', tel: '+919008626663' },
    { label: 'Yashodhe', display: '+91 63646 26664', tel: '+916364626664' },
  ],

  // Room booking: the /book/ page sends a request to this WhatsApp number
  // (or by email); the hotel confirms it. No payment is taken online.
  booking: { href: 'book/', label: 'Book Now', whatsapp: '919008626663' },

  // The amenities highlighted on the Stay chapter and the rate card. The full
  // list is in policies.js (/amenities/), from the owner's document.
  amenities: ['Hair dryer', 'Tea & coffee kettle', 'Mini refrigerator', 'Bathrobe & slippers', 'Toiletries kit', 'Bottled water', 'Bath & hand towels', 'Wardrobe'],

  address: {
    lines: ['Near Maruti Suzuki Showroom', 'Bantwala Road, Moodbidri', 'Karnataka 574227'],
    oneLine: 'Near Maruti Suzuki Showroom, Bantwala Road, Moodbidri 574227',
    street: 'Near Maruti Suzuki Showroom, Bantwala Road',
    locality: 'Moodbidri',
    region: 'Karnataka',
    regionCode: 'IN-KA',
    postalCode: '574227',
    country: 'IN',
  },

  email: 'info@yathvikplacemoodbidri.com',

  // Official accounts. Yashodhe's own Instagram is linked from the restaurant
  // chapter; all three go in the visit section, the footer and sameAs.
  social: [
    { label: 'Instagram', handle: '@yathvikplace', href: 'https://www.instagram.com/yathvikplace/' },
    { label: 'Facebook', handle: 'Yathvik Place', href: 'https://www.facebook.com/profile.php?id=61595098535521' },
    { label: 'Yashodhe on Instagram', handle: '@yashodhe_veg', href: 'https://www.instagram.com/yashodhe_veg/' },
  ],

  geo: { lat: 13.064638, lng: 75.004501 },

  maps: {
    link: 'https://maps.app.goo.gl/iWJNBYz5UcRricFZ9',
    embed: 'https://maps.google.com/maps?q=13.064638,75.004501&z=16&output=embed',
  },

  hero: {
    kicker: 'Bantwala Road · Moodbidri',
    lede: 'A pure veg restaurant, a fine dine, modern stay rooms and a function hall, together at one address.',
    cue: 'Scroll to walk through',
  },

  // The order here is the order of the scroll chapters and of the camera
  // stops in js/chapters.js. `mood` sets the panel style: 'day' or 'night'.
  chapters: [
    {
      id: 'restaurant',
      slot: 'restaurant',
      nav: 'Dine',
      number: '01',
      kicker: 'By day',
      title: 'Yashodhe, pure veg restaurant',
      body: 'Yashodhe is our pure veg restaurant, with authentic Indian and international flavours. Sit down together with family, with friends, or on your own.',
      // Extra outline buttons under the call button.
      phone: 1, // Yashodhe's own number
      menu: 'yashodhe', // a menu button once content.menus.yashodhe has items
      links: [{ label: 'Yashodhe on Instagram', href: 'https://www.instagram.com/yashodhe_veg/' }],
      note: 'Our menu is coming to this page soon. Until then, call us to book a table or ask about the menu.',
      action: 'Call to book a table',
      mood: 'day',
      images: [],
    },
    {
      id: 'stay',
      slot: 'rooms',
      nav: 'Stay',
      number: '02',
      kicker: 'Into the evening',
      title: 'Modern stay rooms',
      body: 'Modern rooms to stay the night, whether you are travelling through Moodbidri, visiting family, or in town for a function.',
      note: 'Tap a room to see it. Book online, or call us for availability.',
      action: 'Call to check availability',
      book: true, // a Book Now button before the call button
      amenities: true, // the highlighted amenities under the room cards
      links: [{ label: 'See room rates', href: 'rate-card/' }, { label: '360° virtual tour', href: 'virtual-tour/' }],
      mood: 'day',
      images: [],
      // Room types, named as in the owner's photo folders (Drive "YATHVIK
      // ROOM PHOTOS": four on 24 Oct, Executive Premium and Super Deluxe added
      // 9-15 Nov 2026). The first photo is the card; `card` is its small copy.
      // Prices live on the rate card (policies.js), whose room names do not all
      // match these, so none are shown on the cards.
      rooms: [
        {
          name: 'Suite Room',
          rate: 'Suite Room', // the same name on the rate card: "Book this room" preselects it
          card: 'images/rooms/suite-01-card.webp',
          images: [
            { src: 'images/rooms/suite-01.webp', alt: 'Suite Room: king bed with towel swans under a panelled headboard wall', width: 1600, height: 1067 },
            { src: 'images/rooms/suite-02.webp', alt: 'Suite Room: view from the entrance past the wardrobe to the bed and the windows', width: 1600, height: 1067 },
            { src: 'images/rooms/suite-03.webp', alt: 'Suite Room: sitting area with a curved green sofa, an armchair and a chandelier', width: 1600, height: 1067 },
            { src: 'images/rooms/suite-04.webp', alt: 'Suite Room: the bedroom seen through a sliding glass door', width: 1600, height: 1067 },
            { src: 'images/rooms/suite-05.webp', alt: 'Suite Room: bathroom with a bathtub behind a glass partition', width: 1600, height: 1067 },
          ],
        },
        {
          name: 'Super Deluxe',
          rate: 'Super Deluxe', // the same name on the rate card: "Book this room" preselects it
          card: 'images/rooms/super-deluxe-01-card.webp',
          images: [
            { src: 'images/rooms/super-deluxe-01.webp', alt: 'Super Deluxe room: king bed with a grey upholstered headboard, TV wall and herringbone wood floor', width: 1600, height: 1200 },
            { src: 'images/rooms/super-deluxe-02.webp', alt: 'Super Deluxe room: the bed, a sofa and tall curtained windows', width: 1600, height: 1200 },
            { src: 'images/rooms/super-deluxe-03.webp', alt: 'Super Deluxe room: TV unit, desk and a glass door out to the balcony', width: 1600, height: 1200 },
            { src: 'images/rooms/super-deluxe-04.webp', alt: 'Super Deluxe room: balcony with a glass rail, looking out over the trees', width: 1600, height: 1200 },
            { src: 'images/rooms/super-deluxe-05.webp', alt: 'Super Deluxe room: bathroom with a rain shower panel, marble walls and an oval mirror', width: 1600, height: 1200 },
            { src: 'images/rooms/super-deluxe-06.webp', alt: 'Super Deluxe room: washbasin on a marble counter with Yathvik Place towels', width: 1600, height: 1200 },
          ],
        },
        {
          name: 'Executive Premium',
          rate: 'Executive Premium', // the same name on the rate card: "Book this room" preselects it
          card: 'images/rooms/executive-premium-01-card.webp',
          images: [
            { src: 'images/rooms/executive-premium-01.webp', alt: 'Executive Premium room: double bed with a red headboard, a desk and a curtained window', width: 1280, height: 960 },
            { src: 'images/rooms/executive-premium-02.webp', alt: 'Executive Premium room: the bed with a towel swan, a framed TV and a window into the bathroom', width: 1280, height: 960 },
            { src: 'images/rooms/executive-premium-03.webp', alt: 'Executive Premium room: view from the door past the wardrobe to the bed', width: 1280, height: 960 },
            { src: 'images/rooms/executive-premium-04.webp', alt: 'Executive Premium room: balcony with a wooden floor and a glass rail', width: 1280, height: 960 },
            { src: 'images/rooms/executive-premium-05.webp', alt: 'Executive Premium room: kettle, mugs, tea sachets and bottled water on the desk', width: 1280, height: 960 },
            { src: 'images/rooms/executive-premium-06.webp', alt: 'Executive Premium room: bathroom with black marble walls and a glass shower', width: 1280, height: 960 },
          ],
        },
        {
          name: 'Executive Room',
          rate: 'Executive Room', // the same name on the rate card: "Book this room" preselects it
          card: 'images/rooms/executive-01-card.webp',
          images: [
            { src: 'images/rooms/executive-01.webp', alt: 'Executive Room: double bed with an orange headboard, an armchair and a curtained window', width: 1600, height: 1067 },
            { src: 'images/rooms/executive-02.webp', alt: 'Executive Room: the bed made up, with a fruit basket on the bedside table', width: 1600, height: 1067 },
            { src: 'images/rooms/executive-03.webp', alt: 'Executive Room: welcome towels and red roses on the bed', width: 1600, height: 1067 },
            { src: 'images/rooms/executive-04.webp', alt: 'Executive Room: bathroom with a lit oval mirror, a glass shower and marble walls', width: 1600, height: 1067 },
          ],
        },
        {
          name: 'Deluxe King Bed',
          card: 'images/rooms/deluxe-king-01-card.webp',
          images: [
            { src: 'images/rooms/deluxe-king-01.webp', alt: 'Deluxe King Bed room: king bed, a desk and a large window onto the trees', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-king-02.webp', alt: 'Deluxe King Bed room: a lounge seat and an armchair by floor-to-ceiling glass', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-king-03.webp', alt: 'Deluxe King Bed room: the bed with towel swans', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-king-04.webp', alt: 'Deluxe King Bed room: wall-mounted TV, a cabinet and the bed', width: 1600, height: 1067 },
          ],
        },
        {
          name: 'Deluxe Three Bed',
          card: 'images/rooms/deluxe-three-01-card.webp',
          images: [
            { src: 'images/rooms/deluxe-three-01.webp', alt: 'Deluxe Three Bed room: three single beds side by side', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-three-02.webp', alt: 'Deluxe Three Bed room: the beds, a desk and a mirror under a lit ceiling', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-three-03.webp', alt: 'Deluxe Three Bed room: beds made up with Yathvik Place towels', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-three-04.webp', alt: 'Deluxe Three Bed room: TV wall, wardrobe and desk', width: 1600, height: 1067 },
            { src: 'images/rooms/deluxe-three-05.webp', alt: 'Deluxe Three Bed room: bathroom with a marble vanity and a lit mirror', width: 1600, height: 1067 },
          ],
        },
      ],
    },
    {
      id: 'fine-dine',
      slot: 'fine-dine',
      nav: 'Fine Dine',
      number: '03',
      kicker: 'After dark',
      title: 'AURAM Fine Dine',
      body: 'AURAM is our fine dine: an evening table to linger over, under the same roof as Yashodhe, the rooms and the hall.',
      note: 'Call us to reserve a table or to ask about the menu.',
      action: 'Call to reserve a table',
      menu: 'auram',
      links: [{ label: 'About AURAM', href: 'auram/' }],
      mood: 'night',
      images: [],
    },
    {
      id: 'hall',
      slot: 'hall',
      nav: 'Hall',
      number: '04',
      kicker: 'For the occasion',
      title: 'Function & banquet hall',
      body: 'A function and banquet hall in Moodbidri for the occasions worth gathering people for: celebrations, ceremonies and events.',
      note: 'Call us to ask about dates, and we will talk you through what the hall can host.',
      action: 'Call to ask about dates',
      mood: 'night',
      images: [],
    },
  ],

  visit: {
    nav: 'Visit',
    kicker: 'Visit us',
    title: 'Find us on Bantwala Road',
    directions: 'Get directions',
    callLabel: 'Call',
  },

  // Menus, shown on /menu/ (Yashodhe and AURAM) once they have items. Until
  // then the page is not built and no menu buttons appear. Shape:
  //   yashodhe: [{ title: 'Starters', items: [{ name: 'Paneer tikka', price: '₹240', note: '' }] }]
  // Use only the owner's own menu, word for word.
  menus: { yashodhe: [], auram: [] },

  // The 360° virtual tour (/virtual-tour/). Each scene is one equirectangular
  // panorama (2:1, e.g. 8000x4000 JPEG from a 360 camera or a phone's
  // panorama/Photo Sphere mode) in images/360/. Until there is one, the page
  // says the tour is coming and shows the room photos instead. Shape:
  //   { id: 'lobby', title: 'Lobby', image: 'images/360/lobby.jpg' }
  tour: [],

  // Pages of their own (pages.js), linked from the header menu and the footer.
  pages: [
    { label: 'Book a Room', href: 'book/' },
    { label: 'AURAM Fine Dine', href: 'auram/' },
    { label: '360° Virtual Tour', href: 'virtual-tour/' },
    { label: 'Amenities', href: 'amenities/' },
  ],

  // The very last row of the footer. Each opens its own page, built from policies.js.
  legal: [
    { label: 'Rate Card', href: 'rate-card/' },
    { label: 'Amenities', href: 'amenities/' },
    { label: 'Child Policy', href: 'child-policy/' },
    { label: 'Privacy Policy', href: 'privacy-policy/' },
    { label: 'Terms & Conditions', href: 'terms-and-conditions/' },
    { label: 'Cancellation & Refund Policy', href: 'cancellation-refund-policy/' },
  ],

  footer: {
    note: 'Yashodhe pure veg restaurant · AURAM Fine Dine · Stay rooms · Function & banquet hall',
    year: '2026',
  },
};
