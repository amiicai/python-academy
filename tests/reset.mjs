// Password-reset E2E against a running build and the real Supabase project.
// Phase 1: node tests/reset.mjs request <email> <pw>   -> creates the account, signs out, requests the recovery email
// Phase 2: node tests/reset.mjs complete <email> <newpw> <recovery-link-from-email>  -> opens the link, sets the new password, verifies sign-in
import puppeteer from 'puppeteer-core'
const URL = process.env.APP_URL || 'http://localhost:4174/'
const [phase, email, pw, link] = process.argv.slice(2)
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] })
const log = []; const ok = (n, c, x = '') => log.push(`${c ? 'PASS' : 'FAIL'} ${n} ${x}`)
const btn = async (p, t) => { const h = await p.evaluateHandle((t) => [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === t), t); await h.asElement().click() }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const stat = (p) => p.$eval('main', (e) => e.innerText)
const p = await b.newPage(); await p.setViewport({ width: 1100, height: 800 }); p.on('pageerror', (e) => log.push('PAGEERROR ' + e.message))

if (phase === 'request') {
  await p.goto(URL + '#/settings', { waitUntil: 'networkidle0' })
  await p.type('#em', email); await p.type('#pw', pw); await btn(p, 'Sign in'); await sleep(3000)
  if (!(await stat(p)).includes('Signed in as ' + email)) { await btn(p, 'Create account'); await sleep(3000) }
  ok('signed in', (await stat(p)).includes('Signed in as ' + email))
  await btn(p, 'Sign out'); await sleep(1500)
  ok('signed out, form back', !!(await p.$('#em')))
  await p.goto(URL + '#/settings', { waitUntil: 'networkidle0' }) // reload so the form is stable before typing
  await p.waitForSelector('#em')
  if (!(await p.$eval('#em', (e) => e.value))) await p.type('#em', email) // field keeps the email after sign-out
  await btn(p, 'Forgot password?'); await sleep(4000)
  const t = await stat(p)
  ok('reset requested, confirmation shown', t.includes('reset link is on its way'), JSON.stringify(t.match(/Optional[\s\S]*?Your data/)?.[0] || t).slice(0, 400))
} else if (phase === 'complete') {
  await p.goto(link, { waitUntil: 'networkidle0' }); await sleep(4000)
  ok('recovery link opens reset form', !!(await p.$('#npw')), (await stat(p)).slice(0, 80).replace(/\n/g, ' | '))
  await p.type('#npw', pw); await btn(p, 'Save new password'); await sleep(4000)
  ok('password updated message', (await stat(p)).includes('Password updated'))
  ok('signed in after reset', (await stat(p)).includes('Signed in as ' + email))
  await btn(p, 'Sign out'); await sleep(1500)
  await p.type('#em', email); await p.type('#pw', pw); await btn(p, 'Sign in'); await sleep(3500)
  ok('sign-in with NEW password works', (await stat(p)).includes('Signed in as ' + email))
}
console.log(log.join('\n')); await b.close()
