import puppeteer from 'puppeteer-core'
const URL = process.env.APP_URL || 'http://localhost:4173/'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] })
const log = []; const ok = (n, c, x = '') => log.push(`${c ? 'PASS' : 'FAIL'} ${n} ${x}`)
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
p.on('console', (m) => { if (/Content Security Policy|Refused/i.test(m.text())) log.push('CSP ' + m.text()) }); p.on('pageerror', (e) => log.push('PAGEERROR ' + e.message))
const clickBtn = (t) => p.evaluate((t) => [...document.querySelectorAll('button')].find((x) => x.textContent.includes(t)).click(), t)
const setCode = async (c) => { await p.click('.cm-content'); await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control'); await p.keyboard.type(c) }
await p.goto(URL + '#/practice/x-add'); await p.waitForSelector('.cm-content')
await p.waitForFunction(() => document.querySelector('.status')?.textContent?.startsWith('Ready'), { timeout: 60000 })
// wrong
await setCode('def add(a, b):\n    return a - b')
await clickBtn('Check answer'); await p.waitForSelector('[data-testid=test]', { timeout: 30000 }); await new Promise(r => setTimeout(r, 500))
let t = await p.$$eval('[data-testid=test]', (e) => e.map((x) => x.className))
ok('wrong code fails tests', t.length === 3 && t.some((c) => c.includes('fail')), t.join('|'))
await p.screenshot({ path: 'shots/C-mobile-tests-failing.png', fullPage: true })
let a1 = JSON.parse(await p.evaluate(() => localStorage.getItem('pyacademy.v1'))).attempts
ok('failed attempt recorded, not passed', a1.length === 1 && a1[0].passed === false)
// right
await p.evaluate(() => scrollTo(0, 0)); await setCode('def add(a, b):\n    return a + b')
await clickBtn('Check answer'); await p.waitForFunction(() => document.querySelector('.ok')?.textContent?.includes('All tests passed'), { timeout: 30000 })
await p.screenshot({ path: 'shots/C-mobile-tests-passing.png', fullPage: true })
const st = JSON.parse(await p.evaluate(() => localStorage.getItem('pyacademy.v1')))
ok('passing attempt recorded', st.attempts.length === 2 && st.attempts[1].passed && st.attempts[1].passedTests === 3)
// syntax error
await setCode('def add(a, b)\n    return a + b'); await clickBtn('Run'); await p.waitForSelector('[data-testid=stderr]', { timeout: 20000 })
ok('syntax error shown', (await p.$eval('[data-testid=stderr]', e => e.textContent)).includes('SyntaxError'))
// mcq
await p.goto(URL + '#/practice/x-order'); await p.waitForSelector('.choice')
await p.click('.choice:nth-child(2)'); await clickBtn('Check answer'); await p.waitForSelector('.ok')
await p.screenshot({ path: 'shots/C-mobile-mcq.png' })
// dashboard reflects real data
await p.goto(URL + '#/learning/python-academy'); await p.reload({ waitUntil: 'networkidle0' })
const txt = await p.$eval('main', (e) => e.innerText)
ok('dashboard shows 2 passed of 2 attempted (add + mcq)', /2\s*of 2 attempted/.test(txt), txt.match(/\d+\s*of \d+ attempted/)?.[0])
ok('quiz performance 1/1', txt.includes('1/1'))
await p.screenshot({ path: 'shots/C-mobile-dashboard-after.png' })
console.log(log.join('\n')); await b.close()
