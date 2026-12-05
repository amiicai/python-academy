// Runs Python (Pyodide) off the main thread. Classic worker so importScripts works.
declare const loadPyodide: (o: { indexURL: string }) => Promise<any>
const VERSION = '0.26.4'
const BASE = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`
let pyReady: Promise<any> | null = null

function boot() {
  if (!pyReady) {
    pyReady = (async () => {
      importScripts(BASE + 'pyodide.js')
      return await loadPyodide({ indexURL: BASE })
    })()
  }
  return pyReady
}

type Job = { id: number; code: string; stdin?: string; exprs?: string[] }

async function runOnce(py: any, code: string, stdin: string, exprs: string[]) {
  let out = ''
  let err = ''
  const lines = stdin.length ? stdin.split('\n') : []
  let i = 0
  py.setStdout({ batched: (s: string) => { out += s + '\n' } })
  py.setStderr({ batched: (s: string) => { err += s + '\n' } })
  py.setStdin({ stdin: () => (i < lines.length ? lines[i++] : null) })
  const globals = py.globals.get('dict')()
  const results: { expr: string; value?: string; error?: string }[] = []
  let error: string | null = null
  try {
    await py.runPythonAsync(code, { globals })
    for (const expr of exprs) {
      try {
        const v = py.runPython(`repr(${expr})`, { globals })
        results.push({ expr, value: String(v) })
      } catch (e: any) {
        results.push({ expr, error: cleanError(String(e && e.message ? e.message : e)) })
      }
    }
  } catch (e: any) {
    error = cleanError(String(e && e.message ? e.message : e))
  } finally {
    globals.destroy()
  }
  return { stdout: out, stderr: err, error, results }
}

// Keep only the user-code part of the traceback.
function cleanError(msg: string) {
  const lines = msg.split('\n')
  const start = lines.findIndex((l) => l.includes('File "<exec>"'))
  const kept = start >= 0 ? lines.slice(start - 1 >= 0 && lines[start - 1].startsWith('Traceback') ? start - 1 : start) : lines
  return kept.filter((l) => !l.includes('/lib/python') && !l.includes('_pyodide')).join('\n').trim()
}

self.onmessage = async (ev: MessageEvent<Job | { type: 'init' }>) => {
  const msg: any = ev.data
  try {
    if (msg.type === 'init') {
      const t = performance.now()
      await boot()
      ;(self as any).postMessage({ type: 'ready', ms: Math.round(performance.now() - t) })
      return
    }
    const py = await boot()
    const t0 = performance.now()
    const r = await runOnce(py, msg.code, msg.stdin || '', msg.exprs || [])
    ;(self as any).postMessage({ type: 'result', id: msg.id, ms: Math.round(performance.now() - t0), ...r })
  } catch (e: any) {
    ;(self as any).postMessage({ type: 'fatal', id: msg.id, message: String(e && e.message ? e.message : e) })
  }
}
