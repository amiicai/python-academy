import puppeteer from 'puppeteer-core'
import { readFileSync } from 'fs'
const BASE = process.env.APP_URL || 'http://localhost:4174/'
const log = []
const ok = (n, c, extra = '') => log.push(`${c ? 'PASS' : 'FAIL'} ${n} ${extra}`)

// Build the route list from the registry source so the test always matches the config.
const reg = readFileSync(new URL('../src/modules/registry.ts', import.meta.url), 'utf8')
const sections = [...reg.matchAll(/slug: '([a-z-]+)', title: '(Personal|Finance|Content|Business|Career|Learning)'/g)].map(m => m[1])
const routes = ['/', '/today', '/calendar', '/settings']
const pageBlocks = [...reg.matchAll(/pages: \[([\s\S]*?)\n    \]/g)].map(m => m[1])
const pageSlugs = pageBlocks.map(b => [...b.matchAll(/slug: '([a-z-]+)'/g)].map(m => m[1]))
sections.forEach((s, i) => { routes.push('/' + s); pageSlugs[i].forEach(p => routes.push(`/${s}/${p}`)) })
routes.push('/path', '/learning/python-academy')


// Exact page names and order from Ahmed's 11:18 spec. Any rename/reorder/extra fails here.
const SPEC_PAGES = {
  personal: ['Muslim Daily', 'Habits', 'Routines', 'Goals', 'People', 'Notes & Journal', 'Health & Fitness', 'Personal Documents'],
  finance: ['Accounts', 'Transactions', 'Income', 'Expenses', 'Transfers', 'Budget', 'Categories', 'Bills & Payments', 'Subscriptions', 'Savings Goals', 'Debts', 'Investments', 'Reports'],
  content: ['Channels & Brands', 'Platforms', 'Ideas', 'Content Calendar', 'Content Pipeline', 'Scripts', 'Resources', 'Production Studio', 'Analytics'],
  business: ['Projects', 'Tasks', 'Products', 'Shops', 'Customers', 'Leads', 'Sales & Orders', 'Services', 'Business Resources', 'Reports'],
  career: ['Career Roadmap', 'Career Goals', 'Skills & Competencies', 'Portfolio & Projects', 'Experience', 'CV & Professional Profile', 'Job Applications', 'Companies', 'Networking', 'Certifications'],
  learning: ['Learning Paths', 'Courses', 'Subjects', 'Lessons', 'Exercises & Quizzes', 'Projects & Practice', 'Resources Library', 'Notes & Flashcards', 'Study Schedule', 'Skills Tracker', 'English Learning', 'Python Academy'],
}
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] })
const errors = []
async function ctx(w, h, mobile) {
  const c = await b.createBrowserContext()
  const p = await c.newPage()
  await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 })
  p.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  return p
}

// Desktop shell
let p = await ctx(1280, 800, false)
await p.goto(BASE, { waitUntil: 'networkidle0' })
ok('master dashboard title', (await p.$eval('h1', e => e.textContent)) === 'Master Dashboard')
ok('desktop sidebar visible', await p.$eval('.side', e => getComputedStyle(e).display !== 'none'))
const sideLinks = await p.$$eval('.side nav a', as => as.map(a => a.textContent.trim()))
ok('sidebar has 9 entries', sideLinks.length === 9, JSON.stringify(sideLinks))
ok('sidebar order matches spec', JSON.stringify(sideLinks) === JSON.stringify(['Master Dashboard', 'Today', 'Personal', 'Finance', 'Content', 'Business', 'Career', 'Learning', 'Settings']))
await p.screenshot({ path: 'shots/L-desktop-master.png' })
// collapse sidebar
await p.click('.collapse')
ok('sidebar collapses', await p.$eval('.side', e => e.classList.contains('mini')))
await p.reload({ waitUntil: 'networkidle0' })
ok('sidebar stays collapsed after reload', await p.$eval('.side', e => e.classList.contains('mini')))
await p.click('.collapse')
ok('sidebar expands again', await p.$eval('.side', e => !e.classList.contains('mini')))
// light/dark toggle via Settings
await p.goto(BASE + '#/settings', { waitUntil: 'networkidle0' })
const theme0 = await p.evaluate(() => document.documentElement.dataset.theme)
const toggled = await p.evaluate(() => {
  const btns = [...document.querySelectorAll('button')]
  const t = btns.find(x => /light|dark/i.test(x.textContent))
  if (t) { t.click(); return true }
  return false
})
ok('theme toggle found in settings', toggled)
if (toggled) ok('theme flips', (await p.evaluate(() => document.documentElement.dataset.theme)) !== theme0, theme0 + '->' + await p.evaluate(() => document.documentElement.dataset.theme))
await p.close()

// Mobile shell
const m = await ctx(390, 844, true)
await m.goto(BASE, { waitUntil: 'networkidle0' })
ok('mobile tab bar visible', await m.$eval('.tabs', e => getComputedStyle(e).display !== 'none'))
const tabCount = await m.$$eval('.tabs > *', els => els.length)
ok('mobile has 5 tab items', tabCount === 5, String(tabCount))
await m.screenshot({ path: 'shots/L-mobile-master.png' })
// More sheet
await m.evaluate(() => [...document.querySelectorAll('.tabs button')].find(x => x.textContent.includes('More')).click())
await m.waitForSelector('.sheet', { timeout: 5000 })
const sheetLinks = await m.$$eval('.sheetgrid a', as => as.map(a => a.textContent.trim()))
ok('more sheet has 6 entries', sheetLinks.length === 6, JSON.stringify(sheetLinks))
ok('more sheet order matches spec', JSON.stringify(sheetLinks) === JSON.stringify(['Content', 'Business', 'Career', 'Learning', 'Calendar', 'Settings']))
await m.evaluate(() => [...document.querySelectorAll('.sheetgrid a')].find(a => a.textContent.includes('Learning')).click())
await m.waitForFunction(() => location.hash === '#/learning', { timeout: 5000 })
ok('more sheet navigates and closes', await m.$('.sheet') === null)
ok('learning dashboard shows real stats', (await m.$eval('h1', e => e.textContent)) === 'Learning' && (await m.$eval('main', e => e.textContent)).includes('Your learning now'))
await m.screenshot({ path: 'shots/L-mobile-learning.png' })

// Section dashboards list exactly the spec pages, in spec order
for (const s of sections) {
  await m.goto(BASE + '#/' + s, { waitUntil: 'networkidle0' })
  const tiles = await m.$$eval('.tiles .tile .ttitle', els => els.map(e => e.textContent.replace(/\s*Sample\s*$/, '').trim()))
  ok(s + ' pages match spec exactly', JSON.stringify(tiles) === JSON.stringify(SPEC_PAGES[s]), JSON.stringify(tiles))
}
// Muslim Daily first in Personal
await m.goto(BASE + '#/personal', { waitUntil: 'networkidle0' })
const firstTile = await m.$eval('.tiles .tile', e => e.getAttribute('href'))
ok('Muslim Daily is first in Personal', firstTile === '#/personal/muslim-daily', firstTile)
// Python Academy preserved
await m.goto(BASE + '#/learning/python-academy', { waitUntil: 'networkidle0' })
ok('python academy home intact', (await m.$eval('h1', e => e.textContent)) === 'Welcome back')
await m.goto(BASE + '#/path', { waitUntil: 'networkidle0' })
ok('academy path page intact', (await m.$eval('main', e => e.textContent)).includes('Programming Foundations'))
// Sample labels present
const masterText = await (await m.goto(BASE, { waitUntil: 'networkidle0' }), m.$eval('main', e => e.textContent))
ok('sample data labeled on master dashboard', masterText.includes('Sample'))
await m.close()

// Route sweep on mobile: every route renders an h1 with no overflow and no page errors
const m2 = await ctx(390, 844, true)
let fails = []
for (const r of routes) {
  await m2.goto(BASE + '#' + r, { waitUntil: 'networkidle0' })
  const h1 = await m2.$eval('h1', e => e.textContent).catch(() => null)
  const overflow = await m2.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  if (!h1 || overflow) fails.push(`${r} h1=${h1} overflow=${overflow}`)
}
ok('all ' + routes.length + ' routes render with h1 and no mobile overflow', fails.length === 0, fails.join(' | '))
await m2.screenshot({ path: 'shots/L-mobile-last.png' })
// section dashboard screenshots
for (const s of sections) {
  await m2.goto(BASE + '#/' + s, { waitUntil: 'networkidle0' })
  await m2.screenshot({ path: `shots/L-mobile-${s}.png` })
}
await m2.goto(BASE + '#/today', { waitUntil: 'networkidle0' })
await m2.screenshot({ path: 'shots/L-mobile-today.png' })
ok('no page errors anywhere', errors.length === 0, errors.slice(0, 3).join(' | '))
console.log(log.join('\n'))
console.log('ROUTES CHECKED: ' + routes.length)
await b.close()
