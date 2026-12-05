// Storage adapter. Today: this device (localStorage). Later: swap in a Supabase implementation with the same shape.
export type Attempt = { id: string; exerciseId: string; at: number; passed: boolean; passedTests: number; totalTests: number; hintsUsed: number; code?: string; choice?: number; ms?: number }
export type State = {
  v: 1
  attempts: Attempt[]
  started: Record<string, number>
  completed: Record<string, number>
  drafts: Record<string, string>
  studySeconds: Record<string, number> // key: YYYY-MM-DD (local)
  activity: { at: number; text: string }[]
  settings: { theme: 'dark' | 'light'; dailyTargetMin: number }
}
const KEY = 'pyacademy.v1'
export const emptyState = (): State => ({ v: 1, attempts: [], started: {}, completed: {}, drafts: {}, studySeconds: {}, activity: [], settings: { theme: matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark', dailyTargetMin: 20 } })
export interface Store { load(): State; save(s: State): void }
export const localStore: Store = {
  load() { try { const r = localStorage.getItem(KEY); if (r) return { ...emptyState(), ...JSON.parse(r) } } catch { /* ignore corrupt data */ } return emptyState() },
  save(s) { localStorage.setItem(KEY, JSON.stringify(s)) }
}
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
