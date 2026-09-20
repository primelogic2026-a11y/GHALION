/**
 * ── GHALION CAMP · site configuration ──────────────────────────────────────
 * Everything a non-developer may need to change lives here.
 *
 *  ⚠️  TODO — replace the placeholders marked `PLACEHOLDER` with the real
 *      values before going live.
 */

export const SITE = {
  name: 'Ghalion Camp',
  nameAr: 'غاليون كامب',

  /* ── Contact ──────────────────────────────────────────────────────────── */
  // International form, no leading + — used by every wa.me link.
  whatsapp: '201559477719',
  phone: '+20 155 947 7719',
  email: 'aminhakim4@icloud.com',

  /* ── Booking ──────────────────────────────────────────────────────────── */
  // PLACEHOLDER — paste the public "viewform" link of the Google Form
  bookingFormUrl: 'https://docs.google.com/forms/d/e/PLACEHOLDER/viewform',

  /* ── Social ───────────────────────────────────────────────────────────── */
  // Plain profile URL on purpose — Instagram's share links carry an `?stkn=`
  // token tied to the sender's session, which does not belong in the source.
  instagram: 'https://www.instagram.com/ghalioncamp',
  facebook:  'https://www.facebook.com/ghalioncamp',    // PLACEHOLDER
  tiktok:    '',

  /* ── Location ─────────────────────────────────────────────────────────── */
  location: {
    // PLACEHOLDER — approximate pin for the Ghroud Samal dune field, Fayoum.
    // Replace with the camp's exact pin (Google Maps → Share → copy coords).
    lat: 29.1950,
    lng: 30.3600,
    // PLACEHOLDER — replace with the camp's real Google Maps short link
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=29.1950,30.3600',
  },

  /* ── Payment channels (from the camp brochure) ────────────────────────── */
  payments: ['InstaPay', 'Vodafone Cash', 'Bank Transfer'],

  /* ── Photo credit ─────────────────────────────────────────────────────── */
  photoCredit: 'Ashraf',
}

/* ── Deposit / payment details ─────────────────────────────────
 * Shown to the guest once they have sent a booking request.
 *
 * `bank.show` is the switch for the bank block: a public IBAN invites
 * impersonation, so set it to `false` to keep only the wallet and InstaPay on
 * the page and hand the account details over privately on WhatsApp instead.
 */
export const PAYMENT = {
  wallet: {
    // Vodafone Cash / any Egyptian mobile wallet
    number: '01030874787',
  },

  instapay: {
    handle: 'ameenhakem@instapay',
    link: 'https://ipn.eg/S/ameenhakem/instapay/4u2apt',
    // Save the InstaPay QR here to show it; leave '' to hide the QR block.
    qr: '/img/instapay-qr.png',
  },

  bank: {
    show: true,
    name: 'Banque Misr',
    holder: 'الأمين عبدالحكيم يونس محمد',
    account: '8320380000000012',
    iban: 'EG050002083208320380000000012',
    swift: 'BMISEGCXXXX',
  },
}

/* ── Accommodation packages ───────────────────────────────────────────────
 * Prices in EGP, per person. Source: Ghalion Camp brochure.
 * `id` keys map into the i18n `stay.plans` objects.
 */
export const PACKAGES = [
  {
    id: 'service',
    price: 200,
    unit: 'perPerson',
    nights: 0,
    image: '/img/aerial-camp-1.jpg',
    meals: false,
    tier: 'basic',
  },
  {
    id: 'campingOnly',
    price: 700,
    unit: 'perPerson',
    nights: 1,
    capacity: 3,
    image: '/img/tent-exterior.jpg',
    meals: false,
    tier: 'basic',
  },
  {
    id: 'oneNight',
    price: 1500,
    unit: 'perPerson',
    nights: 1,
    capacity: 3,
    image: '/img/tents-stars.jpg',
    meals: true,
    tier: 'signature',
    featured: true,
  },
  {
    id: 'twoNights',
    price: 2800,
    unit: 'perPerson',
    nights: 2,
    capacity: 3,
    image: '/img/campfire-night.jpg',
    meals: true,
    tier: 'signature',
    offer: true,
    // 2 × 1500 = 3000, so the package saves 200 EGP
    compareAt: 3000,
  },
]

/* ── Bedouin restaurant menu ──────────────────────────────────────────────
 * Prices in EGP. `id`s map into i18n `menu.items`.
 */
export const MENU = [
  {
    group: 'breakfast',
    image: '/img/food-breakfast.jpg',
    items: [
      { id: 'breakfastPlate', price: 260, includes: ['foul', 'molasses', 'honey', 'tahini', 'eggs', 'potatoes', 'cheese', 'tomatoes'] },
    ],
  },
  {
    group: 'dinner',
    image: '/img/food-sand.jpg',
    items: [
      { id: 'chickenMandiQuarter', price: 350, sides: ['rice', 'vegetables', 'orzo', 'salad'] },
      { id: 'chickenMandiHalf',    price: 400, sides: ['rice', 'vegetables', 'orzo', 'salad'] },
      { id: 'duckMandiQuarter',    price: 400, sides: ['rice', 'vegetables', 'orzo', 'salad', 'molokhia'] },
      { id: 'duckMandiHalf',       price: 500, sides: ['rice', 'vegetables', 'orzo', 'salad', 'molokhia'] },
      { id: 'mbakbaka',            price: 1200, unit: 'perKg', sides: ['vegetables', 'soup'] },
      { id: 'lamb',                price: 1200, unit: 'perKg', sides: ['basmati', 'vegetables', 'orzo', 'salad', 'molokhia'] },
    ],
  },
  {
    group: 'drinks',
    image: '/img/dining-red-2.jpg',
    items: [
      { id: 'tea' }, { id: 'coffee' }, { id: 'nescafe' },
    ],
  },
]

/* ── Gallery ──────────────────────────────────────────────────────────────
 * `cat` maps into i18n `gallery.cats`.
 */
export const GALLERY = [
  { src: '/img/tents-stars.jpg',      cat: 'night',  span: 'wide' },
  { src: '/img/aerial-camp-2.jpg',    cat: 'camp',   span: 'tall' },
  { src: '/img/dining-red-1.jpg',     cat: 'dining', span: 'tall' },
  { src: '/img/dune-sunset.jpg',      cat: 'desert', span: 'wide' },
  { src: '/img/tent-interior.jpg',    cat: 'camp',   span: 'tall' },
  { src: '/img/milkyway.jpg',         cat: 'night',  span: 'wide' },
  { src: '/img/safari-convoy-1.jpg',  cat: 'safari', span: 'tall' },
  { src: '/img/campfire-night.jpg',   cat: 'night',  span: 'wide' },
  { src: '/img/aerial-sunrise.jpg',   cat: 'camp',   span: 'wide' },
  { src: '/img/dining-red-3.jpg',     cat: 'dining', span: 'tall' },
  { src: '/img/dune-orange.jpg',      cat: 'desert', span: 'tall' },
  { src: '/img/white-desert.jpg',     cat: 'safari', span: 'tall' },
  { src: '/img/dj-night.jpg',         cat: 'night',  span: 'tall' },
  { src: '/img/tents-sunset.jpg',     cat: 'camp',   span: 'wide' },
  { src: '/img/food-sand.jpg',        cat: 'dining', span: 'tall' },
  { src: '/img/stars-rock-1.jpg',     cat: 'night',  span: 'wide' },
  { src: '/img/dune-car-people.jpg',  cat: 'safari', span: 'tall' },
  { src: '/img/sunset-people.jpg',    cat: 'desert', span: 'tall' },
  { src: '/img/convoy-camp.jpg',      cat: 'safari', span: 'tall' },
  { src: '/img/aerial-wide.jpg',      cat: 'camp',   span: 'tall' },
  { src: '/img/dune-drift.jpg',       cat: 'safari', span: 'wide' },
  { src: '/img/group-car.jpg',        cat: 'desert', span: 'tall' },
]

export const GALLERY_CATS = ['all', 'camp', 'night', 'dining', 'safari', 'desert']

/* ── 4x4 safari programs ────────────────────────────────────────
 * Prices in EGP, per vehicle-based program (not per person) — meals are NOT
 * included in any of them; see `safari.note` in the locales.
 * `id`s map into the i18n `safari.programs` objects.
 */
export const SAFARI = [
  {
    id: 'magicLake',
    price: 3200,
    days: 0,          // day use, no overnight
    image: '/img/safari/dune-ripples.jpg',
  },
  {
    id: 'qusurElArab',
    price: 4000,
    days: 0,
    image: '/img/safari/convoy-rest.jpg',
  },
  {
    id: 'ghardSamuel',
    price: 4500,
    days: 0,
    image: '/img/safari/dune-crest.jpg',
    featured: true,
  },
  {
    id: 'campSunrise',
    price: 5500,
    days: 1,
    image: '/img/safari/convoy-ridge.jpg',
  },
  {
    id: 'campSunset',
    price: 6500,
    days: 1,
    image: '/img/safari/camp-setup.jpg',
  },
]

/* What every safari program covers. `id`s map into `safari.includes`. */
export const SAFARI_INCLUDES = [
  { id: 'transport', icon: 'truck' },
  { id: 'activities', icon: 'mountain' },
  { id: 'hospitality', icon: 'flame' },
  { id: 'permits', icon: 'ticket' },
]

/* Safari gallery — the shots that are not already carrying a program card. */
export const SAFARI_GALLERY = [
  { src: '/img/safari/convoy-pov.jpg', span: 'wide' },
  { src: '/img/safari/fleet-flag.jpg', span: 'tall' },
  { src: '/img/safari/convoy-horizon.jpg', span: 'wide' },
  { src: '/img/safari/dune-ripples.jpg', span: 'tall' },
  { src: '/img/safari/convoy-ridge.jpg', span: 'wide' },
  { src: '/img/safari/camp-setup.jpg', span: 'tall' },
]

/* Clips shown in the safari page's "in motion" strip. The convoy footage is
 * not listed here — it runs as the page's hero instead. Empty `src` entries
 * are skipped, so a clip can be pulled by blanking it rather than deleting. */
export const SAFARI_VIDEOS = [
  { src: '/video/safari-dunes.mp4', poster: '/video/safari-dunes-poster.jpg' },
]

/* ── Experience pillars ───────────────────────────────────────────────── */
export const PILLARS = [
  { id: 'fire',    image: '/img/campfire-night.jpg', icon: 'flame' },
  { id: 'table',   image: '/img/dining-red-2.jpg',   icon: 'utensils' },
  { id: 'sky',     image: '/img/milkyway.jpg',       icon: 'stars' },
  { id: 'silence', image: '/img/dune-dusk.jpg',      icon: 'wind' },
]
