import { useEffect, useState } from 'react'
import { Provider } from './state'
import Dashboard from './pages/Dashboard'
import Path from './pages/Path'
import LessonPage from './pages/Lesson'
import Workspace from './pages/Workspace'
import Settings from './pages/Settings'
import { SECTIONS, SECTION_MAP, pageOf } from './modules/registry'
import { MasterDashboard } from './modules/dashboard/MasterDashboard'
import { Today } from './modules/today/Today'
import { SectionDashboard, SectionPage } from './modules/section/SectionPages'
import { PageHeader, EmptyState } from './shared/ui'
import {
  LayoutDashboard, CalendarCheck, Menu, X, Settings as SettingsIcon, CalendarDays,
  PanelLeftClose, PanelLeftOpen, User, Wallet, Layers,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const useHash = () => {
  const [h, setH] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const f = () => { setH(location.hash.slice(1) || '/'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}

const LEARNING_ROUTES = ['path', 'lesson', 'practice']

function activeKey(a: string): string {
  if (!a) return 'home'
  if (LEARNING_ROUTES.includes(a)) return 'learning'
  if (SECTION_MAP[a]) return a
  return a
}

function CalendarPage() {
  return (
    <div className="page narrow">
      <PageHeader title="Calendar" sub="Schedule" />
      <EmptyState icon={CalendarDays} title="Calendar" blurb="Events and schedule across all six sections in one view." />
    </div>
  )
}

export default function App() {
  const hash = useHash()
  const [more, setMore] = useState(false)
  const [mini, setMini] = useState(() => localStorage.getItem('lifeos.nav.mini') === '1')
  const [, a, b] = hash.split('/')
  const learning = a === 'lesson' || a === 'practice'

  useEffect(() => { setMore(false) }, [hash])
  const toggleMini = () => setMini(m => { localStorage.setItem('lifeos.nav.mini', m ? '0' : '1'); return !m })

  let page
  if (a === 'path') page = <Path />
  else if (a === 'lesson' && b) page = <LessonPage id={b} />
  else if (a === 'practice' && b) page = <Workspace id={b} />
  else if (a === 'settings') page = <Settings />
  else if (a === 'today') page = <Today />
  else if (a === 'calendar') page = <CalendarPage />
  else if (SECTION_MAP[a]) {
    const section = SECTION_MAP[a]
    if (!b) page = <SectionDashboard section={section} />
    else if (a === 'learning' && b === 'python-academy') page = <Dashboard />
    else {
      const pd = pageOf(section, b)
      page = pd ? <SectionPage section={section} page={pd} /> : <SectionDashboard section={section} />
    }
  } else page = <MasterDashboard />

  const key = activeKey(a)

  const sideItems: { key: string; to: string; label: string; icon: LucideIcon }[] = [
    { key: 'home', to: '/', label: 'Master Dashboard', icon: LayoutDashboard },
    { key: 'today', to: '/today', label: 'Today', icon: CalendarCheck },
    ...SECTIONS.map(s => ({ key: s.slug, to: '/' + s.slug, label: s.title, icon: s.icon })),
    { key: 'settings', to: '/settings', label: 'Settings', icon: SettingsIcon },
  ]
  const moreItems = [
    ...SECTIONS.filter(s => ['content', 'business', 'career', 'learning'].includes(s.slug)).map(s => ({ key: s.slug, to: '/' + s.slug, label: s.title, icon: s.icon })),
    { key: 'calendar', to: '/calendar', label: 'Calendar', icon: CalendarDays },
    { key: 'settings', to: '/settings', label: 'Settings', icon: SettingsIcon },
  ]
  const moreActive = moreItems.some(m => m.key === key)

  return (
    <Provider trackTime={learning}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <aside className={'side' + (mini ? ' mini' : '')} aria-label="Main navigation">
          <div className="brandrow">
            <div className="brand"><Layers size={20} aria-hidden className="logo" /> <span className="lbl">Life OS</span></div>
            <button className="collapse" onClick={toggleMini} aria-label={mini ? 'Expand sidebar' : 'Collapse sidebar'}>
              {mini ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
            </button>
          </div>
          <nav>
            {sideItems.map(it => (
              <a key={it.key} href={'#' + it.to} className={key === it.key ? 'on' : ''} aria-current={key === it.key ? 'page' : undefined}>
                <it.icon size={20} aria-hidden /><span className="lbl">{it.label}</span>
              </a>
            ))}
          </nav>
          <p className="side-note lbl">Life OS Phase 1 · Python Academy lives in Learning.</p>
        </aside>
        <main id="main">{page}</main>
        <nav className="tabs" aria-label="Main navigation">
          <a href="#/" className={key === 'home' ? 'on' : ''} aria-current={key === 'home' ? 'page' : undefined}><LayoutDashboard size={22} aria-hidden />Home</a>
          <a href="#/today" className={key === 'today' ? 'on' : ''} aria-current={key === 'today' ? 'page' : undefined}><CalendarCheck size={22} aria-hidden />Today</a>
          <a href="#/personal" className={key === 'personal' ? 'on' : ''} aria-current={key === 'personal' ? 'page' : undefined}><User size={22} aria-hidden />Personal</a>
          <a href="#/finance" className={key === 'finance' ? 'on' : ''} aria-current={key === 'finance' ? 'page' : undefined}><Wallet size={22} aria-hidden />Finance</a>
          <button className={more || moreActive ? 'on' : ''} onClick={() => setMore(true)} aria-label="More sections" aria-expanded={more}><Menu size={22} aria-hidden />More</button>
        </nav>
        {more && (
          <>
            <div className="sheet-bg" onClick={() => setMore(false)} />
            <div className="sheet" role="dialog" aria-label="More sections">
              <div className="sheethead">
                <div className="mid">More</div>
                <button className="sheetx" onClick={() => setMore(false)} aria-label="Close"><X size={20} aria-hidden /></button>
              </div>
              <div className="sheetgrid">
                {moreItems.map(it => (
                  <a key={it.key} href={'#' + it.to} className={key === it.key ? 'on' : ''}>
                    <it.icon size={20} aria-hidden /><span>{it.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Provider>
  )
}
