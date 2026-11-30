import type { CSSProperties } from 'react'
import { ArrowUpRight, MapPin } from '@/components/slab'
import { profile } from '@/data/profile'
import { aboutSection, roles } from '@/content/about'
import { site } from '@/content/site'
import { toolGroups } from '@/content/tools'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, the illustration
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four things you do - each carrying the marks
 * of the tools it is built with. The tools are the proof, so they are the
 * visual. They come from the toolbox groups in src/content/tools.ts.
 */

type Capability = {
  index: string
  title: string
  marks: { src: string; name: string }[]
}

/** The four toolbox groups, each with the marks of what it is built in. */
const CAPABILITIES: Capability[] = toolGroups.map((group, i) => ({
  index: String(i + 1).padStart(2, '0'),
  title: group.title,
  marks: group.tools.slice(0, 5).map((t) => ({ src: t.logo, name: t.name })),
}))

/** The current role, the first on the timeline. */
const NOW = roles[0]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          {site.role}, Cagayan de Oro, Philippines.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            {aboutSection.titleThin} {aboutSection.titleBold}
            <span> {aboutSection.lead}</span>
          </p>

          <p className="agrid__note">
            {aboutSection.lede} Today I run <strong>{site.brand}</strong>, and my own{' '}
            <a className="agrid__link" href="https://shop.promdipreneur.com/products-list" target="_blank" rel="noopener noreferrer">
              digital store
            </a>
            .
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span
                      key={m.name}
                      className="agrid__mark"
                      style={{ '--i': c.marks.length - i } as CSSProperties}
                    >
                      <img src={m.src} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark agrid__cell-mark--img">
                <img src={site.logo.mark} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{NOW.title}</span>
                <span className="agrid__cell-meta">{NOW.org} · {NOW.period}</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">GMT+8 · meeting overlap agreed per project</span>
              </span>
            </span>

            <a className="agrid__cell agrid__cell--wide" href="https://www.linkedin.com/in/allan-asuncion-39878434/" target="_blank" rel="noopener noreferrer">
              <span className="agrid__cell-mark agrid__cell-mark--plain">
                <img src="/icons/linkedin.svg" alt="" loading="lazy" decoding="async" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Full work history on LinkedIn</span>
                <span className="agrid__cell-meta">Selected roles and earlier work, including years with US-based companies</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="agrid__portrait">
          <img
            src={site.avatar.large}
            alt={site.avatar.alt}
            loading="eager"
            decoding="async"
            width={400}
            height={400}
          />
        </div>
      </div>
    </section>
  )
}
