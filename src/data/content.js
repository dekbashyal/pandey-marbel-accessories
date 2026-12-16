import heroTiles from '../assets/images/hero-tiles.webp'
import aboutShowroom from '../assets/images/about-showroom.webp'
import offerTiles from '../assets/images/offer-tiles.webp'
import offerGranite from '../assets/images/offer-granite.webp'
import offerSanitary from '../assets/images/offer-sanitary.webp'
import offerFittings from '../assets/images/offer-fitting.webp'
import offerKitchen from '../assets/images/offer-kitchen.webp'
import offerAccessories from '../assets/images/bath-access.webp'
import shop_face from '../assets/images/shop_face.webp'
import essentials from '../assets/images/essentials.webp'
import Tile1 from '../assets/images/tile1.webp'
import Tile2 from '../assets/images/tile2.webp'
import Tile3 from '../assets/images/tile3.webp'
import Tile4 from '../assets/images/tile4.webp'


export const site = {
  name: 'Pandey Marble Tiles, Sanitary & Accessories',
  shortName: 'Pandey Marble',
  tagline: 'Tiles, granite, sanitary ware and bath fittings. Build better, live better.',
  location: 'Bairiya, Kapilvastu',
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
  { icon: '🪞', title: 'Bath accessories', text: 'Mirrors and accessories to finish your bathroom.', image: offerAccessories },
  { icon: '🔥', title: 'Kitchen and heaters', text: 'Kitchen chimneys, hobs and water heaters.', image: offerKitchen },
]

export const about = {
  image: aboutShowroom,
  imageAlt: 'Inside the Pandey Marble showroom with tiles and sanitary ware on display',
  paragraphs: [
    'Pandey Marble is a tiles, sanitary ware, marble and accessories store in Bairiya, Kapilvastu. From floor and wall tiles to granite, commodes, basins and taps, you can find what a new home or a renovation needs in one place.',
    'Tiles and fittings look different in a catalogue than in your own space. Visit the showroom to compare designs and finishes in real light, and choose with confidence.',
  ],
  highlights: [
    'Somany tiles in all popular sizes',
    'Granite, sanitary ware and bath fittings under one roof',
    'Best quality at reasonable prices',
    '10 years of serving and making your homes beautiful.',
  ],
}

export const gallery = [
  { src: heroTiles, alt: 'Wall of floor tile designs on display in the showroom' },
  { src: essentials, alt: 'Essential items for a bathroom' },
  { src: offerGranite, alt: 'Stack of grey granite slabs' },
  { src: offerSanitary, alt: 'White one-piece commode on display' },
  { src: offerFittings, alt: 'Chrome basin tap in front of patterned wall tiles' },
  { src: offerKitchen, alt: 'Kitchen chimneys, hobs and water heaters on display' },
  { src: shop_face, alt: 'Front of the Pandey Marble showroom with signage and display windows' },
  { src: Tile1, alt: 'Wall of floor tile designs on display in the showroom' },
  { src: Tile2, alt: 'Wall of floor tile designs on display in the showroom' },
  { src: Tile3, alt: 'Wall of floor tile designs on display in the showroom' },
  { src: Tile4, alt: 'Wall of floor tile designs on display in the showroom' },
]

export const map = {
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3519.1493206967293!2d83.1852743!3d27.6879431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3996e582af1d0db3%3A0xc372f2034075e699!2sPandey%20Marble%20Tiles%20Sanitary%20and%20Accessories!5e1!3m2!1sen!2snp!4v1797433619808!5m2!1sen!2snp', 
  directionsUrl: 'https://maps.app.goo.gl/jCoQmiWnoHUgJo9w7',
  address: 'Banganga-1, Bairiya, Kapilvastu',
  hours: [
    { days: 'Sunday – Friday', time: '8:00 AM – 7:00 PM' },
  ],
}

export const contact = {
  phone: '+977 9707455007',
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