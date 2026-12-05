import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { findExercise } from '../data/curriculum'
import type { Exercise, TestCase } from '../data/types'
import { useApp } from '../state'
import Editor, { type EditorHandle } from '../components/Editor'
import { getStatus, run, subscribe, warmUp, type RunResult } from '../lib/runner'
import { lessonDone } from '../lib/progress'

type TestOutcome = { t: TestCase; passed: boolean; actual: string }
const norm = (x: string) => x.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').trim()
const STATUS: Record<string, string> = { idle: 'Python not loaded', loading: 'Loading Python…', ready: 'Ready', running: 'Running…', error: 'Python failed to load' }

export default function Workspace({ id }: { id: string }) {
  const found = findExercise(id)
  if (!found) return <div className="page"><h1>Exercise not found</h1><a href="#/path">Back to learning path</a></div>
  return <Inner key={id} ex={found.ex} lessonId={found.lesson.id} lessonTitle={found.lesson.title} />
}

function Inner({ ex, lessonId, lessonTitle }: { ex: Exercise; lessonId: string; lessonTitle: string }) {
  const { s, update } = useApp()
  const st = useSyncExternalStore(subscribe, () => getStatus().status)
  const loadMs = getStatus().loadMs
  const isCode = ex.type === 'code'
  const [code, setCode] = useState(s.drafts[ex.id] ?? ex.starter ?? '')
  const [stdin, setStdin] = useState('')
  const [res, setRes] = useState<RunResult | null>(null)
  const [outcomes, setOutcomes] = useState<TestOutcome[] | null>(null)
  const [hints, setHints] = useState(0)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [choice, setChoice] = useState<number | null>(null)
  const [mcqDone, setMcqDone] = useState<boolean | null>(null)
  const [tab, setTab] = useState<'out' | 'tests'>('out')
  const handle = useRef<EditorHandle | null>(null)
  const passedBefore = s.attempts.some((a) => a.exerciseId === ex.id && a.passed)
  useEffect(() => { if (isCode) warmUp() }, [isCode])

  const record = (passed: boolean, p: number, t: number, extra: object) => update((prev) => {
    const wasDone = lessonDone(prev, lessonId)
    const next = { ...prev, attempts: [...prev.attempts, { id: crypto.randomUUID(), exerciseId: ex.id, at: Date.now(), passed, passedTests: p, totalTests: t, hintsUsed: hints, ...extra }] }
    const activity = [{ at: Date.now(), text: `${passed ? 'Passed' : 'Attempted'}: ${ex.title}` }, ...prev.activity].slice(0, 30)
    const out = { ...next, activity }
    if (!wasDone && lessonDone(out, lessonId)) { out.completed = { ...out.completed, [lessonId]: Date.now() }; out.activity = [{ at: Date.now(), text: `Completed lesson: ${lessonTitle}` }, ...out.activity] }
    return out
  })

  const doRun = async () => {
    setBusy(true); setTab('out'); setRes(null)
    const r = await run(code, { stdin }); setRes(r); setBusy(false)
  }
  const doSubmit = async () => {
    setBusy(true); setTab('tests'); setOutcomes(null)
    const tests = ex.tests || []; const outs: TestOutcome[] = []; let last: RunResult | null = null; let total = 0
    const callTests = tests.filter((t) => t.call)
    if (callTests.length) {
      const r = await run(code, { exprs: callTests.map((t) => t.call!) }); last = r; total += r.ms
      callTests.forEach((t, i) => { const x = r.results[i]; const actual = r.error ? r.error.split('\n').slice(-1)[0] : x?.error ? x.error.split('\n').slice(-1)[0] : x?.value ?? ''; outs.push({ t, actual, passed: !r.error && !!x && x.value !== undefined && norm(x.value) === norm(t.expected) }) })
    }
    for (const t of tests.filter((x) => !x.call)) {
      const r = await run(code, { stdin: t.stdin }); last = r; total += r.ms
      const actual = r.error ? r.error.split('\n').slice(-1)[0] : r.stdout
      outs.push({ t, actual, passed: !r.error && !r.timedOut && norm(r.stdout) === norm(t.expected) })
    }
    outs.sort((a, b) => tests.indexOf(a.t) - tests.indexOf(b.t))
    setOutcomes(outs); setRes(last); setBusy(false)
    const p = outs.filter((o) => o.passed).length
    record(p === outs.length && outs.length > 0, p, outs.length, { code, ms: total })
  }
  const checkMcq = () => {
    if (choice === null) return
    const ok = choice === ex.answer; setMcqDone(ok); record(ok, ok ? 1 : 0, 1, { choice })
  }
  const save = () => { update((p) => ({ ...p, drafts: { ...p.drafts, [ex.id]: code } })); setSaved(true); setTimeout(() => setSaved(false), 1500) }
  const reset = () => { if (code === (ex.starter ?? '') || confirm('Reset to the starting code? Your current code will be replaced.')) { setCode(ex.starter ?? ''); setRes(null); setOutcomes(null) } }
  const allPassed = outcomes && outcomes.length > 0 && outcomes.every((o) => o.passed)

  return (
    <div className="page work">
      <a href={`#/lesson/${lessonId}`} className="muted small">← {lessonTitle}</a>
      <h1>{ex.title} <span className="tag">Sample</span></h1>
      <p className="muted small">{ex.difficulty} · {passedBefore ? 'Passed before' : 'Not passed yet'}</p>
      <section className="card"><h2>Instructions</h2><p className="pre">{ex.prompt}</p></section>

      {isCode ? (
        <>
          <section className="card nopad">
            <div className="toolbar">
              <span className={'status ' + st} role="status" aria-live="polite">{STATUS[st]}{st === 'ready' && loadMs ? ` (loaded in ${(loadMs / 1000).toFixed(1)}s)` : ''}</span>
              <button className="chip" onClick={() => handle.current?.insert('    ')} aria-label="Insert 4 spaces">Tab ⇥</button>
            </div>
            <Editor value={code} onChange={setCode} theme={s.settings.theme} handle={handle} />
            <div className="actions">
              <button className="btn primary" onClick={doRun} disabled={busy}>▶ Run</button>
              <button className="btn accent" onClick={doSubmit} disabled={busy || !(ex.tests || []).length}>Check answer</button>
              <button className="btn" onClick={save}>{saved ? 'Saved ✓' : 'Save'}</button>
              <button className="btn" onClick={reset}>Reset</button>
            </div>
          </section>
          <section className="card">
            <label className="label" htmlFor="stdin">Input (what input() will read, one line per input)</label>
            <textarea id="stdin" rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} placeholder="Leave empty if your code does not use input()" />
          </section>
          <section className="card nopad">
            <div className="tabs2" role="tablist">
              <button role="tab" aria-selected={tab === 'out'} className={tab === 'out' ? 'on' : ''} onClick={() => setTab('out')}>Output</button>
              <button role="tab" aria-selected={tab === 'tests'} className={tab === 'tests' ? 'on' : ''} onClick={() => setTab('tests')}>Tests{outcomes ? ` (${outcomes.filter((o) => o.passed).length}/${outcomes.length})` : ''}</button>
              <button className="chip right" onClick={() => { setRes(null); setOutcomes(null) }}>Clear</button>
            </div>
            {tab === 'out' ? (
              <div className="console" aria-live="polite">
                {busy && <div className="muted">Running…</div>}
                {!busy && !res && <div className="muted">Output appears here. Press Run.</div>}
                {res?.fatal && <pre className="err">{res.fatal}</pre>}
                {res && !res.fatal && <>
                  {res.stdout && <pre data-testid="stdout">{res.stdout}</pre>}
                  {(res.error || res.stderr) && <pre className="err" data-testid="stderr">{res.error || res.stderr}</pre>}
                  {!res.stdout && !res.error && !res.stderr && <div className="muted">Finished with no output.</div>}
                  <div className="muted small">Finished in {res.ms} ms</div></>}
              </div>
            ) : (
              <div className="console">
                {!outcomes && <div className="muted">{busy ? 'Running tests…' : 'Press "Check answer" to run the tests.'}</div>}
                {outcomes?.map((o, i) => (
                  <div className={'test ' + (o.passed ? 'pass' : 'fail')} key={i} data-testid="test">
                    <div><strong>{o.passed ? '✓ Pass' : '✗ Fail'}</strong> {o.t.hidden ? 'Hidden test' : o.t.label}</div>
                    {!o.t.hidden && !o.passed && <div className="cmp"><div><span className="label">Expected</span><pre>{o.t.expected}</pre></div><div><span className="label">Actual</span><pre>{o.actual || '(nothing)'}</pre></div></div>}
                  </div>))}
                {allPassed && <p className="ok">All tests passed. Exercise recorded as passed.</p>}
                {outcomes && !allPassed && <p className="muted">Not yet. Your attempt was recorded. Use a hint or edit and try again.</p>}
              </div>
            )}
          </section>
        </>
      ) : (
        <section className="card">
          <div role="radiogroup" aria-label="Choices">
            {ex.choices!.map((c, i) => (
              <label key={i} className={'choice' + (choice === i ? ' on' : '')}>
                <input type="radio" name="c" checked={choice === i} onChange={() => { setChoice(i); setMcqDone(null) }} /> <span className="pre">{c}</span>
              </label>))}
          </div>
          <button className="btn primary" disabled={choice === null} onClick={checkMcq}>Check answer</button>
          {mcqDone !== null && <p className={mcqDone ? 'ok' : 'err-t'}>{mcqDone ? `Correct. ${ex.explanation ?? ''}` : 'Not quite. Think again, or take a hint, then retry.'}</p>}
        </section>
      )}

      <section className="card">
        <h2>Hints</h2>
        {ex.hints.slice(0, hints).map((h, i) => <p key={i}>💡 {h}</p>)}
        {hints < ex.hints.length ? <button className="btn" onClick={() => setHints(hints + 1)}>Show hint {hints + 1} of {ex.hints.length}</button> : <p className="muted small">No more hints.</p>}
        <p className="muted small mt">Solutions are not shown. Try first, then ask for a hint.</p>
      </section>
    </div>
  )
}
