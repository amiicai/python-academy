import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { localStore, today, type State } from './lib/store'
type Ctx = { s: State; update: (f: (s: State) => State) => void }
const C = createContext<Ctx>(null as any)
export const useApp = () => useContext(C)
export function Provider({ children, trackTime }: { children: ReactNode; trackTime: boolean }) {
  const [s, setS] = useState<State>(() => localStore.load())
  const update = useCallback((f: (s: State) => State) => setS((prev) => { const n = f(prev); localStore.save(n); return n }), [])
  const track = useRef(trackTime); track.current = trackTime
  useEffect(() => {
    document.documentElement.dataset.theme = s.settings.theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', s.settings.theme === 'dark' ? '#0f172a' : '#ffffff')
  }, [s.settings.theme])
  useEffect(() => {
    // Study time = seconds the tab was visible while on a lesson or exercise page.
    const t = setInterval(() => {
      if (track.current && document.visibilityState === 'visible') update((p) => ({ ...p, studySeconds: { ...p.studySeconds, [today()]: (p.studySeconds[today()] || 0) + 5 } }))
    }, 5000)
    return () => clearInterval(t)
  }, [update])
  return <C.Provider value={{ s, update }}>{children}</C.Provider>
}
