import { createClient, type Session } from '@supabase/supabase-js'
import type { State, Attempt } from './store'

// The publishable key is public by design. Data is protected by row level security (each user reads and writes only their own row).
const URL = 'https://xzftclzvyvkxrrcgysxo.supabase.co'
const KEY = 'sb_publishable_t6JDX2uOJOvny4mXltpTBA_jnv17h7d'
export const supabase = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } })

export type SyncStatus = 'signed-out' | 'syncing' | 'synced' | 'error'

// One row per user per app section. Python Academy is the 'learning' section; future
// Life OS sections (personal, business, content, career) get their own rows with the
// same RLS template, so they can never read or break each other's data.
const SECTION = 'learning'

// Merge two progress states without losing anything from either device.
export function mergeStates(local: State, remote: Partial<State> | null): State {
  if (!remote) return local
  const attempts = new Map<string, Attempt>()
  for (const a of [...(remote.attempts || []), ...local.attempts]) attempts.set(a.id, a)
  const minMerge = (a: Record<string, number> = {}, b: Record<string, number> = {}) => {
    const o: Record<string, number> = { ...a }
    for (const [k, v] of Object.entries(b)) o[k] = k in o ? Math.min(o[k], v) : v
    return o
  }
  const maxMerge = (a: Record<string, number> = {}, b: Record<string, number> = {}) => {
    const o: Record<string, number> = { ...a }
    for (const [k, v] of Object.entries(b)) o[k] = k in o ? Math.max(o[k], v) : v
    return o
  }
  const act = new Map<string, { at: number; text: string }>()
  for (const x of [...(remote.activity || []), ...local.activity]) act.set(`${x.at}|${x.text}`, x)
  return {
    ...local,
    attempts: [...attempts.values()].sort((a, b) => a.at - b.at),
    started: minMerge(remote.started, local.started),
    completed: minMerge(remote.completed, local.completed),
    drafts: { ...(remote.drafts || {}), ...local.drafts },
    studySeconds: maxMerge(remote.studySeconds, local.studySeconds),
    activity: [...act.values()].sort((a, b) => b.at - a.at).slice(0, 50),
    settings: local.settings
  }
}

export async function pull(session: Session): Promise<Partial<State> | null> {
  const { data, error } = await supabase.from('user_state').select('data').eq('user_id', session.user.id).eq('section', SECTION).maybeSingle()
  if (error) throw error
  return (data?.data as Partial<State>) ?? null
}
export async function push(session: Session, s: State) {
  const { error } = await supabase.from('user_state').upsert({ user_id: session.user.id, section: SECTION, data: s, updated_at: new Date().toISOString() })
  if (error) throw error
}
// Emails a recovery link that opens the app in password-reset mode.
export async function sendReset(email: string) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname })
}
