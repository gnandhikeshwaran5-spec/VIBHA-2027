import vcet from '../assets/images/logos/vcet-full.png';
import startupTn from '../assets/images/logos/startuptn.png';
import marabanu from '../assets/images/logos/marabanu.png';

// `logoStyle` picks the logo size in Partners.css.
export const partners = [
  { role: 'Organiser', name: 'VCET Ecosystem', logo: vcet, logoAlt: 'Velalar College of Engineering and Technology (Autonomous)', logoStyle: 'full' },
  { role: 'Ecosystem Partner', name: 'StartupTN', logo: startupTn, logoStyle: 'tall' },
  { role: 'Implementation Partner', name: 'Marabanu', logo: marabanu, logoStyle: 'wide' },
];

// Contact links. `icon` names one of the drawings in sections/Partners/ContactIcon.jsx.
export const contactLinks = [
  {
    icon: 'location',
    label: 'Campus Location',
    href: 'https://www.google.com/maps/search/?api=1&query=Velalar+College+of+Engineering+and+Technology+Maruthi+Nagar+Thindal+Erode+638012',
  },
  {
    icon: 'instagram',
    label: 'Instagram @vceterode',
    href: 'https://www.instagram.com/vceterode/',
  },
  {
    icon: 'phone',
    label: 'Call VCET +91 424 224 4202',
    href: 'tel:+914242244202',
  },
  {
    icon: 'email',
    label: 'Email principal@velalarengg.ac.in',
    href: 'mailto:principal@velalarengg.ac.in',
  },
];
