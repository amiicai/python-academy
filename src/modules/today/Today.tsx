import { useApp } from '../../state'
import { summary } from '../../lib/progress'
import { PageHeader, EmptyLine, SampleTag } from '../../shared/ui'
import { CheckCircle2 } from 'lucide-react'

const fmt = (at: number) => new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export function Today() {
  const { s } = useApp()
  const m = summary(s)
  const target = s.settings.dailyTargetMin * 60
  const pct = Math.min(100, Math.round((m.todaySeconds / target) * 100))
  const recent = s.activity.slice(0, 5)
  const dateStr = new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="page">
      <PageHeader title="Today" sub={dateStr} />

      <section className="card">
        <div className="whead"><CheckCircle2 size={18} aria-hidden className="wicon" /><h2>Study today</h2></div>
        <div className="big">{Math.round(m.todaySeconds / 60)} / {s.settings.dailyTargetMin} min</div>
        <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: pct + '%' }} /></div>
        <a className="btn primary" style={{ marginTop: 10 }} href="#/learning/python-academy">Open Python Academy</a>
      </section>

      <section className="card">
        <h2>Recent activity</h2>
        {recent.length === 0
          ? <EmptyLine>No activity yet. Start a lesson in Python Academy.</EmptyLine>
          : recent.map((a, i) => (
            <div key={i} className="row"><div><div>{a.text}</div><div className="small muted">{fmt(a.at)}</div></div></div>
          ))}
      </section>

      <div className="wgrid">
        <section className="card widget"><h2>Tasks</h2><EmptyLine>No tasks for today. Task planning arrives in Phase 2.</EmptyLine></section>
        <section className="card widget"><h2>Habits</h2><EmptyLine>Habit tracking arrives in Phase 2.</EmptyLine></section>
        <section className="card widget"><h2>Muslim Daily</h2><EmptyLine>Prayer and reflection tracking arrives in Phase 2, starting in Personal.</EmptyLine></section>
        <section className="card widget"><h2>Calendar Events</h2><EmptyLine>No events today. Calendar integration arrives in Phase 2.</EmptyLine></section>
        <section className="card widget"><h2>Content Deadlines <SampleTag /></h2><EmptyLine>Example: AMIIC video due Thursday. Not real data.</EmptyLine></section>
        <section className="card widget"><h2>Reminders</h2><EmptyLine>No reminders set.</EmptyLine></section>
      </div>
    </div>
  )
}
