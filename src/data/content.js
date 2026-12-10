import storefront from '../assets/images/storefront.webp'
import heroCurtains from '../assets/images/hero-curtains.webp'
import galleryCarpets from '../assets/images/gallery-carpets.webp'
import owner1 from '../assets/images/owner1.webp'
import owner2 from '../assets/images/owner2.webp'
import carpet from '../assets/images/carpet.webp'
import flooring from '../assets/images/flooring.webp'
import curtains from '../assets/images/curtains.webp'
import wallpaper from '../assets/images/wallpaper.webp'
import cushion from '../assets/images/cushion.webp'
import mattress from '../assets/images/mattress.webp'
import fitter from '../assets/images/fitter.webp'
import fitter2 from '../assets/images/fitter2.webp'
import cashier from '../assets/images/cashier.webp'


export const site = {
  name: 'Zoom The Furnishing Center',
  shortName: 'Zoom Furnishing',
  tagline: 'Curtains, carpets and everything to dress your home.',
  location: 'Kathmandu, Nepal',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'What we offer', href: '#offer' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Location', href: '#location' },
]

export const offerings = [
  { icon: '🪟', title: 'Curtains', text: 'Plain, printed and blackout curtains in many colours.', image: curtains },
  { icon: '🧶', title: 'Carpets', text: 'Soft and durable carpets for living rooms and bedrooms.', image: carpet },
  { icon: '🖼️', title: 'Wallpaper', text: 'Patterns and textures to refresh your walls.', image: wallpaper },
  { icon: '📏', title: 'Vinyl flooring', text: 'Easy-to-clean vinyl rolls in modern designs.', image: flooring },
  { icon: '🛋️', title: 'Cushions', text: 'Cushions and covers to match your space.', image: cushion },
  { icon: '🛏️', title: 'Mattresses', text: 'Comfortable mattresses for a good night’s sleep.', image: mattress },
]

export const about = {
  image: storefront,
  imageAlt: 'Storefront of Zoom The Furnishing Center',
  paragraphs: [
    'Zoom The Furnishing Center is a home furnishing store in Kathmandu. We bring curtains, carpets, wallpaper, vinyl flooring, cushions and mattresses together under one roof, so you can put a whole room together in a single visit.',
    'Colours and textures look different on a screen than in your home. That is why we invite you to walk in, feel the fabrics, compare shades under real light and choose what suits your space.',
  ],
  highlights: [
    'Registered local business in Kathmandu',
    'Curtains, carpets, wallpaper and more under one roof',
    'Visit the store and choose in person',
    'Served thousands of happy customers like you over the years',
  ],
}

export const gallery = [
  { src: heroCurtains, alt: 'Rows of curtains on display in the store' },
  { src: galleryCarpets, alt: 'Carpet and vinyl rolls arranged along the store aisle' },
  { src: storefront, alt: 'Front view of the Zoom furnishing store' },
  { src: curtains, alt: 'Curtains in different colors and patterns hanging on display' },
  { src: carpet, alt: 'A selection of carpets in various textures and colors' },
  { src: flooring, alt: 'Vinyl flooring samples laid out for customers to view' },
]

// photo: null shows an initials avatar. Replace with an imported image later.
export const team = [
  { name: 'Naresh Kumar chalaugain', role: 'Owner', photo: owner1 },
  { name: 'Niyog chaulagain', role: 'Salesman', photo: owner2 },
  { name: 'Santosh Chaulagain', role: 'Carpet Fitter', photo: fitter },
  { name: 'Lila Nath Dahal', role: 'Carpet Fitter', photo: fitter2 },
  { name: 'Amrita karki', role: 'Cashier', photo: cashier },
]

export const map = {
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4727992580833!2d85.3410246!3d27.7026848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199c491f1a5b%3A0xbd008c8546667600!2sZoom%20The%20Furnishing%20Center!5e0!3m2!1sen!2snp!4v1795761456431!5m2!1sen!2snp',
  directionsUrl: 'https://www.google.com/maps/place/Zoom+The+Furnishing+Center/@27.7026848,85.3410246,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb199c491f1a5b:0xbd008c8546667600!8m2!3d27.7026848!4d85.3410246!16s%2Fg%2F11b6gnbdn2?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  address: 'P83R+3CC, बत्तिसपुतली रोड, Kathmandu, Bagmati Province 44600',
  hours: [
    { days: 'Sunday – Friday', time: '9:30 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:30 AM – 7:00 PM' },
  ],
}

// Replace every placeholder below with real details from the client.
export const contact = {
  phone: '01-4568001',
  mobile: '9851134263',
  whatsapp: '977 985-113-4263',
  email: 'info@example.com',
}