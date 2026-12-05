// Main-thread wrapper: owns the worker, enforces the timeout by terminating it.
export type RunResult = {
  stdout: string; stderr: string; error: string | null
  results: { expr: string; value?: string; error?: string }[]
  ms: number; timedOut?: boolean; fatal?: string
}
export type Status = 'idle' | 'loading' | 'ready' | 'running' | 'error'

let worker: Worker | null = null
let seq = 0
let status: Status = 'idle'
let loadMs: number | null = null
const listeners = new Set<() => void>()
const setStatus = (s: Status) => { status = s; listeners.forEach((f) => f()) }
export const getStatus = () => ({ status, loadMs })
export const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }

function spawn() {
  worker?.terminate()
  worker = new Worker(new URL('./py.worker.ts', import.meta.url))
  setStatus('loading')
  worker.addEventListener('message', (e) => {
    if (e.data.type === 'ready') { loadMs = e.data.ms; setStatus('ready') }
  })
  worker.postMessage({ type: 'init' })
}

export function warmUp() { if (!worker) spawn() }

export function run(code: string, opts: { stdin?: string; exprs?: string[]; timeoutMs?: number } = {}): Promise<RunResult> {
  if (!worker) spawn()
  const w = worker!
  const id = ++seq
  const timeoutMs = opts.timeoutMs ?? 8000
  return new Promise((resolve) => {
    let timer: number | undefined
    const onMsg = (e: MessageEvent) => {
      const d = e.data
      if (d.id !== id) return
      w.removeEventListener('message', onMsg)
      clearTimeout(timer)
      if (d.type === 'fatal') { setStatus('error'); resolve({ stdout: '', stderr: '', error: null, results: [], ms: 0, fatal: d.message }); return }
      setStatus('ready')
      resolve(d as RunResult)
    }
    w.addEventListener('message', onMsg)
    // The clock starts once Python is loaded, so a slow first download is not counted as a hang.
    const start = () => {
      setStatus('running')
      w.postMessage({ id, code, stdin: opts.stdin, exprs: opts.exprs })
      timer = window.setTimeout(() => {
        w.removeEventListener('message', onMsg)
        spawn() // kills the stuck worker and starts a fresh one
        resolve({ stdout: '', stderr: '', error: `Stopped: your code ran longer than ${timeoutMs / 1000} seconds (possible infinite loop).`, results: [], ms: timeoutMs, timedOut: true })
      }, timeoutMs)
    }
    if (status === 'ready' || status === 'running') start()
    else {
      const unsub = subscribe(() => { if (status === 'ready') { unsub(); start() } else if (status === 'error') { unsub(); resolve({ stdout: '', stderr: '', error: null, results: [], ms: 0, fatal: 'Python failed to load. Check your connection and try again.' }) } })
    }
  })
}
