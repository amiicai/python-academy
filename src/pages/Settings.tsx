import { useState } from 'react'
import { useApp } from '../state'
import { supabase, sendReset } from '../lib/cloud'
import { localStore } from '../lib/store'
export default function Settings() {
  const { s, update, session, sync, syncNow, recovery, clearRecovery } = useApp()
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [npw, setNpw] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const auth = async (mode: 'in' | 'up') => {
    setBusy(true); setMsg('')
    const r = mode === 'in' ? await supabase.auth.signInWithPassword({ email, password: pw }) : await supabase.auth.signUp({ email, password: pw })
    if (r.error) setMsg(r.error.message)
    else if (mode === 'up' && !r.data.session) setMsg('Account created, but it needs email confirmation before you can sign in.')
    setBusy(false); if (!r.error) setPw('')
  }
  const saveNewPw = async () => {
    setBusy(true); setMsg('')
    const r = await supabase.auth.updateUser({ password: npw })
    if (r.error) setMsg(r.error.message)
    else { setMsg('Password updated. You are signed in with your new password.'); setNpw(''); clearRecovery() }
    setBusy(false)
  }
  const forgot = async () => {
    if (!email) { setMsg('Enter your email above first, then tap Forgot password.'); return }
    setBusy(true); setMsg('')
    const r = await sendReset(email)
    setMsg(r.error ? r.error.message : 'If that email has an account, a reset link is on its way. Open it on this device.')
    setBusy(false)
  }
  const exportData = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a'); a.href = url; a.download = 'python-academy-progress.json'; a.click(); URL.revokeObjectURL(url)
  }
  return (
    <div className="page narrow">
      <h1>Settings</h1>
      <section className="card">
        <h2>Theme</h2>
        <div className="seg" role="group" aria-label="Theme">
          {(['dark', 'light'] as const).map((t) => <button key={t} className={s.settings.theme === t ? 'on' : ''} aria-pressed={s.settings.theme === t} onClick={() => update((p) => ({ ...p, settings: { ...p.settings, theme: t } }))}>{t === 'dark' ? 'Dark' : 'Light'}</button>)}
        </div>
      </section>
      <section className="card">
        <h2>Daily learning target</h2>
        <label className="muted small" htmlFor="tgt">Minutes per day</label>
        <input id="tgt" type="number" min={5} max={240} value={s.settings.dailyTargetMin} onChange={(e) => update((p) => ({ ...p, settings: { ...p.settings, dailyTargetMin: Math.max(5, Math.min(240, +e.target.value || 20)) } }))} />
      </section>
      <section className="card">
        <h2>Account and sync</h2>
        {recovery ? (
          <form className="auth-form" onSubmit={(e) => { e.preventDefault(); void saveNewPw() }}>
            <p className="muted">Reset link confirmed. Choose a new password for your account.</p>
            <label className="muted small" htmlFor="npw">New password</label>
            <input id="npw" type="password" autoComplete="new-password" minLength={8} required value={npw} onChange={(e) => setNpw(e.target.value)} />
            <button className="btn" type="submit" disabled={busy}>Save new password</button>
            {msg && <p role="alert" className="muted">{msg}</p>}
          </form>
        ) : session ? (
          <>
            <p className="muted">Signed in as {session.user.email}. Sync: {sync === 'synced' ? 'up to date' : sync === 'syncing' ? 'syncing...' : sync === 'error' ? 'could not sync (will retry, your progress is safe on this device)' : 'off'}.</p>
            {msg && <p role="status" className="muted">{msg}</p>}
            <button className="btn" onClick={syncNow}>Sync now</button>
            <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button>
          </>
        ) : (
          <form className="auth-form" onSubmit={(e) => { e.preventDefault(); void auth('in') }}>
            <p className="muted">Optional. Without an account, progress stays on this device only.</p>
            <label className="muted small" htmlFor="em">Email</label>
            <input id="em" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <label className="muted small" htmlFor="pw">Password</label>
            <input id="pw" type="password" autoComplete="current-password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} />
            <button className="btn" type="submit" disabled={busy}>Sign in</button>
            <button className="btn" type="button" disabled={busy} onClick={() => void auth('up')}>Create account</button>
            <button className="btn" type="button" disabled={busy} onClick={() => void forgot()}>Forgot password?</button>
            {msg && <p role="alert" className="muted">{msg}</p>}
          </form>
        )}
      </section>
      <section className="card">
        <h2>Your data</h2>
        <p className="muted">Progress is saved on this device. Sign in below to also sync it between your phone and computer.</p>
        <button className="btn" onClick={exportData}>Export progress (JSON)</button>
        <button className="btn danger" onClick={() => { if (confirm('Erase ALL progress on this device? This cannot be undone.')) { localStorage.removeItem('pyacademy.v1'); location.reload() } }}>Erase progress on this device</button>
        {session && <p className="muted small">You are signed in, so erased progress comes back from your account on the next sync. Sign out first to erase only this device.</p>}
      </section>
    </div>
  )
}
