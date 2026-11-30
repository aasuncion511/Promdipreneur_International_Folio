import { lazy, Suspense } from 'react'
import { ArrowUpRight } from '@/components/slab'
import type { WorkChapter } from '@/content/schema'
import { booking } from '@/content/site'
import '@/styles/case-study.css'

const QrCheckinDemo = lazy(() => import('./QrCheckinDemo'))

/**
 * One project, told in the six questions every case study answers: the problem, what was built,
 * Allan's role, how the workflow connects, why it matters, and the evidence. Every capture carries
 * its scope label (live page, sample data, illustration), and the notes say what it does not show.
 */
export default function CaseStudy({ chapter }: { chapter: WorkChapter }) {
  const cs = chapter.caseStudy
  const running = chapter.status === 'in-progress'
  return (
    <div className="ppanel ppanel--window">
      <div className="ppanel__bar">
        <span className="ppanel__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ppanel__url">
          <span className="ppanel__url-host">{chapter.code}</span>
          <span className="ppanel__url-path">&nbsp;{chapter.title}</span>
        </span>
      </div>
      <div className="ppanel__scroll" data-lenis-prevent>
        <article className="cs">
          <header className="cs__head">
            <p className="cs__eyebrow">
              <span className="cs__code">{chapter.code}</span> {chapter.kind}
              {chapter.statusNote ? <span className="cs__pill">{chapter.statusNote}</span> : null}
            </p>
            <h2 className="cs__title">{chapter.title}</h2>
            <p className="cs__lede">{chapter.description}</p>
            <ul className="cs__stack" role="list" aria-label="Built with">
              {chapter.stack.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            {cs.links.length ? (
              <div className="cs__links">
                {cs.links.map((link) => (
                  <a key={link.href} className="cs__link" href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </header>

          <div className="cs__grid">
            <section className="cs__block">
              <h3 className="cs__h">
                <span>01</span> The problem
              </h3>
              <p>{cs.problem}</p>
            </section>
            <section className="cs__block">
              <h3 className="cs__h">
                <span>02</span> {running ? 'What it does' : 'What I built'}
              </h3>
              <ul className="cs__list">
                {cs.built.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            <section className="cs__block">
              <h3 className="cs__h">
                <span>03</span> My role
              </h3>
              <ul className="cs__list cs__list--check">
                {cs.role.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="cs__section">
            <h3 className="cs__h">
              <span>04</span> How the workflow connects
            </h3>
            <ol className="cs__flow">
              {cs.flow.map((step, i) => (
                <li key={step.label} data-by={step.by}>
                  <span className="cs__flow-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cs__flow-by">{step.by === 'system' ? 'System' : 'Person'}</span>
                  <b>{step.label}</b>
                  <span>{step.note}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="cs__section">
            <h3 className="cs__h">
              <span>05</span> Why it matters operationally
            </h3>
            <p className="cs__matters">{cs.matters}</p>
          </section>

          {cs.metrics?.length ? (
            <section className="cs__section">
              <h3 className="cs__h">Early numbers</h3>
              <ul className="cs__metrics" role="list">
                {cs.metrics.map((m) => (
                  <li key={m.label}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                    {m.note ? <small>{m.note}</small> : null}
                  </li>
                ))}
              </ul>
              {cs.metricsSource ? <p className="cs__source">{cs.metricsSource}</p> : null}
            </section>
          ) : null}

          {cs.illustration === 'qr-checkin' ? (
            <section className="cs__section">
              <h3 className="cs__h">Try the check-in rules</h3>
              <Suspense fallback={<div className="cs__demo-skeleton" aria-hidden="true" />}>
                <QrCheckinDemo />
              </Suspense>
            </section>
          ) : null}

          <section className="cs__section">
            <h3 className="cs__h">
              <span>06</span> {running ? 'Where it stands' : 'Evidence you can check'}
            </h3>
            {cs.evidence.length ? (
              <ul className="cs__shots" role="list">
                {cs.evidence.map((shot) => (
                  <li key={shot.src} className="cs__shot">
                    <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${shot.alt}`}>
                      <img
                        src={shot.src}
                        srcSet={shot.srcSet}
                        sizes="(min-width: 1100px) 640px, 92vw"
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <span className="cs__scope" data-scope={shot.scope}>
                      {shot.scope}
                    </span>
                    <p>{shot.caption}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            {cs.notes.length ? (
              <ul className="cs__notes" role="list">
                {cs.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
          </section>

          <footer className="cs__foot">
            <p>Want something like this for your business?</p>
            <a className="cs__cta" href={booking.href} target="_blank" rel="noopener noreferrer">
              {booking.label}
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </footer>
        </article>
      </div>
    </div>
  )
}
