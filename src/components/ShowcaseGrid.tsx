import { useState } from 'react'
import { ArrowUpRight, ChartBar, CalendarCheck, Storefront, Car, ShieldCheck } from '@/components/slab'
import type { Icon } from '@/components/slab'
import { asset, booking } from '@/content/site'
import { findChapter } from '@/content/home'
import '@/styles/flagship.css'

/**
 * ShowcaseGrid - the flagship build: Car Rental OS, the SaaS Allan is building.
 *
 * A tabbed browser window over the real screens, captured from the running
 * application with its fictional sample company. Each tab says what the owner
 * gets from that screen. Nothing here is a mock-up: every frame is a capture.
 */

type Tab = { id: string; label: string; Icon: Icon; img: string; height: number; path: string; title: string; text: string }

const TABS: Tab[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    Icon: ChartBar,
    img: '/images/work/crm-admin-dashboard.webp',
    height: 900,
    path: '/dashboard',
    title: 'What the fleet collected, and what it cost.',
    text: 'Cash actually collected, expenses and net profit, with refundable deposits kept out of revenue and balances that need follow-up in plain view.',
  },
  {
    id: 'bookings',
    label: 'Bookings',
    Icon: CalendarCheck,
    img: '/images/work/crm-admin-bookings.webp',
    height: 900,
    path: '/bookings',
    title: 'Reservations and balances together.',
    text: 'Every booking with its unit, renter, dates, amount and what is still due, so nobody has to scroll back through Messenger to check.',
  },
  {
    id: 'storefront',
    label: 'Booking site',
    Icon: Storefront,
    img: '/images/work/crm-store-home.webp',
    height: 900,
    path: '/r/your-company',
    title: 'A booking website under the company’s own name.',
    text: 'Renters pick dates, see which units are free and get a 25-minute hold while they pay the reservation fee through the company’s own PayMongo.',
  },
  {
    id: 'fleet',
    label: 'Fleet',
    Icon: Car,
    img: '/images/work/crm-admin-fleet.webp',
    height: 640,
    path: '/fleet',
    title: 'Fleet records the team can keep current.',
    text: 'Units, daily rates and status (available, reserved, in maintenance) in one list, with real photos on the booking site.',
  },
  {
    id: 'platform',
    label: 'Platform admin',
    Icon: ShieldCheck,
    img: '/images/work/crm-platform-admin.webp',
    height: 300,
    path: '/platform-admin',
    title: 'One platform, many rental companies.',
    text: 'For me as the operator of the service: every client company with its status, fleet size and bookings, and the controls to suspend or reactivate.',
  },
]

const chapter = findChapter('car-rental-os')

export default function ShowcaseGrid() {
  const [active, setActive] = useState(0)
  const tab = TABS[active]

  return (
    <section className="pgrid ktools" aria-labelledby="showcase-title">
      <header className="pgrid__head ktools__head">
        <div className="ktools__head-copy">
          <span className="pgrid__eyebrow">Showcase</span>
          <h1 className="pgrid__title" id="showcase-title">
            Car Rental OS, the product I am building.
          </h1>
          <p className="pgrid__lede">{chapter?.description}</p>
        </div>

        <div className="ktools__vote">
          <p className="ktools__vote-label">
            Status
            <span aria-hidden="true" className="ktools__vote-dot" />
            <span className="ktools__vote-ask">{chapter?.statusNote}</span>
          </p>
          <a className="ktools__vote-frame ktools__vote-card" href={booking.href} target="_blank" rel="noopener noreferrer">
            <CalendarCheck size={34} weight="duotone" aria-hidden="true" />
            <span className="ktools__vote-text">See it on a call: {booking.short.toLowerCase()}</span>
          </a>
        </div>
      </header>

      <div className="home__glass ktools__glass">
        <div className="flag">
          <div className="flag__top">
            <div className="flag__copy">
              <span className="flag__eyebrow">Flagship build · {chapter?.code}</span>
              <h2 className="flag__title">{tab.title}</h2>
              <p className="flag__text">{tab.text}</p>
            </div>
            <a className="flag__cta" href={booking.href} target="_blank" rel="noopener noreferrer">
              Request a demo
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <div className="flag__window">
            <div className="flag__bar">
              <span className="flag__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="flag__url">
                carrental-os<span>{tab.path}</span>
              </span>
              <span className="flag__scope">Working build, sample data</span>
            </div>
            <div className="flag__screen">
              <img
                key={tab.id}
                src={asset(tab.img)}
                srcSet={`${asset(tab.img.replace('/work/', '/work/960/'))} 960w, ${asset(tab.img)} 1440w`}
                sizes="(min-width: 1100px) 70vw, 94vw"
                alt={`Car Rental OS ${tab.label.toLowerCase()} with fictional sample data`}
                width={1440}
                height={tab.height}
                decoding="async"
              />
            </div>
          </div>

          <div className="flag__tabs" role="tablist" aria-label="Screens">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`flag__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <t.Icon size={16} weight="duotone" aria-hidden="true" />
                {t.label}
              </button>
            ))}
          </div>

          <p className="flag__note">
            Captured from the running application with a fictional demo company, renters and figures. Not yet live with a paying rental company.
          </p>
        </div>
      </div>
    </section>
  )
}
