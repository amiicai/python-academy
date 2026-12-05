import { useEffect } from 'react'
import { allLessons } from '../data/curriculum'
import { useApp } from '../state'
import { lessonDone, exercisesPassed } from '../lib/progress'
export default function LessonPage({ id }: { id: string }) {
  const { s, update } = useApp()
  const l = allLessons.find((x) => x.id === id)
  useEffect(() => { if (l && !s.started[l.id]) update((p) => ({ ...p, started: { ...p.started, [l.id]: Date.now() } })) }, [l?.id])
  if (!l) return <div className="page"><h1>Lesson not found</h1><a href="#/path">Back to learning path</a></div>
  const passed = exercisesPassed(s)
  return (
    <div className="page narrow">
      <a href="#/path" className="muted small">← Learning path</a>
      <h1>{l.title} <span className="tag">Sample</span></h1>
      <p className="muted small">{l.minutes} min · {lessonDone(s, l.id) ? 'Completed' : 'Not completed'}</p>
      <section className="card"><h2>Objectives</h2><ul>{l.objectives.map((o) => <li key={o}>{o}</li>)}</ul></section>
      <section className="card prose">
        {l.content.map((b, i) => b.t === 'code' ? <pre key={i}><code>{b.text}</code></pre> : b.t === 'h' ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>)}
      </section>
      <section className="card"><h2>Exercises</h2>
        {l.exercises.map((e) => (
          <a className="row link" key={e.id} href={`#/practice/${e.id}`}>
            <span><span className={'dot' + (passed.has(e.id) ? ' done' : '')} aria-hidden /> {e.title}</span>
            <span className="muted small">{e.difficulty} · {e.type === 'code' ? 'Code' : e.type === 'mcq' ? 'Multiple choice' : 'Predict output'}{passed.has(e.id) ? ' · Passed' : ''}</span>
          </a>))}
        <p className="muted small mt">A lesson is completed when all of its exercises are passed.</p>
      </section>
    </div>
  )
}
