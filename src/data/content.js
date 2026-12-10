import heroTiles from '../assets/images/hero-tiles.webp'
import aboutShowroom from '../assets/images/about-showroom.webp'
import offerTiles from '../assets/images/offer-tiles.webp'
import offerGranite from '../assets/images/offer-granite.webp'
import offerSanitary from '../assets/images/offer-sanitary.webp'
import offerFittings from '../assets/images/offer-fitting.webp'
import offerKitchen from '../assets/images/offer-kitchen.webp'

export const site = {
  name: 'Pandey Marble Tiles, Sanitary & Accessories',
  shortName: 'Pandey Marble',
  tagline: 'Tiles, granite, sanitary ware and bath fittings. Build better, live better.',
  location: 'Banganga, Kapilvastu',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'What we offer', href: '#offer' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export const offerings = [
  { icon: '🧱', title: 'Tiles', text: 'Somany tiles in all popular sizes, including 2×2, 2×4, 12×18 and 12×24.', image: offerTiles },
  { icon: '🪨', title: 'Granite', text: 'Granite slabs for floors, steps and kitchen counters.', image: offerGranite },
  { icon: '🚽', title: 'Sanitary ware', text: 'Commodes, basins and pedestals for every bathroom.', image: offerSanitary },
  { icon: '🚿', title: 'Bath fittings', text: 'Taps, showers and fittings in a polished finish.', image: offerFittings },
  { icon: '🪞', title: 'Bath accessories', text: 'Mirrors and accessories to finish your bathroom.', image: null },
  { icon: '🔥', title: 'Kitchen and heaters', text: 'Kitchen chimneys, hobs and water heaters.', image: offerKitchen },
]

export const about = {
  image: aboutShowroom,
  imageAlt: 'Inside the Pandey Marble showroom with tiles and sanitary ware on display',
  paragraphs: [
    'Pandey Marble is a tiles, sanitary ware and accessories store in Bairiya, Kapilvastu. From floor and wall tiles to granite, commodes, basins and taps, you can find what a new home or a renovation needs in one place.',
    'Tiles and fittings look different in a catalogue than in your own space. Visit the showroom to compare designs and finishes in real light, and choose with confidence.',
  ],
  highlights: [
    'Somany tiles in all popular sizes',
    'Granite, sanitary ware and bath fittings under one roof',
    'Best quality at reasonable prices',
    '[Years in business, once the client confirms]',
  ],
}

export const gallery = [
  { src: heroTiles, alt: 'Wall of floor tile designs on display in the showroom' },
  { src: aboutShowroom, alt: 'Showroom aisle with sanitary ware and wall tiles' },
  { src: offerGranite, alt: 'Stack of grey granite slabs' },
  { src: offerSanitary, alt: 'White one-piece commode on display' },
  { src: offerFittings, alt: 'Chrome basin tap in front of patterned wall tiles' },
  { src: offerKitchen, alt: 'Kitchen chimneys, hobs and water heaters on display' },
]

export const map = {
  embedUrl: '', // paste the src of Pandey Marble's Google Maps embed here
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Banganga-1+Bairiya+Kapilvastu',
  address: 'Banganga-1, Bairiya, Kapilvastu',
  hours: [
    { days: '[Sunday – Friday]', time: '[Opening – Closing]' },
    { days: '[Saturday]', time: '[Opening – Closing]' },
  ],
}

export const contact = {
  phone: '+9779707455007',
  phoneDisplay: '9707455007',
  whatsapp: '9779707455007',
  email: '', // add when the client shares one; the Email button hides while empty
  social: [
    {
      label: 'Facebook',
      icon: 'facebook',
      href: 'https://www.facebook.com/profile.php?id=100064167156950',
    },
  ],
}