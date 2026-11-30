import { Buildings, CalendarCheck, Broom } from '@/components/slab'
import type { Icon } from '@/components/slab'
import { asset } from '@/content/site'

/** Who Allan has built for. No quotes: none have been collected in a form that can be published. */
type Client = {
  index: string
  name: string
  /** A few words for the picker under the stage. */
  short: string
  role: string
  daily: string
  work: string[]
  Icon: Icon
  shot: string
  shotAlt: string
  /** The live page, when there is one. */
  href?: string
  hrefLabel?: string
}

export const CLIENTS: Client[] = [
  {
    index: '01',
    name: 'Socri Private Resort',
    short: 'Resort website',
    role: 'Client · Hospitality',
    daily: 'Website and booking system, live at socriresort.com: live availability calendar and booking requests into the CRM. Automatic online payment is pending regulatory requirements.',
    work: ['Web design', 'Availability calendar', 'GoHighLevel CRM'],
    Icon: Buildings,
    shot: asset('/samples/thumbs/socri.jpeg'),
    shotAlt: 'Socri Private Resort website home page',
    href: 'https://socriresort.com/',
    hrefLabel: 'Visit socriresort.com',
  },
  {
    index: '02',
    name: '35th Mindanao Business Conference',
    short: 'Event check-in',
    role: 'Official digital check-in partner',
    daily: 'Registration database, QR codes by email, a phone-based scanner and a walk-in desk for MinBizCon 2026, three days in Cagayan de Oro.',
    work: ['Google Sheets', 'Apps Script', 'QR check-in'],
    Icon: CalendarCheck,
    shot: asset('/images/work/qr-scanner.webp'),
    shotAlt: 'MinBizCon 2026 check-in scanner start screen',
  },
  {
    index: '03',
    name: 'Fresh Start Cleaning Services',
    short: 'My own company',
    role: 'My own company · Cagayan de Oro',
    daily: 'The business I run: inquiries, quotes, crews, service and follow-up, organized on GoHighLevel.',
    work: ['GoHighLevel', 'Customer journey', 'Operations'],
    Icon: Broom,
    shot: asset('/samples/thumbs/fresh.jpeg'),
    shotAlt: 'Fresh Start Cleaning Services website',
    href: 'https://freshstartclean.shop/home',
    hrefLabel: 'Visit the website',
  },
]

