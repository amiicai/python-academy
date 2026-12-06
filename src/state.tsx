import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { localStore, today, type State } from './lib/store'
import { supabase, mergeStates, pull, push, type SyncStatus } from './lib/cloud'
type Ctx = { s: State; update: (f: (s: State) => State) => void; session: Session | null; sync: SyncStatus; syncNow: () => void; recovery: boolean; clearRecovery: () => void }
const C = createContext<Ctx>(null as any)
export const useApp = () => useContext(C)
export function Provider({ children, trackTime }: { children: ReactNode; trackTime: boolean }) {
  const [s, setS] = useState<State>(() => localStore.load())
  const update = useCallback((f: (s: State) => State) => setS((prev) => { const n = f(prev); localStore.save(n); return n }), [])
  const track = useRef(trackTime); track.current = trackTime
  const [session, setSession] = useState<Session | null>(null)
  const [recovery, setRecovery] = useState(false) // true when a password-recovery link opened the app
  const clearRecovery = useCallback(() => setRecovery(false), [])
  const [sync, setSync] = useState<SyncStatus>('signed-out')
  const sRef = useRef(s); sRef.current = s
  const dirty = useRef(false)
  const ready = useRef(false) // true only after the first successful pull+merge, so a failed pull can never overwrite the cloud copy
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((e, sess) => {
      setSession(sess)
      if (e === 'PASSWORD_RECOVERY') { setRecovery(true); location.hash = '/settings' }
    })
    return () => sub.subscription.unsubscribe()
  }, [])
  const syncNow = useCallback(async () => {
    if (!session) return
    setSync('syncing')
    try {
      const merged = mergeStates(sRef.current, await pull(session))
      localStore.save(merged); setS(merged); sRef.current = merged
      await push(session, merged); ready.current = true; dirty.current = false; setSync('synced')
    } catch { setSync('error') }
  }, [session])
  useEffect(() => { ready.current = false; if (session) { void syncNow() } else setSync('signed-out') }, [session, syncNow])
  useEffect(() => {
    // Upload changes a few seconds after the last edit; also when the tab is hidden.
    if (!session || !ready.current) return
    dirty.current = true
    const t = setTimeout(async () => { try { await push(session, sRef.current); dirty.current = false; setSync('synced') } catch { setSync('error') } }, 4000)
    return () => clearTimeout(t)
  }, [s, session])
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
  return <C.Provider value={{ s, update, session, sync, syncNow, recovery, clearRecovery }}>{children}</C.Provider>
}
