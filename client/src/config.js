// Edit everything about the gym here. Nothing else needs to change.
const address = '264, Dohra Road, near Alice Green Lawn, Bareilly, Uttar Pradesh 243006';

export const gym = {
  name: 'Mayfair Fitness',
  tagline: 'Premium gym with high-quality equipment and certified professional trainers.',
  address,
  phoneDisplay: '090458 76777',
  phone: '+919045876777',
  whatsapp: '919045876777', // country code + number, digits only. Change if WhatsApp number differs.
  email: 'info@example.com', // TODO: replace with real email
  hours: [
    { days: 'Every day', time: 'Closes 11:00 PM' }, // TODO: add opening time
  ],
  rating: 5.0,
  reviews: 235,
  // Leave mapEmbedUrl empty to build the map from the address. Or paste a Google Maps "Embed a map" src URL.
  mapEmbedUrl: '',
  // Optional: paste the Google Maps share link of the gym to make Get Directions use the exact pin.
  directionsUrl: '',
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'Facebook', url: 'https://www.facebook.com/' },
  ],
};

export const mapSrc = gym.mapEmbedUrl || `https://www.google.com/maps?q=${encodeURIComponent(gym.name + ', ' + address)}&output=embed`;
export const directionsHref = gym.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(gym.name + ', ' + address)}`;

export const images = {
  hero: '/images/gym-6.png',
  logoCounter: '/images/gym-5.png',
};

export const about = {
  text: [
    'Mayfair Fitness is a spacious, clean and well-lit gym on Dohra Road, Bareilly. Members like the calm atmosphere: it is never overcrowded and feels comfortable and safe for women as well as men.',
    'Our trainers are certified and hands-on. Whether you are starting for the first time or training for a specific goal, you get proper guidance on form, workouts and nutrition.',
  ],
  facilities: ['Modern, well-maintained equipment', 'Dumbbells up to heavy weights, benches and plate-loaded machines', 'Treadmills and cardio zone', 'Dedicated functional and stretching area', 'Certified trainers on the floor', 'Nutrition consulting', 'Clean, air-conditioned interior'],
  photos: ['/images/gym-4.png', '/images/gym-3.png'],
};

export const services = [
  { title: 'Weight Training', img: '/images/gym-1.png', text: 'Free weights, dumbbell racks and benches for building muscle at every level.' },
  { title: 'Cardio', img: '/images/gym-2.png', text: 'Treadmills and cycling to build stamina and burn fat.' },
  { title: 'Personal Training', img: '/images/gym-5.png', text: 'One-to-one coaching with a certified trainer and a plan made for you.' },
  { title: 'Strength Training', img: '/images/gym-4.png', text: 'Plate-loaded machines and barbell work to get stronger, safely.' },
  { title: 'Fitness Training', img: '/images/gym-3.png', text: 'CrossFit, HIIT, aerobics and dance fitness classes, plus nutrition consulting.' },
];

// TODO: replace the prices with the gym's real rates.
export const plans = [
  { name: 'Monthly Plan', price: '₹0000', duration: '1 month', features: ['Full gym access', 'Cardio and weight areas', 'Trainer guidance on the floor'] },
  { name: 'Quarterly Plan', price: '₹0000', duration: '3 months', popular: true, features: ['Everything in Monthly', 'Diet and workout guidance', 'Group classes'] },
  { name: 'Yearly Plan', price: '₹0000', duration: '12 months', features: ['Everything in Quarterly', 'Best value per month', 'Priority trainer support'] },
];

// TODO: replace with real trainer names, specializations and photos (put files in /public/images).
export const trainers = [
  { name: 'Trainer Name', role: 'Head Trainer · Strength and Conditioning', photo: '' },
  { name: 'Trainer Name', role: 'Personal Training · Weight Loss', photo: '' },
  { name: 'Trainer Name', role: 'CrossFit and HIIT', photo: '' },
];

export const gallery = ['/images/gym-1.png', '/images/gym-2.png', '/images/gym-3.png', '/images/gym-4.png', '/images/gym-5.png', '/images/gym-6.png'];
