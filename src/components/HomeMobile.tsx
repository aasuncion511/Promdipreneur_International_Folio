import { Link } from 'react-router-dom'
import { SealCheck, CaretRight, Stack, Coffee } from '@/components/slab'
import { asset } from '@/content/site'
import { workCount } from '@/content/work'
import { CLIENTS } from '@/data/clients'
import { profile } from '@/data/profile'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then the first
 *                client's live work
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
          {profile.verifiedLabel ? <SealCheck size={16} weight="fill" className="hprofile__verified" aria-label={profile.verifiedLabel} /> : null}
        </span>
        <span className="hprofile__handle">
          {profile.handle} · {profile.role}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const SOCRI = CLIENTS[0]

const TILES = [
  { n: '01', label: 'Projects', to: '/projects', title: `${workCount} systems shipped`, desc: 'Case studies with the workflow, my role and the evidence.', img: asset('/images/work/payroll-demo.webp') },
  { n: '02', label: 'Services', to: '/services', title: 'Start scoped. Stay if it helps.', desc: 'Mapping, defined builds, websites and funnels, part-time support and agency delivery.', Icon: Stack },
  { n: '03', label: 'Showcase', to: '/showcase', title: 'Car Rental OS', desc: 'The booking and fleet SaaS I am building.', Icon: Coffee, accent: true },
  { n: '04', label: 'Clients', to: '/clients', title: 'Who I have built for', desc: 'A resort, a business conference and my own company.', img: asset('/images/work/socri-v3-hero.webp') },
  { n: '05', label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: '20+ years inside the business, now building its systems.', img: profile.avatarSrc },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className={`htile${'accent' in t && t.accent ? ' htile--accent' : ''}`}>
              {'img' in t ? (
                <span className="htile__media"><img className="htile__img" src={t.img} alt="" loading="lazy" /></span>
              ) : (
                <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              )}
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* A header that links carries its chevron on the title itself. */}
      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/clients" className="hsec__link">
            Latest client work
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>
      <a href={SOCRI.href} target="_blank" rel="noopener noreferrer" className="hproof" aria-label={`${SOCRI.name}: ${SOCRI.hrefLabel}`}>
        <span className="hproof__stage">
          <img src={asset('/images/work/socri-v3-hero.webp')} alt="" loading="lazy" />
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">{SOCRI.name}: website and booking system, live now.</span>
          <span className="hproof__meta">{SOCRI.role}</span>
        </span>
      </a>
    </>
  )
}
