import { curriculum } from '../data/curriculum'
import { useApp } from '../state'
import { lessonDone } from '../lib/progress'
export default function Path() {
  const { s } = useApp()
  return (
    <div className="page">
      <h1>Learning path</h1>
      <div className="banner" role="note"><strong>Sample content.</strong> Stages 1 to 3 have a few sample lessons. Stages 4 to 8 are outlined but not written yet.</div>
      {curriculum.map((st) => (
        <section className="card" key={st.id}>
          <div className="label">Stage {st.n}</div>
          <h2>{st.title}</h2>
          <p className="muted">{st.summary}</p>
          {st.modules.length === 0 && <p className="muted small">No lessons yet.</p>}
          {st.modules.map((mo) => (
            <div key={mo.id}>
              <div className="label mt">{mo.title}</div>
              {mo.lessons.map((l) => (
                <a className="row link" key={l.id} href={`#/lesson/${l.id}`}>
                  <span><span className={'dot' + (lessonDone(s, l.id) ? ' done' : '')} aria-hidden /> {l.title} <span className="tag">Sample</span></span>
                  <span className="muted small">{lessonDone(s, l.id) ? 'Completed' : `${l.minutes} min`}</span>
                </a>
              ))}
            </div>
          ))}
          <p className="muted small mt">Completion: {st.criteria}</p>
        </section>
      ))}
    </div>
  )
}
