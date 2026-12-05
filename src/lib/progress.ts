import { allLessons, curriculum } from '../data/curriculum'
import type { State } from './store'
import { today } from './store'

export const exercisesPassed = (s: State) => new Set(s.attempts.filter((a) => a.passed).map((a) => a.exerciseId))
export function lessonDone(s: State, lessonId: string) {
  const l = allLessons.find((x) => x.id === lessonId); if (!l) return false
  const p = exercisesPassed(s); return l.exercises.length > 0 && l.exercises.every((e) => p.has(e.id))
}
export function streak(s: State) {
  const days = new Set(Object.entries(s.studySeconds).filter(([, v]) => v >= 30).map(([k]) => k))
  for (const a of s.attempts) days.add(today(new Date(a.at)))
  let n = 0; const d = new Date()
  if (!days.has(today(d))) d.setDate(d.getDate() - 1)
  while (days.has(today(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}
export function summary(s: State) {
  const passed = exercisesPassed(s)
  const done = allLessons.filter((l) => lessonDone(s, l.id))
  const started = allLessons.filter((l) => s.started[l.id] || l.exercises.some((e) => s.attempts.some((a) => a.exerciseId === e.id)))
  const mcq = s.attempts.filter((a) => allLessons.some((l) => l.exercises.some((e) => e.id === a.exerciseId && e.type !== 'code')))
  const totalSeconds = Object.values(s.studySeconds).reduce((a, b) => a + b, 0)
  const next = allLessons.find((l) => !lessonDone(s, l.id))
  const stage = next ? curriculum.find((st) => st.id === next.stageId) : undefined
  return {
    lessonsCompleted: done.length, lessonsStarted: started.length, lessonsAvailable: allLessons.length,
    exercisesPassed: passed.size, exercisesAttempted: new Set(s.attempts.map((a) => a.exerciseId)).size,
    quizAttempts: mcq.length, quizCorrect: mcq.filter((a) => a.passed).length,
    totalSeconds, todaySeconds: s.studySeconds[today()] || 0, streak: streak(s), next, stage,
    codingAttempts: s.attempts.filter((a) => a.code !== undefined).length
  }
}
export const fmtTime = (sec: number) => sec < 60 ? `${Math.round(sec)}s` : sec < 3600 ? `${Math.floor(sec / 60)}m` : `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`
