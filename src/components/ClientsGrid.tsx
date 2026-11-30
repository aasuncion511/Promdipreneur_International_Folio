import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/slab'
import { CLIENTS } from '@/data/clients'

/**
 * ClientsGrid - who Allan has built for, as a fixed viewport in the
 * Testimonials layout. No quotes are shown: none have been collected in a
 * form that can be published, so the left stage shows each client's real
 * work instead, and the ledger says what was done for them.
 */

export default function ClientsGrid() {
  const [active, setActive] = useState(0)
  const client = CLIENTS[active]

  return (
    <section className="pgrid tgrid" aria-labelledby="clients-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Clients</span>
        <h1 className="pgrid__title" id="clients-title">
          Who I have built for.
        </h1>
        <p className="pgrid__lede">
          Real businesses and events, and what I did for each. No testimonials are quoted here: open the work and judge it yourself.
        </p>
      </header>

      <div className="home__glass tgrid__glass">
        <div className="tgrid__reel">
          <div className="tgrid__stage">
            <div className="tgrid__cover tgrid__cover--work">
              <img key={client.index} className="tgrid__cover-img" src={client.shot} alt={client.shotAlt} decoding="async" />
              <span className="tgrid__cover-shade" aria-hidden="true" />
              <span className="tgrid__cover-meta">
                <span className="tgrid__cover-kicker">{client.name}</span>
                {client.href ? (
                  <a className="tgrid__cover-sub tgrid__cover-link" href={client.href} target="_blank" rel="noopener noreferrer">
                    {client.hrefLabel}
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                ) : (
                  <Link className="tgrid__cover-sub tgrid__cover-link" to="/projects">
                    See the case study
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                )}
              </span>
            </div>
          </div>

          <div className="tgrid__picker" role="group" aria-label="Choose a client">
            {CLIENTS.map((c, i) => (
              <button
                key={c.index}
                type="button"
                className={`tgrid__pick${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="tgrid__pick-thumb" aria-hidden="true">
                  <img src={c.shot} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="tgrid__pick-copy">
                  <span className="tgrid__pick-kicker">{c.short}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="tgrid__ledger">
          <div className="tgrid__ledger-head">
            <h2 className="tgrid__ledger-title">The work behind each name.</h2>
            <p className="tgrid__ledger-sub">One client, one event, and the company I run myself.</p>
          </div>

          <ul className="tgrid__clients" role="list">
            {CLIENTS.map((c) => {
              const ClientIcon = c.Icon
              return (
                <li key={c.index} className="tgrid__client">
                  <span className="tgrid__client-ghost" aria-hidden="true">{c.index}</span>
                  <span className="tgrid__client-mark" aria-hidden="true">
                    <ClientIcon size={22} weight="duotone" />
                  </span>
                  <span className="tgrid__client-body">
                    <span className="tgrid__client-head">
                      <span className="tgrid__client-name">{c.name}</span>
                      <span className="tgrid__client-role">{c.role}</span>
                    </span>
                    <span className="tgrid__client-daily">{c.daily}</span>
                    <ul className="tgrid__client-tags" role="list">
                      {c.work.map((w) => (
                        <li key={w} className="tgrid__client-tag">
                          {w}
                        </li>
                      ))}
                    </ul>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
