import { useApp } from '../state'
import { summary, fmtTime } from '../lib/progress'
import { curriculum } from '../data/curriculum'
import { lessonDone } from '../lib/progress'

export default function Dashboard() {
  const { s } = useApp()
  const m = summary(s)
  const target = s.settings.dailyTargetMin * 60
  const pct = Math.min(100, Math.round((m.todaySeconds / target) * 100))
  const fresh = m.exercisesAttempted === 0 && m.totalSeconds === 0
  return (
    <div className="page">
      <h1>Welcome back</h1>
      <p className="muted">{fresh ? 'You have not started yet. Everything below is real and starts at zero.' : 'Numbers below come only from what you have actually done on this device.'}</p>
      <div className="banner" role="note"><strong>Sample curriculum.</strong> The lessons are sample content for testing. Your progress is real and is never pre-filled.</div>

      <section className="card hero">
        <div>
          <div className="label">Current stage</div>
          <div className="big">{m.stage ? `Stage ${m.stage.n}: ${m.stage.title}` : 'All sample lessons done'}</div>
          <div className="label mt">Current lesson</div>
          <div className="mid">{m.next ? m.next.title : '-'}</div>
        </div>
        {m.next && <a className="btn primary" href={`#/lesson/${m.next.id}`}>{fresh ? 'Start Learning' : 'Continue Learning'}</a>}
      </section>

      <div className="grid">
        <div className="card"><div className="label">Daily target</div><div className="big">{fmtTime(m.todaySeconds)}<span className="muted small"> / {s.settings.dailyTargetMin}m</span></div><div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: pct + '%' }} /></div></div>
        <div className="card"><div className="label">Learning streak</div><div className="big">{m.streak} <span className="muted small">{m.streak === 1 ? 'day' : 'days'}</span></div></div>
        <div className="card"><div className="label">Total study time</div><div className="big">{fmtTime(m.totalSeconds)}</div></div>
        <div className="card"><div className="label">Completed lessons</div><div className="big">{m.lessonsCompleted}<span className="muted small"> / {m.lessonsAvailable} sample</span></div></div>
        <div className="card"><div className="label">Exercises passed</div><div className="big">{m.exercisesPassed}<span className="muted small"> of {m.exercisesAttempted} attempted</span></div></div>
        <div className="card"><div className="label">Quiz performance</div><div className="big">{m.quizAttempts ? `${m.quizCorrect}/${m.quizAttempts}` : 'No data'}</div><div className="muted small">{m.quizAttempts ? 'correct answers' : 'Answer a multiple-choice question to see this'}</div></div>
      </div>

      <section className="card">
        <h2>Learning path</h2>
        {curriculum.map((st) => {
          const ls = st.modules.flatMap((x) => x.lessons); const done = ls.filter((l) => lessonDone(s, l.id)).length
          return <div className="row" key={st.id}><span>{st.n}. {st.title}</span><span className="muted small">{ls.length ? `${done}/${ls.length} lessons` : 'No lessons yet'}</span></div>
        })}
      </section>

      <div className="grid2">
        <section className="card"><h2>Skills progress</h2><p className="muted">Skill mastery arrives in Phase 2. Nothing is marked mastered without test evidence.</p></section>
        <section className="card"><h2>Upcoming revision</h2><p className="muted">Spaced revision arrives in Phase 2.</p></section>
        <section className="card"><h2>Active projects</h2><p className="muted">Projects arrive in Phase 3.</p></section>
        <section className="card"><h2>Recent activity</h2>
          {s.activity.length === 0 ? <p className="muted">Nothing yet.</p> : s.activity.slice(0, 6).map((a, i) => <div className="row" key={i}><span>{a.text}</span><span className="muted small">{new Date(a.at).toLocaleDateString()}</span></div>)}
        </section>
      </div>
    </div>
  )
}
