import { useApp } from '../state'
import { localStore } from '../lib/store'
export default function Settings() {
  const { s, update } = useApp()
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
        <h2>Your data</h2>
        <p className="muted">Phase 1 stores progress on this device only. It does not sync between phone and computer until the database is connected (Checkpoint E).</p>
        <button className="btn" onClick={exportData}>Export progress (JSON)</button>
        <button className="btn danger" onClick={() => { if (confirm('Erase ALL progress on this device? This cannot be undone.')) { localStorage.removeItem('pyacademy.v1'); location.reload() } }}>Erase progress on this device</button>
      </section>
    </div>
  )
}
