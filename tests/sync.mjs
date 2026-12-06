// Two-device sync test against a running build. Uses a throwaway account.
import puppeteer from 'puppeteer-core'
const URL = process.env.APP_URL || 'http://localhost:4174/'
// Sign-ups are disabled in the Supabase project. Pass SYNC_EMAIL/SYNC_PW for an
// existing throwaway account; without them the test self-creates one (fails while sign-ups are off).
const email = process.env.SYNC_EMAIL || `pa-test-${Date.now()}@example.com`, pw = process.env.SYNC_PW || 'TestPass-' + Math.random().toString(36).slice(2, 10)
const canSignup = !process.env.SYNC_EMAIL
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] })
const log = []; const ok = (n, c, x = '') => log.push(`${c ? 'PASS' : 'FAIL'} ${n} ${x}`)
const dev = async () => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 1100, height: 800 }); p.on('pageerror', (e) => log.push('PAGEERROR ' + e.message)); return p }
const btn = async (p, t) => { const h = await p.evaluateHandle((t) => [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === t), t); await h.asElement().click() }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const stat = (p) => p.$eval('main', (e) => e.innerText)
// Device A: create account, make progress
const A = await dev(); await A.goto(URL + '#/settings', { waitUntil: 'networkidle0' })
ok('signed-out shows form', !!(await A.$('#em')))
await A.type('#em', email); await A.type('#pw', pw); await btn(A, canSignup ? 'Create account' : 'Sign in'); await sleep(3000)
ok('A signed in', (await stat(A)).includes('Signed in as ' + email))
if (!(await stat(A)).includes('Signed in as ' + email)) { console.log(log.join('\n')); process.exit(1) }
await A.goto(URL + '#/practice/x-order'); await A.waitForSelector('.choice'); await A.click('.choice:nth-child(2)'); await btn(A, 'Check answer'); await A.waitForSelector('.ok')
await sleep(6000)
await A.goto(URL + '#/settings'); await sleep(500)
ok('A sync up to date', (await stat(A)).includes('up to date'), (await stat(A)).match(/Sync: [^.]*/)?.[0])
// Device B: fresh browser context, sign in, expect the quiz attempt
const B = await dev(); await B.goto(URL + '#/settings', { waitUntil: 'networkidle0' })
await B.type('#em', email); await B.type('#pw', pw); await btn(B, 'Sign in'); await sleep(4000)
await B.goto(URL + '#/'); await B.reload({ waitUntil: 'networkidle0' }); await sleep(3000)
const t = await stat(B)
ok('B sees A progress after sign-in (1/1 quiz)', t.includes('1/1'), t.match(/\d+\/\d+/)?.[0])
// Wrong password rejected
const C = await dev(); await C.goto(URL + '#/settings', { waitUntil: 'networkidle0' })
await C.type('#em', email); await C.type('#pw', 'wrong-password-123'); await btn(C, 'Sign in'); await sleep(2500)
ok('wrong password shows error, stays signed out', !!(await C.$('[role=alert]')) && !!(await C.$('#em')))
// Sign out keeps local progress on B
await B.goto(URL + '#/settings'); await btn(B, 'Sign out'); await sleep(1500)
await B.goto(URL + '#/'); await B.reload({ waitUntil: 'networkidle0' })
ok('after sign-out local progress still there', (await stat(B)).includes('1/1'))
// Sign in again on B: re-merge must not duplicate attempts
await B.goto(URL + '#/settings'); await B.type('#em', email); await B.type('#pw', pw); await btn(B, 'Sign in'); await sleep(4000)
await B.goto(URL + '#/'); await B.reload({ waitUntil: 'networkidle0' }); await sleep(3000)
const t2 = await stat(B)
ok('second sign-in: still exactly 1/1, no duplicate attempts', t2.includes('1/1') && !t2.includes('2/1'), t2.match(/\d+\/\d+/)?.[0])
console.log(email); console.log(log.join('\n')); await b.close()
