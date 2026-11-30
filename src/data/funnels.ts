export type FunnelTag = 'Lead Capture' | 'Booking' | 'Checkout' | 'Website'

export type Funnel = {
  file: string
  label: string
  tag: FunnelTag
  desc: string
  /** Public subfolder the HTML + thumbnail live under. Default 'funnels'. */
  dir?: 'funnels' | 'samples'
}

/**
 * The pages in the 3D reel: full-length captures of Allan's live pages (and the car rental
 * booking site, captured from the running app with sample data). Each HTML file in
 * public/samples/ shows the capture with a link to the live page.
 */
const page = (file: string, label: string, tag: FunnelTag, desc: string): Funnel => ({ file, label, tag, desc, dir: 'samples' })

export const websiteFunnel: Funnel[] = [
  page('socri.html', 'Socri Private Resort', 'Website', 'Client website and booking system for an exclusive-use resort in Cagayan de Oro: packages, a live availability calendar and booking requests into the CRM.'),
  page('kits.html', 'Cleaning Business Kits', 'Checkout', 'Sales funnel for my own digital product: operations templates from a real cleaning company, paid through SaligPay.'),
  page('payroll.html', 'PromdiPreneur Payroll', 'Checkout', 'Product page for a Google Sheets and Apps Script payroll system for Philippine SMEs.'),
  page('shop.html', 'PromdiPreneur Digital Store', 'Checkout', 'One GoHighLevel store for digital products, each with its own post-purchase journey.'),
  page('fresh.html', 'Fresh Start Cleaning Services', 'Lead Capture', 'The website of the cleaning company I run in Cagayan de Oro: inquiries, quotes and booking.'),
  page('carrental.html', 'Car Rental OS', 'Booking', 'Booking website from the car rental SaaS I am building, shown with a fictional sample company.'),
]

/** Kept for the components that pick a few pages for their previews. */
export const gymFunnel: Funnel[] = websiteFunnel.slice(1, 4)
export const bookingFunnel: Funnel[] = [websiteFunnel[0], websiteFunnel[5]]

/**
 * Tag -> color map. Brand-external colors that identify the page type, passed
 * to CSS via an inline --tag-color custom property.
 */
export const tagColors: Record<FunnelTag, string> = {
  'Lead Capture': '#754000',
  Booking: '#0EA5E9',
  Checkout: '#18B957',
  Website: '#0B7A3B',
}
