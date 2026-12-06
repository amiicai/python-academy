import { useApp } from '../../state'
import { summary } from '../../lib/progress'
import type { SectionDef, PageDef } from '../registry'
import { PageHeader, Tile, EmptyState, SampleTag } from '../../shared/ui'

function SectionExtra({ section }: { section: SectionDef }) {
  const { s } = useApp()
  if (section.slug === 'career') {
    return (
      <section className="card">
        <h2>Target directions</h2>
        <div className="chips">
          <span className="chip2">Forward Deployed Engineer</span>
          <span className="chip2">Applied AI Engineer</span>
        </div>
        <p className="small muted" style={{ margin: '8px 0 0' }}>Skills live in one place under Skills and are shared by both directions, not duplicated.</p>
      </section>
    )
  }
  if (section.slug === 'content') {
    return (
      <section className="card">
        <h2>Channels & Brands</h2>
        <div className="row"><div><div className="mid">AMIIC <SampleTag /></div><div className="small muted">Example brand showing the layout, not your real data.</div></div></div>
      </section>
    )
  }
  if (section.slug === 'learning') {
    const m = summary(s)
    return (
      <section className="card">
        <h2>Your learning now</h2>
        <div className="statgrid">
          <div><div className="big">{m.quizAttempts ? `${m.quizCorrect}/${m.quizAttempts}` : '—'}</div><div className="label">Quiz answers</div></div>
          <div><div className="big">{m.lessonsCompleted}/{m.lessonsAvailable}</div><div className="label">Lessons done</div></div>
          <div><div className="big">{Math.round(m.todaySeconds / 60)} min</div><div className="label">Studied today</div></div>
        </div>
      </section>
    )
  }
  return null
}

export function SectionDashboard({ section }: { section: SectionDef }) {
  return (
    <div className="page">
      <PageHeader title={section.title} sub={section.blurb} />
      <SectionExtra section={section} />
      <div className="tiles">
        {section.pages.map(p => (
          <Tile key={p.slug} to={`#/${section.slug}/${p.slug}`} icon={p.icon} title={p.title} blurb={p.blurb}
            badge={section.slug === 'content' && p.slug === 'channels-brands' ? <SampleTag /> : undefined} />
        ))}
      </div>
    </div>
  )
}

function PageSample({ section, page }: { section: SectionDef; page: PageDef }) {
  if (section.slug === 'content' && page.slug === 'channels-brands') {
    return (
      <section className="card">
        <div className="row"><div><div className="mid">AMIIC <SampleTag /></div><div className="small muted">AI education brand. Example entry, not real data.</div></div></div>
      </section>
    )
  }
  if (section.slug === 'career' && page.slug === 'skills') {
    return (
      <section className="card">
        <h2>Skills</h2>
        <div className="chips">
          {['Python', 'SQL', 'Docker', 'Git/GitHub', 'Cloud (AWS)', 'FastAPI', 'React', 'LangGraph'].map(sk => <span key={sk} className="chip2">{sk}</span>)}
        </div>
        <p className="small muted" style={{ margin: '8px 0 0' }}>Tracked once, shared across all career directions. Proficiency levels arrive in Phase 2.</p>
      </section>
    )
  }
  return null
}

export function SectionPage({ section, page }: { section: SectionDef; page: PageDef }) {
  const sample = PageSample({ section, page })
  return (
    <div className="page narrow">
      <PageHeader title={page.title} sub={section.title} />
      {sample ?? null}
      <EmptyState icon={page.icon} title={sample ? 'More coming' : page.title} blurb={page.blurb} />
    </div>
  )
}
