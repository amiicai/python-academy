import { useApp } from '../../state'
import { summary } from '../../lib/progress'
import { SECTIONS } from '../registry'
import { Widget, EmptyLine, PageHeader, SampleTag } from '../../shared/ui'
import {
  LayoutDashboard, Star, ListTodo, CalendarDays, Target, Wallet, Clapperboard, Briefcase,
  Compass, GraduationCap, ClipboardCheck,
} from 'lucide-react'

export function MasterDashboard() {
  const { s } = useApp()
  const m = summary(s)

  return (
    <div className="page">
      <PageHeader title="Master Dashboard" sub="One view across your whole Life OS." />

      <Widget icon={LayoutDashboard} title="Overall Life Overview">
        <div className="lifegrid">
          {SECTIONS.map(sec => (
            <a key={sec.slug} className="lifecell" href={'#/' + sec.slug}>
              <sec.icon size={16} aria-hidden />
              <span>{sec.title}</span>
              <span className="small muted">{sec.pages.length} areas</span>
            </a>
          ))}
        </div>
      </Widget>

      <div className="wgrid">
        <Widget icon={Star} title="Today's Priorities" to="#/today">
          <EmptyLine>No priorities set yet. Open Today to plan the day.</EmptyLine>
        </Widget>
        <Widget icon={ListTodo} title="Upcoming Tasks" to="#/today">
          <EmptyLine>No tasks yet. Task tracking arrives in Phase 2.</EmptyLine>
        </Widget>
        <Widget icon={CalendarDays} title="Calendar & Upcoming Events" to="#/calendar">
          <EmptyLine>No events yet. Calendar integration arrives in Phase 2.</EmptyLine>
        </Widget>
        <Widget icon={Target} title="Goals & Milestones" to="#/personal">
          <EmptyLine>No goals recorded yet.</EmptyLine>
        </Widget>
        <Widget icon={Wallet} title="Personal Finance Summary" to="#/finance">
          <EmptyLine>No accounts connected yet. Finance data arrives in Phase 2.</EmptyLine>
        </Widget>
        <Widget icon={Clapperboard} title="Content Production Overview" to="#/content">
          <div className="row">
            <div><div className="mid">AMIIC <SampleTag /></div><div className="small muted">Example brand, not real data</div></div>
            <div className="small muted">0 scheduled</div>
          </div>
        </Widget>
        <Widget icon={Briefcase} title="Business Overview" to="#/business">
          <EmptyLine>No clients, deals, or projects yet.</EmptyLine>
        </Widget>
        <Widget icon={Compass} title="Career Development Progress" to="#/career">
          <div className="chips">
            <span className="chip2">Forward Deployed Engineer</span>
            <span className="chip2">Applied AI Engineer</span>
          </div>
          <EmptyLine>Target directions set. Progress tracking arrives in Phase 2.</EmptyLine>
        </Widget>
        <Widget icon={GraduationCap} title="Learning Progress" to="#/learning">
          <div className="statgrid">
            <div><div className="big">{m.quizAttempts ? `${m.quizCorrect}/${m.quizAttempts}` : '—'}</div><div className="label">Quiz answers</div></div>
            <div><div className="big">{m.lessonsCompleted}/{m.lessonsAvailable}</div><div className="label">Lessons done</div></div>
            <div><div className="big">{Math.round(m.todaySeconds / 60)} min</div><div className="label">Studied today</div></div>
          </div>
          <a className="btn primary" style={{ marginTop: 10 }} href="#/learning/python-academy">Continue learning</a>
        </Widget>
        <Widget icon={ClipboardCheck} title="Weekly Review">
          <EmptyLine>Your first weekly review arrives in Phase 2.</EmptyLine>
        </Widget>
      </div>
    </div>
  )
}
