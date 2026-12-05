import puppeteer from 'puppeteer-core'
const URL = process.env.APP_URL || 'http://localhost:4173/'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] })
const log = []
const ok = (n, c, extra = '') => { log.push(`${c ? 'PASS' : 'FAIL'} ${n} ${extra}`); }
async function ctx(w, h, mobile) {
  const p = await b.newPage()
  await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 })
  p.on('pageerror', (e) => log.push('PAGEERROR ' + e.message))
  return p
}
// Desktop
let p = await ctx(1280, 800, false)
await p.goto(URL, { waitUntil: 'networkidle0' })
await p.screenshot({ path: 'shots/A-desktop-dashboard.png' })
ok('desktop sidebar visible', await p.$eval('.side', (e) => getComputedStyle(e).display !== 'none'))
await p.goto(URL + '#/path'); await p.screenshot({ path: 'shots/A-desktop-path.png', fullPage: true })
// Mobile
const m = await ctx(390, 844, true)
await m.goto(URL, { waitUntil: 'networkidle0' })
await m.screenshot({ path: 'shots/A-mobile-dashboard.png' })
ok('mobile tab bar visible, sidebar hidden', await m.$eval('.tabs', (e) => getComputedStyle(e).display !== 'none') && await m.$eval('.side', (e) => getComputedStyle(e).display === 'none'))
ok('mobile no horizontal overflow', await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
await m.goto(URL + '#/path'); await m.screenshot({ path: 'shots/A-mobile-path.png' })
await m.goto(URL + '#/lesson/l-print'); await m.screenshot({ path: 'shots/A-mobile-lesson.png' })
// Checkpoint B: Hello World
await m.goto(URL + '#/practice/x-hello')
await m.waitForSelector('.cm-content')
await m.click('.cm-content')
await m.keyboard.down('Control'); await m.keyboard.press('a'); await m.keyboard.up('Control')
await m.keyboard.type('print("Hello World")')
await m.waitForFunction(() => document.querySelector('.status')?.textContent?.startsWith('Ready'), { timeout: 60000 })
await m.screenshot({ path: 'shots/B-before-run.png' })
await m.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Run')).click())
await m.waitForSelector('[data-testid=stdout]', { timeout: 30000 })
const out = await m.$eval('[data-testid=stdout]', (e) => e.textContent)
ok('B: Hello World output', out.trim() === 'Hello World', JSON.stringify(out))
await m.screenshot({ path: 'shots/B-mobile-hello-world.png', fullPage: true })
// error console
await m.click('.cm-content'); await m.keyboard.down('Control'); await m.keyboard.press('a'); await m.keyboard.up('Control'); await m.keyboard.type('print(1/0)')
await m.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Run')).click())
await m.waitForSelector('[data-testid=stderr]', { timeout: 20000 })
const er = await m.$eval('[data-testid=stderr]', (e) => e.textContent)
ok('error console shows ZeroDivisionError', er.includes('ZeroDivisionError'), JSON.stringify(er.slice(-60)))
await m.screenshot({ path: 'shots/B-mobile-error.png' })
// infinite loop timeout
await m.click('.cm-content'); await m.keyboard.down('Control'); await m.keyboard.press('a'); await m.keyboard.up('Control'); await m.keyboard.type('while True:\n    pass')
await m.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Run')).click())
await m.waitForFunction(() => document.querySelector('[data-testid=stderr]')?.textContent?.includes('Stopped'), { timeout: 30000 })
ok('infinite loop stopped by timeout', true)
console.log(log.join('\n'))
await b.close()
