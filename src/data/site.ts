// Single source of truth for firm details (NAP, hours, nav, service area).
export const site = {
  name: 'Memphis Adoption Attorneys',
  firm: 'Douglass & Runger, Attorneys at Law',
  attorney: 'Curtis A. Runger',
  // Drop the headshot into /public/images/ and set the path here, e.g. '/images/curtis-runger.png'.
  // Left null, a monogram is shown instead.
  attorneyPhoto: null as string | null,
  url: 'https://memphisadoptionattorney.com',
  phone: '(901) 480-4156',
  phoneHref: 'tel:+19014804156',
  email: 'help@douglassrunger.com',
  address: {
    street: '2820 Summer Oaks Drive, Ste. C',
    city: 'Bartlett',
    state: 'TN',
    zip: '38134',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=2820+Summer+Oaks+Drive+Ste+C+Bartlett+TN+38134',
  facebook: 'https://www.facebook.com/Memphis-Adoption-Attorney-107091274082233/',
  hours: [
    { day: 'Monday', short: 'Mo', open: '09:00', close: '17:00', label: '9:00 am – 5:00 pm' },
    { day: 'Tuesday', short: 'Tu', open: '09:00', close: '17:00', label: '9:00 am – 5:00 pm' },
    { day: 'Wednesday', short: 'We', open: '09:00', close: '17:00', label: '9:00 am – 5:00 pm' },
    { day: 'Thursday', short: 'Th', open: '09:00', close: '17:00', label: '9:00 am – 5:00 pm' },
    { day: 'Friday', short: 'Fr', open: '09:00', close: '17:00', label: '9:00 am – 5:00 pm' },
    { day: 'Saturday', short: 'Sa', open: '09:00', close: '13:00', label: '9:00 am – 1:00 pm' },
    { day: 'Sunday', short: 'Su', open: null, close: null, label: 'Closed' },
  ],
  serviceCities: ['Memphis', 'Arlington', 'Bartlett', 'Collierville', 'Cordova', 'Germantown', 'Lakeland'],
  serviceCounties: [
    'Shelby',
    'Chester',
    'Fayette',
    'Hardin',
    'Hardeman',
    'Lauderdale',
    'Madison',
    'Tipton',
  ],
};

export const nav = [
  { label: 'Adoption', href: '/adoption/' },
  { label: 'Stepparent Adoption', href: '/stepparent-adoption/' },
  { label: 'Termination of Parental Rights', href: '/termination-of-parental/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Contact', href: '/contact-us/' },
];
