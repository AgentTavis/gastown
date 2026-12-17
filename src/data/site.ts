/*
  Every fact on the site lives here so it can be confirmed or corrected in one place.
  Anything not confirmed yet renders with <Tbd>.
*/
export const SITE = {
  name: 'Gastown',
  founded: 1971,
  oilServiceEra: 'late 1950s', // Woodrow's Oakridge Oil Service
  city: 'Oak Ridge, NC',
  address: {
    street: '8482 Linville Rd',
    city: 'Oak Ridge',
    region: 'NC',
    zip: '27310',
  },
  phone: { display: '(336) 643-3745', href: 'tel:+13366433745' },
  afterHours: { display: '(336) 423-4211', href: 'tel:+13364234211' },
  fax: { display: '(336) 644-7507', href: 'tel:+13366447507' },
  hours: [
    { days: 'Monday to Friday', time: '8 AM to 5 PM' },
    { days: 'Saturday and Sunday', time: 'Closed' },
  ],
  trucks: 13,
  mapsQuery: '8482 Linville Rd, Oak Ridge, NC 27310',
} as const

export const EMAIL_CONFIRMED: string | null = 'jennifer@gastownnc.com'

export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&z=14&output=embed`
export const MAPS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`

export const NAV = [
  { id: 'family', label: 'Our Family' },
  { id: 'service', label: 'Our Service' },
  { id: 'deliver', label: 'What We Deliver' },
  { id: 'service-area', label: 'Service Area' },
  { id: 'contact', label: 'Contact' },
] as const

export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`
