import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

export function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="phead">
      <h1>{title}</h1>
      {sub && <p className="muted" style={{ margin: '2px 0 0' }}>{sub}</p>}
    </div>
  )
}

export function SampleTag() {
  return <span className="tag" title="Example content, not your real data">Sample</span>
}

export function EmptyState({ icon: Icon, title, blurb, children }: { icon: LucideIcon; title: string; blurb?: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <div className="eicon"><Icon size={26} aria-hidden /></div>
      <div className="mid">{title}</div>
      {blurb && <p className="muted small" style={{ margin: '6px 0 0' }}>{blurb}</p>}
      <div className="small muted" style={{ marginTop: 10 }}>Structure is ready. Data and actions arrive in Phase 2.</div>
      {children}
    </div>
  )
}

export function Tile({ to, icon: Icon, title, blurb, badge }: { to: string; icon: LucideIcon; title: string; blurb?: string; badge?: ReactNode }) {
  return (
    <a className="tile" href={to}>
      <span className="ticon"><Icon size={20} aria-hidden /></span>
      <span className="tbody">
        <span className="ttitle">{title} {badge}</span>
        {blurb && <span className="tblurb">{blurb}</span>}
      </span>
      <ChevronRight size={18} aria-hidden className="tarrow" />
    </a>
  )
}

export function Widget({ icon: Icon, title, to, children }: { icon: LucideIcon; title: string; to?: string; children: ReactNode }) {
  return (
    <section className="card widget">
      <div className="whead">
        <Icon size={18} aria-hidden className="wicon" />
        <h2>{title}</h2>
        {to && <a className="wlink small" href={to}>Open</a>}
      </div>
      {children}
    </section>
  )
}

export function EmptyLine({ children }: { children: ReactNode }) {
  return <div className="emptyline small muted">{children}</div>
}
