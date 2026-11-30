import { ArrowLeft } from '@/components/slab'
import { useNavigate } from 'react-router-dom'
import type { LegalDoc } from '@/content/legal'

/** One legal page, rendered from src/content/legal.ts. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const navigate = useNavigate()

  return (
    <main className="legal-page" aria-label={doc.title}>
      <div className="legal-page__card">
        <button className="legal-page__back" onClick={() => navigate('/')} aria-label="Back to home">
          <ArrowLeft weight="bold" size={15} aria-hidden="true" />
          Back to home
        </button>

        <h1 className="legal-page__title">{doc.title}</h1>
        <p className="legal-page__updated">Last updated: {doc.updated}</p>

        <div className="legal-page__body">
          <p>{doc.intro}</p>
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
