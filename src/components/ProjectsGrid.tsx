import { Fragment, useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X, CursorClick } from '@/components/slab'
import { FlowIcon, GlobeIcon } from './ProjectIcons'
import { BarrelPanel } from './ProjectPanels'
import CaseStudy from './CaseStudy'
import { websiteFunnel, type Funnel } from '@/data/funnels'
import { workChapters } from '@/content/work'
import type { WorkChapter } from '@/content/schema'
import { useIsPhone } from '@/hooks/useMediaQuery'

/**
 * Projects, as one viewport in Home's bento language: a glass panel of six
 * cards, each previewing its own body of work with a live inner track, each
 * opening the work itself in a near-fullscreen dialog (see ProjectPanels for
 * the first three; the rest are the sections the long page used to stack).
 *
 * The dialog is a portal at z 8000, under the funnel preview (9000) so the
 * barrel's own "open this page" dialog can still stack on top of it.
 */
type Project = {
  id: string
  index: string
  title: string
  desc: string
  Icon: ComponentType<{ size?: number }>
  eyebrow: string
  Section: ComponentType
  span?: 2
  /** Open Builds style: a small orange kicker above the title. */
  kicker?: string
  /** Real marks of what the work was built in; replaces the icon tile. */
  logos?: string[]
  Preview: ComponentType
  /** Phone filter bucket. */
  cat: Cat
}

type Cat = 'done' | 'running' | 'sites'
const FILTERS: { key: Cat | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'done', label: 'Finished' },
  { key: 'running', label: 'In progress' },
  { key: 'sites', label: 'Pages' },
]

const thumbSrc = (f: Funnel) => `/${f.dir ?? 'funnels'}/thumbs/${f.file.replace('.html', '.jpeg')}`

/** A chapter's own picture (its tile, else its lead), shown in a small browser frame. */
const pictureOf = (c: WorkChapter) => c.tile ?? c.lead ?? null

function framePreview(c: WorkChapter) {
  const pic = pictureOf(c)
  function Preview() {
    if (!pic) return null
    return (
      <span className="bento__media bento__frame" aria-hidden="true">
        <span className="bento__frame-bar">
          <i />
          <i />
          <i />
        </span>
        <img src={pic.src} srcSet={pic.srcSet} sizes="(min-width: 1100px) 22vw, 90vw" alt="" loading="lazy" decoding="async" />
      </span>
    )
  }
  return Preview
}

const caseStudy = (c: WorkChapter) => {
  function Section() {
    return <CaseStudy chapter={c} />
  }
  return Section
}

const marksOf = (c: WorkChapter) => (c.marks?.length ? c.marks.slice(0, 3).map((m) => m.logo) : undefined)

/** The finished projects: one card each, opening the full case study. */
const FINISHED: Project[] = workChapters
  .filter((c) => c.status !== 'in-progress')
  .map((c) => ({
    id: c.id,
    cat: 'done' as const,
    index: c.code,
    title: c.title,
    desc: c.line,
    Icon: FlowIcon,
    logos: marksOf(c),
    eyebrow: c.kind,
    Section: caseStudy(c),
    Preview: framePreview(c),
  }))

/** Work still running: the stack beside the cards. */
const BUILDS: Project[] = workChapters
  .filter((c) => c.status === 'in-progress')
  .map((c) => ({
    id: c.id,
    cat: 'running' as const,
    index: c.code,
    kicker: `${c.code} · ${c.statusNote ?? 'In progress'}`,
    title: c.title,
    desc: c.line,
    Icon: FlowIcon,
    logos: marksOf(c),
    eyebrow: 'In progress',
    Section: caseStudy(c),
    Preview: () => null,
  }))

function PagesPreview() {
  return (
    <div className="bento__media bento__fan" aria-hidden="true">
      {websiteFunnel.slice(0, 3).map((f, i) => (
        <span key={f.file} className="bento__photo bento__photo--page" style={{ ['--i' as string]: i }}>
          <img src={thumbSrc(f)} alt="" loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  )
}

const PAGES: Project = {
  id: 'funnels',
  cat: 'sites',
  index: 'Pages',
  title: 'Pages and sites',
  desc: 'Full-length captures of the live pages behind this work. Spin the reel, open any page.',
  Icon: GlobeIcon,
  eyebrow: 'Pages and sites',
  Section: BarrelPanel,
  span: 2,
  Preview: PagesPreview,
}

const PROJECTS: Project[] = [...FINISHED, PAGES]

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']
const spell = (n: number) => WORDS[n] ?? String(n)

/** The icon tile, or the real marks stacked horizontally in its place. */
function Marks({ p, size = 22 }: { p: Project; size?: number }) {
  if (!p.logos?.length) {
    return (
      <span className="bento__icon">
        <p.Icon size={size} />
      </span>
    )
  }
  return (
    <span className="bento__logos" aria-hidden="true">
      {p.logos.map((src) => (
        <span key={src} className="bento__logo">
          <img src={src} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

/* ---------- Dialog ----------
   A backdrop, a close button in the corner, and the work. No panel, no
   header: each Section brings its own window (or, for the strip, none). */
function ProjectModal({ project, onClose, children }: { project: Project; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Close">
        <X size={18} weight="bold" />
      </button>
      <div className="pmodal__stage">{children}</div>
    </div>,
    document.body,
  )
}

/* ---------- The page ---------- */

export default function ProjectsGrid() {
  const [open, setOpen] = useState<Project | null>(null)
  const phone = useIsPhone()
  const [cat, setCat] = useState<Cat | 'all'>('all')
  const keep = (p: Project) => !phone || cat === 'all' || p.cat === cat
  const projects = PROJECTS.filter(keep)
  const builds = BUILDS.filter(keep)
  const triggerRef = useRef<HTMLElement | null>(null)

  const show = useCallback((p: Project, el: HTMLElement) => {
    triggerRef.current = el
    setOpen(p)
  }, [])
  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  const stack = builds.length > 0 ? (
    <div className="bento__stack">

        {builds.map((b) => (

          <button

            key={b.id}

            type="button"

            className="bento__card bento__card--btn bento__card--build"

            onClick={(e) => show(b, e.currentTarget)}

            aria-haspopup="dialog"

          >

            <span className="bento__build-plate">

              {b.logos?.length ? <img src={b.logos[0]} alt="" width={22} height={22} /> : <b.Icon />}

            </span>

            <span className="bento__build-text">

              <span className="bento__kicker">{b.kicker}</span>

              <span className="bento__build-title">{b.title}</span>

              <span className="bento__build-desc">{b.desc}</span>

            </span>

            <span className="bento__build-arrow">

              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />

            </span>

          </button>

        ))}

      </div>
  ) : null

  return (
    <section className="pgrid" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">
          {spell(FINISHED.length)} systems shipped. {spell(BUILDS.length)} more in progress.
        </h1>
        <p className="pgrid__lede">Each one starts with a business problem I know from the inside. Open a card for the workflow, my role and the evidence you can check.</p>
      </header>

      {phone && (
        <div className="pfilter" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className="pfilter__btn"
              aria-pressed={cat === f.key}
              onClick={() => setCat(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="home__glass pgrid__glass">
        {/* Hung on the sheet's top edge so it reads as a tag on the container,
            not a seventh card. aria-hidden: the lede already says it. */}
        <span className="pgrid__hint" aria-hidden="true">
          <CursorClick size={14} weight="duotone" />
          Click a card to open it
        </span>
        <div className="bento bento--projects">
          {projects.map((p) => (
            <Fragment key={p.id}>
            <button
              type="button"
              className={`bento__card bento__card--btn${p.span === 2 ? ' bento__card--wide' : ''}`}
              data-id={p.id}
              onClick={(e) => show(p, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className="bento__head">
                <Marks p={p} />
                <span className="bento__title">{p.title}</span>
                <span className="bento__desc">{p.desc}</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
              </span>
              <p.Preview />
            </button>
            {p.id === FINISHED[2]?.id && stack}
            </Fragment>
          ))}
          {!projects.some((p) => p.id === FINISHED[2]?.id) && stack}
        </div>
      </div>

      {open && (
        <ProjectModal project={open} onClose={close}>
          <open.Section />
        </ProjectModal>
      )}
    </section>
  )
}
