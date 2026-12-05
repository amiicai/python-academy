import { useEffect, useState } from 'react'
import { Provider } from './state'
import Dashboard from './pages/Dashboard'
import Path from './pages/Path'
import LessonPage from './pages/Lesson'
import Workspace from './pages/Workspace'
import Settings from './pages/Settings'

const useHash = () => {
  const [h, setH] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const f = () => { setH(location.hash.slice(1) || '/'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}
const nav = [
  { to: '/', label: 'Home', icon: '⌂' },
  { to: '/path', label: 'Learn', icon: '☰' },
  { to: '/settings', label: 'Settings', icon: '⚙' }
]
export default function App() {
  const hash = useHash()
  const [, a, b] = hash.split('/')
  const learning = a === 'lesson' || a === 'practice'
  let page
  if (a === 'path') page = <Path />
  else if (a === 'lesson') page = <LessonPage id={b} />
  else if (a === 'practice') page = <Workspace id={b} />
  else if (a === 'settings') page = <Settings />
  else page = <Dashboard />
  const active = a === 'path' || a === 'lesson' || a === 'practice' ? '/path' : a === 'settings' ? '/settings' : '/'
  return (
    <Provider trackTime={learning}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <aside className="side" aria-label="Main navigation">
          <div className="brand"><span className="logo">&gt;_</span> Python Academy</div>
          <nav>{nav.map((n) => <a key={n.to} href={`#${n.to}`} className={active === n.to ? 'on' : ''} aria-current={active === n.to ? 'page' : undefined}><span aria-hidden>{n.icon}</span>{n.label}</a>)}</nav>
          <p className="side-note">Version 0.1 · Phase 1 MVP</p>
        </aside>
        <main id="main">{page}</main>
        <nav className="tabs" aria-label="Main navigation">{nav.map((n) => <a key={n.to} href={`#${n.to}`} className={active === n.to ? 'on' : ''} aria-current={active === n.to ? 'page' : undefined}><span aria-hidden>{n.icon}</span>{n.label}</a>)}</nav>
      </div>
    </Provider>
  )
}
