import { services } from './services.js';
import { solutions } from './solutions.js';

export const SITE = {
  name: 'R2R Global',
  tagline: 'Circuit Design Company',
  footerBlurb:
    'Electronic Circuit Design, PCB Development & Power Electronics Solutions.',

  contacts: [
    {
      name: 'Rahul Verma',
      display: '84760 24374',
      tel: '+918476024374',
      primary: false,
    },
    {
      name: 'HRK',
      display: '98912 40633',
      tel: '+919891240633',
      primary: true,
    },
  ],

  whatsappNumber: '919891240633',

  whatsappMessage:
    'Hello R2R Global,\nI would like to discuss a PCB / circuit development requirement.',

  addressLines: [
    'G/Floor, Plot No. A-83, Store No. 1',
    'Shalimar Garden Extn-II',
    'Ghaziabad, Uttar Pradesh, India',
  ],

  mapQuery:
    'G/Floor, Plot No. A-83, Store No. 1, Shalimar Garden Extn-II, Ghaziabad, Uttar Pradesh, India',
};

export const PRIMARY =
  SITE.contacts.find((contact) => contact.primary) || SITE.contacts[0];

export const CALL_HREF = `tel:${PRIMARY.tel}`;

export const WHATSAPP_HREF = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;

// Match only real service routes. The customer can edit the suggested message; no form is required.
export function getServiceInquiry(pathname) {
  const slug = /^\/services\/([^/]+)\/?$/.exec(pathname)?.[1];
  const service = [...services, ...solutions].find((item) => item.slug === slug);
  if (!service) return null;
  const message = [
    'Hello R2R Global, I would like to discuss a project quote.',
    'Service: ' + service.title,
    'Project requirement:',
    'Prototype or expected quantity (if known):',
    'Target timeline (if known):',
  ].join('\n');
  return {
    title: service.title,
    whatsappHref: `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`,
  };
}

export const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  SITE.mapQuery
)}&output=embed`;

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const FOOTER_QUICK = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const FOOTER_SERVICES = [
  { to: '/services/circuit-design', label: 'Circuit Design' },
  { to: '/services/pcb-design', label: 'PCB Design' },
  { to: '/solutions', label: 'Power Electronics' },
  { to: '/services/automation', label: 'Automation' },
];