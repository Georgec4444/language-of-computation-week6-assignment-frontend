// Interactive interface check for the library frontend.
//
// Drives a real Chromium-based browser (Microsoft Edge or Google Chrome), with
// no visible window, over the Chrome DevTools Protocol. It loads each page,
// clicks, types, presses keys, hovers, resizes the window, and measures the
// result. It needs no extra npm packages (Node 22+ for the built-in WebSocket).
//
// It tests the interface against the real backend. It asks the backend the
// same questions the pages ask (health, dashboard, books, members, loans), so
// that every expected answer comes from the backend itself, and it never sends
// a request that changes data. An outage is simulated inside the
// test browser, so the backend's containers are never stopped.
//
// Usage:
//   1. Start the backend (sister folder week6-assignment-backend):
//                                           docker compose up --build -d
//   2. Start the app in another terminal:   npm run dev
//   3. Run the checks:                      npm run test:ui
//   3. Compare with an earlier run:         npm run test:ui -- --compare path/to/earlier-results.json
//
// Results are written to test-results/ (ignored by Git).
// Exit code: 0 = no failures, 1 = at least one FAIL or ERROR, 2 = could not run.
//
// Optional environment variables:
//   BROWSER_PATH   full path to msedge / chrome if it is not found automatically
//   UI_BASE_URL    address of the running app (default http://localhost:5173)
//   UI_DEBUG_PORT  DevTools port to use (default 9333)
//   UI_API_URL     address of the backend (default http://localhost:8000)
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE = process.env.UI_BASE_URL || 'http://localhost:5173'
const API = (process.env.UI_API_URL || 'http://localhost:8000').replace(/\/+$/, '')
const PORT = Number(process.env.UI_DEBUG_PORT) || 9333
const OUT = join(process.cwd(), 'test-results')
const compareIndex = process.argv.indexOf('--compare')
const COMPARE = compareIndex > -1 ? process.argv[compareIndex + 1] : null

function findBrowser() {
  const env = process.env
  const candidates = [
    env.BROWSER_PATH,
    env['ProgramFiles(x86)'] && join(env['ProgramFiles(x86)'], 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    env.ProgramFiles && join(env.ProgramFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    env.ProgramFiles && join(env.ProgramFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    env['ProgramFiles(x86)'] && join(env['ProgramFiles(x86)'], 'Google', 'Chrome', 'Application', 'chrome.exe'),
    env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/microsoft-edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ]
  return candidates.find((p) => p && existsSync(p))
}

const BROWSER = findBrowser()
if (!BROWSER) {
  console.error('Could not find Microsoft Edge or Google Chrome. Set BROWSER_PATH to the browser program and try again.')
  process.exit(2)
}
try {
  await fetch(BASE, { signal: AbortSignal.timeout(4000) })
} catch {
  console.error(`The app is not running at ${BASE}. Start it first in another terminal with:  npm run dev`)
  process.exit(2)
}
// What the backend says right now decides what the indicator should say. The
// checks run either way: with the backend stopped, the indicator must say so.
let backendHealth = null
try {
  const r = await fetch(`${API}/api/health`, { signal: AbortSignal.timeout(4000) })
  const body = await r.json()
  if (r.ok && body.status === 'ok') backendHealth = body
} catch {
  /* unreachable: backendHealth stays null */
}
const EXPECTED_STATUS = backendHealth ? 'Backend connected' : 'Backend unavailable'
if (!backendHealth) console.warn(`NOTE: the backend is not answering at ${API}. The checks expect the indicator to say "${EXPECTED_STATUS}".`)
if (COMPARE && !existsSync(COMPARE)) {
  console.error(`Cannot find the results file to compare with: ${COMPARE}`)
  process.exit(2)
}

mkdirSync(OUT, { recursive: true })
const PROFILE = mkdtempSync(join(tmpdir(), 'ui-check-'))

const edge = spawn(
  BROWSER,
  ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--hide-scrollbars', 'about:blank'],
  { stdio: 'ignore' },
)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getJson(path, opts) {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}${path}`, opts)
      return await r.json()
    } catch {
      await sleep(250)
    }
  }
  throw new Error('DevTools endpoint did not come up')
}

const results = []
const consoleMsgs = []
// While an outage is being simulated on purpose, the browser's own network
// errors are expected. They are counted here instead of as console errors.
let simulatingOutage = false
let expectedNetworkErrors = 0
// Groups of checks that were left out of this run on purpose, with the reason.
const skipped = []
// The browser's own version string, saved with the results so that two runs
// can be told apart when a measurement changes and the code has not.
let browserVersion = 'unknown'
const rec = (area, name, status, detail = '', needs) =>
  results.push({ area, name, status, detail: typeof detail === 'string' ? detail : JSON.stringify(detail), ...(needs ? { needs } : {}) })

// A check has a right answer the script can judge: PASS or FAIL.
const expect = (area, name, cond, detail) => rec(area, name, cond ? 'PASS' : 'FAIL', detail)

// An observation (NOTE) is a measurement the script cannot judge on its own.
// Every observation must say why, using one of these three reasons:
//   'backend' - the right answer depends on the real backend API or on a
//               decision to make when it is connected
//   'device'  - it has to be judged on a real phone or touch screen
//   'human'   - it needs a person's judgment
// Anything that can be judged objectively belongs in expect(), not here.
const NEEDS = { backend: 'needs the backend', device: 'needs a real device', human: 'needs human judgment' }
const note = (area, name, detail, needs) =>
  NEEDS[needs] ? rec(area, name, 'NOTE', detail, needs) : rec(area, name, 'ERROR', `observation recorded without a valid reason: ${needs}`)

// Contrast of a CSS rgb()/rgba() color against a white background.
const contrastOnWhite = (css) => {
  const [r, g, b] = css.match(/[\d.]+/g).map(Number)
  const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  return +(1.05 / (L + 0.05)).toFixed(2)
}

try {
  browserVersion = (await getJson('/json/version')).Browser || 'unknown'
  const target = await getJson('/json/new?about:blank', { method: 'PUT' })
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((res, rej) => {
    ws.onopen = res
    ws.onerror = rej
  })
  let id = 0
  const pending = new Map()
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.id) {
      const p = pending.get(m.id)
      pending.delete(m.id)
      if (m.error) p.rej(new Error(m.error.message))
      else p.res(m.result)
    } else if (m.method === 'Runtime.consoleAPICalled') {
      if (['error', 'warning'].includes(m.params.type))
        consoleMsgs.push({ type: m.params.type, text: m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300) })
    } else if (m.method === 'Runtime.exceptionThrown') {
      consoleMsgs.push({ type: 'exception', text: (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300) })
    } else if (m.method === 'Fetch.requestPaused') {
      onRequestPaused(m.params)
    } else if (m.method === 'Log.entryAdded') {
      if (simulatingOutage && m.params.entry.source === 'network') expectedNetworkErrors++
      else if (['error', 'warning'].includes(m.params.entry.level))
        consoleMsgs.push({ type: 'log-' + m.params.entry.level, text: m.params.entry.text.slice(0, 300), url: m.params.entry.url })
    }
  }
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const i = ++id
      pending.set(i, { res, rej })
      ws.send(JSON.stringify({ id: i, method, params }))
    })

  // Simulated backend outage: requests to the backend are answered inside the
  // test browser, so nothing reaches (or stops) the real containers.
  let outageMode = null
  const held = []
  const releaseHeld = () => {
    while (held.length) send('Fetch.continueRequest', { requestId: held.shift() }).catch(() => {})
  }
  function onRequestPaused(params) {
    const requestId = params.requestId
    if (outageMode === 'hold') {
      held.push(requestId)
    } else if (outageMode === '503') {
      const body = JSON.stringify({ error: { code: 'database_unavailable', message: 'Simulated outage: the database is unavailable.', details: [] } })
      send('Fetch.fulfillRequest', {
        requestId,
        responseCode: 503,
        responseHeaders: [
          { name: 'Content-Type', value: 'application/json' },
          { name: 'Access-Control-Allow-Origin', value: new URL(BASE).origin },
        ],
        body: Buffer.from(body).toString('base64'),
      }).catch(() => {})
    } else if (outageMode === 'refused') {
      send('Fetch.failRequest', { requestId, errorReason: 'ConnectionRefused' }).catch(() => {})
    } else {
      send('Fetch.continueRequest', { requestId }).catch(() => {})
    }
  }

  async function ev(body) {
    const r = await send('Runtime.evaluate', { expression: `(async()=>{${body}})()`, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error('page error: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) + ' <- ' + body.slice(0, 90))
    return r.result.value
  }

  const HELPERS = `window.T={
    set(el,v){const p=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set;p.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))},
    q:(s)=>document.querySelector(s), qa:(s)=>[...document.querySelectorAll(s)],
    btn(t){return [...document.querySelectorAll('button,a')].find(b=>b.textContent.trim()===t)},
    h1(){return document.querySelector('h1')?.textContent||null},
    rows(){return document.querySelectorAll('.data-table tbody tr').length},
    overflow(){return document.documentElement.scrollWidth-window.innerWidth},
    inView(el){if(!el)return false;const r=el.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight&&r.right>0&&r.left<window.innerWidth},
    topInView(el){if(!el)return false;const r=el.getBoundingClientRect();return r.top>=0&&r.top<window.innerHeight},
    empty(){return document.querySelector('.empty-state__title')?.textContent||null},
    foot(){return document.querySelector('.table-footnote')?.textContent||null},
    tick:(ms=90)=>new Promise(r=>setTimeout(r,ms)),
    status(){return document.querySelector('.backend-status__label')?.textContent.trim()||null},
    ae(){const e=document.activeElement;if(!e||e===document.body)return 'body';const r=e.getBoundingClientRect();return e.tagName.toLowerCase()+'.'+String(e.className||'').split(' ')[0]+' "'+(e.textContent||e.id||'').trim().slice(0,22)+'" left='+Math.round(r.left)},
    panel(){const p=document.querySelector('.form-panel');if(!p)return null;return {title:p.querySelector('.panel__title')?.textContent,sub:p.querySelector('.panel__subtitle')?.textContent,values:[...p.querySelectorAll('input,select')].map(i=>i.value),submit:p.querySelector('button[type=submit]')?.textContent.trim(),submitDisabled:p.querySelector('button[type=submit]')?.disabled,notice:!!p.querySelector('.notice--muted'),topInView:T.topInView(p),inView:T.inView(p)}},
    contrast(el){if(!el)return null;const parse=c=>{const m=c.match(/[\\d.]+/g).map(Number);return {r:m[0],g:m[1],b:m[2],a:m[3]??1}};const stack=[];for(let e=el;e;e=e.parentElement){const c=parse(getComputedStyle(e).backgroundColor);if(c.a>0){stack.push(c);if(c.a===1)break}}let base={r:255,g:255,b:255};for(const c of stack.reverse()){base={r:c.r*c.a+base.r*(1-c.a),g:c.g*c.a+base.g*(1-c.a),b:c.b*c.a+base.b*(1-c.a)}}let op=1;for(let e=el;e;e=e.parentElement){op*=parseFloat(getComputedStyle(e).opacity)}const f=parse(getComputedStyle(el).color);const a=f.a*op;const fg={r:f.r*a+base.r*(1-a),g:f.g*a+base.g*(1-a),b:f.b*a+base.b*(1-a)};const L=c=>{const k=[c.r,c.g,c.b].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*k[0]+.7152*k[1]+.0722*k[2]};const l1=L(fg),l2=L(base);const cs=getComputedStyle(el);return {ratio:+((Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)).toFixed(2),px:parseFloat(cs.fontSize),weight:+cs.fontWeight}},
  }`

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Log.enable')
  await send('Page.addScriptToEvaluateOnNewDocument', { source: HELPERS })
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })
  await send('Page.bringToFront')

  const vp = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  async function goto(path) {
    await send('Page.navigate', { url: BASE + path })
    for (let i = 0; i < 80; i++) {
      await sleep(100)
      try {
        if (await ev(`return !!(window.T && document.querySelector('.content') && document.querySelector('.content').children.length)`)) break
      } catch {
        /* navigating */
      }
    }
    // Wait for the connection indicator's first answer and for the page's own
    // data (at most 6 seconds each). The preview page shows a loading
    // indicator on purpose, so it is not waited for there.
    for (let i = 0; i < 60; i++) {
      try {
        if ((await ev(`return T.status()`)) !== 'Checking backend…') break
      } catch {
        /* navigating */
      }
      await sleep(100)
    }
    for (let i = 0; i < 60; i++) {
      try {
        if (await ev(`return !T.q('main .loading') || location.pathname.startsWith('/preview')`)) break
      } catch {
        /* navigating */
      }
      await sleep(100)
    }
    await sleep(150)
  }
  async function key(k, vk, text) {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: vk, ...(text ? { text } : {}) })
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: vk })
    await sleep(120)
  }
  async function shot(name) {
    const r = await send('Page.captureScreenshot', { format: 'png' })
    writeFileSync(join(OUT, `${name}.png`), Buffer.from(r.data, 'base64'))
  }
  const section = async (name, fn) => {
    try {
      await fn()
    } catch (err) {
      rec(name, 'SECTION CRASHED (test script problem, not an app result)', 'ERROR', String(err.message).slice(0, 300))
    }
  }

  // ------------------------------------------------------------ NAVIGATION
  await section('nav', async () => {
    await vp(1440, 900)
    const titles = {}
    for (const [path, h] of [['/', 'Dashboard'], ['/books', 'Books'], ['/members', 'Members'], ['/loans', 'Loans']]) {
      await goto(path)
      const r = await ev(`return {h1:T.h1(),title:document.title,active:T.qa('.nav__link.active').map(a=>a.textContent.trim()).join(),current:T.qa('[aria-current=page]').map(a=>a.textContent.trim()).join(),status:T.status()}`)
      expect('nav', `direct load ${path}`, r.h1 === h && r.active === h && r.current === h && r.status === EXPECTED_STATUS, r)
      titles[path] = r.title
    }
    const pageNames = { '/': 'Dashboard', '/books': 'Books', '/members': 'Members', '/loans': 'Loans' }
    const titlesDistinct = new Set(Object.values(titles)).size === 4
    const titlesNamed = Object.entries(pageNames).every(([p, n]) => titles[p].includes(n))
    expect('nav', 'each page has its own browser tab title that names the page', titlesDistinct && titlesNamed, titles)

    await goto('/')
    await ev(`window.__marker=1`)
    for (const label of ['Books', 'Members', 'Loans', 'Dashboard']) {
      await ev(`T.btn(${JSON.stringify(label)}).click(); await T.tick()`)
      const r = await ev(`return {h1:T.h1(),path:location.pathname,marker:window.__marker===1,focus:T.ae(),scrollY:window.scrollY}`)
      expect('nav', `sidebar click -> ${label}`, r.h1 === label && r.marker, r)
    }
    await ev(`T.btn('Books').click(); await T.tick(); T.btn('Loans').click(); await T.tick(); history.back(); await T.tick(200)`)
    expect('nav', 'browser Back returns to previous page', (await ev(`return T.h1()`)) === 'Books')
    await ev(`history.forward(); await T.tick(200)`)
    expect('nav', 'browser Forward works', (await ev(`return T.h1()`)) === 'Loans')

    await goto('/')
    for (const [href, h] of [['/books', 'Books'], ['/members', 'Members'], ['/loans', 'Loans']]) {
      await ev(`T.q('.section-card[href="${href}"]').click(); await T.tick()`)
      expect('nav', `dashboard card -> ${h}`, (await ev(`return T.h1()`)) === h)
      await ev(`T.btn('Dashboard').click(); await T.tick()`)
    }

    await goto('/does-not-exist')
    const nf = await ev(`return {heading:T.q('.empty-state__title')?.textContent,active:T.qa('.nav__link.active').length,status:!!T.q('.backend-status')}`)
    expect('nav', 'unknown address shows Page not found', nf.heading === 'Page not found' && nf.status, nf)
    await ev(`T.btn('Back to dashboard').click(); await T.tick()`)
    expect('nav', 'Back to dashboard link works', (await ev(`return T.h1()`)) === 'Dashboard')

    // Scroll position after navigating from a scrolled page
    await vp(1280, 600)
    await goto('/books')
    await ev(`window.scrollTo(0,9999); await T.tick(); T.btn('Members').click(); await T.tick(150)`)
    const landed = await ev(`return window.scrollY`)
    expect('nav', 'a newly opened page starts at the top', landed === 0, `scrollY=${landed}`)
    await vp(1440, 900)
  })

  // ------------------------------------------------------------ BACKEND CONNECTION (stage 1)
  await section('backend', async () => {
    const B = 'backend'
    await vp(1440, 900)
    await goto('/')
    const st = await ev(`const e=T.q('.backend-status'); return {label:T.status(), detail:T.q('.backend-status__detail')?.textContent.trim()||null, role:e?.getAttribute('role'), title:e?.title||'', cls:e?.className||''}`)
    const bookText = backendHealth ? new Intl.NumberFormat('en-US').format(backendHealth.books) + ' books' : null
    expect(B, `the indicator reports the backend's real state: "${EXPECTED_STATUS}"`, st.label === EXPECTED_STATUS, st)
    if (backendHealth) {
      expect(B, `the indicator shows the book count from the health check (${bookText})`, st.detail === '· ' + bookText, st.detail)
      expect(B, 'the indicator is a status region, and its tooltip names the server address and date', st.role === 'status' && st.title.includes(API) && st.title.includes(backendHealth.as_of), st.title)
    }
    const req = await ev(`return performance.getEntriesByType('resource').filter(e=>e.name.startsWith(${JSON.stringify(API)})).map(e=>({path:new URL(e.name).pathname, status:e.responseStatus}))`)
    expect(B, 'the app itself asked the backend\'s health check', req.some((x) => x.path === '/api/health'), req)
    if (backendHealth) {
      expect(B, 'a request from the app\'s own address reaches the backend in a real browser (no security block)', req.some((x) => x.path === '/api/health' && x.status === 200), req)
      const direct = await ev(`try{const r=await fetch(${JSON.stringify(API + '/api/health')}); const b=await r.json(); return {ok:r.ok, books:b.books}}catch(e){return {error:String(e)}}`)
      expect(B, 'the page can read the backend\'s answer (the backend allows this address)', direct.ok === true && direct.books === backendHealth.books, direct)
    }

    // Simulated outages, answered inside the test browser.
    await send('Fetch.enable', { patterns: [{ urlPattern: `${API}/*` }] })
    simulatingOutage = true
    try {
      outageMode = 'refused'
      await goto('/books')
      const down = await ev(`return {label:T.status(), title:T.q('.backend-status')?.title||'', h1:T.h1(), rows:T.rows(), cls:T.q('.backend-status')?.className||'', nav:T.qa('.nav__link').length, alert:T.q('.error-message')?.getAttribute('role')||null, alertText:T.q('.error-message__text')?.textContent||'', retry:!!T.btn('Try again')}`)
      expect(B, 'backend unreachable: the indicator says "Backend unavailable" and explains why in its tooltip', down.label === 'Backend unavailable' && /cannot reach/i.test(down.title) && down.cls.includes('is-unavailable'), down)
      expect(B, 'backend unreachable: the page does not go blank; it keeps its heading and menu and says it cannot reach the server, with "Try again"', down.h1 === 'Books' && down.nav === 4 && down.alert === 'alert' && /cannot reach/i.test(down.alertText) && down.retry, down)
      await shot('backend-unavailable-1440')

      outageMode = '503'
      await ev(`window.dispatchEvent(new Event('focus')); await T.tick(800)`)
      const busy = await ev(`return {label:T.status(), title:T.q('.backend-status')?.title||''}`)
      expect(B, 'backend answers 503: the indicator shows the backend\'s own error message', busy.label === 'Backend unavailable' && busy.title.includes('Simulated outage: the database is unavailable.'), busy)

      outageMode = null
      await send('Fetch.disable')
      await ev(`window.dispatchEvent(new Event('focus')); await T.tick(1000)`)
      const back = await ev(`return {label:T.status()}`)
      expect(B, `when the backend comes back, the indicator recovers by itself on the next check ("${EXPECTED_STATUS}")`, back.label === EXPECTED_STATUS, back)
    } finally {
      outageMode = null
      simulatingOutage = false
      await send('Fetch.disable').catch(() => {})
    }
    if (backendHealth) {
      await goto('/')
      await shot('backend-connected-1440')
      await vp(375, 667)
      await goto('/')
      const small = await ev(`const e=T.q('.backend-status'); const r=e.getBoundingClientRect(); return {label:T.status(), detailShown:!!T.q('.backend-status__detail')&&T.q('.backend-status__detail').offsetParent!==null, fits:r.left>=0&&r.right<=window.innerWidth}`)
      expect(B, '375px: the indicator keeps its full label on screen; the book count moves to the tooltip', small.label === EXPECTED_STATUS && !small.detailShown && small.fits, small)
      await shot('backend-connected-375')
      await vp(1440, 900)
    }
  })

  // ------------------------------------------------------------ DASHBOARD
  await section('dashboard', async () => {
    await goto('/')
    const d = await ev(`return {stats:T.qa('.stat-card').length,values:T.qa('.stat-card__value').map(e=>e.textContent).join(''),hints:T.qa('.stat-card__hint').length,cards:T.qa('.section-card').length,checklist:T.qa('.checklist li').map(li=>({t:li.textContent.trim(),done:li.classList.contains('is-done'),srText:li.innerText}))}`)
    const dash = await (await fetch(API + '/api/dashboard')).json()
    const fmtN = (n) => new Intl.NumberFormat('en-US').format(n)
    const wantValues = [dash.books.titles, dash.members.total, dash.loans.active, dash.loans.overdue].map(fmtN).join('|')
    const shownValues = await ev(`return T.qa('.stat-card__value').map(e=>e.textContent.trim()).join('|')`)
    expect('dashboard', '4 stat cards show the backend\'s numbers: books, members, active loans, overdue loans', d.stats === 4 && shownValues === wantValues && d.hints === 0, { shown: shownValues, backend: wantValues })
    const details = await ev(`return T.qa('.stat-card__detail').map(e=>e.textContent.trim())`)
    expect('dashboard', 'each card adds a detail from the same answer (copies available, active and suspended, due soon, as-of date)', details.length === 4 && details[0] === `${fmtN(dash.books.available_copies)} of ${fmtN(dash.books.copies)} copies available` && details[1] === `${fmtN(dash.members.active)} active, ${fmtN(dash.members.suspended)} suspended` && details[2] === `${fmtN(dash.loans.due_soon)} due soon`, details)
    expect('dashboard', '3 section cards', d.cards === 3)
    expect('dashboard', 'checklist: 5 done, 1 pending (pages show real data; changes not yet sent)', d.checklist.filter((c) => c.done).length === 5 && d.checklist.length === 6)
    const sr = await ev(`return T.qa('.checklist li').map(li=>li.querySelector('[aria-label],.visually-hidden')?1:0).reduce((a,b)=>a+b,0)`)
    expect('dashboard', 'every checklist item says in text whether it is done', sr === d.checklist.length, `${sr} of ${d.checklist.length} items`)

    // Dashboard layout on a wide desktop (the section starts at 1440x900).
    const box = `e=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left),t:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)}}`
    const lay = await ev(`const b=${box}; return {stats:T.qa('.stat-card').map(b),cards:T.qa('.dashboard__grid > *').map(b)}`)
    const oneRow = lay.stats.length === 4 && new Set(lay.stats.map((s) => s.t)).size === 1
    expect('dashboard', '1440px: the four statistics cards sit in one row', oneRow, lay.stats)
    const lefts = new Set(lay.cards.map((c) => c.l)).size
    const tops = new Set(lay.cards.map((c) => c.t)).size
    const sameSize = lay.cards.every((c) => Math.abs(c.w - lay.cards[0].w) <= 1 && Math.abs(c.h - lay.cards[0].h) <= 1)
    expect('dashboard', '1440px: the four lower cards form a two-by-two grid of equal size', lay.cards.length === 4 && lefts === 2 && tops === 2 && sameSize, lay.cards)

    // The progress bar must show exactly what the checklist shows, never more.
    const pr = await ev(`const bar=T.q('[role=progressbar]'); if(!bar) return null; const items=T.qa('.checklist li'); const done=items.filter(li=>li.classList.contains('is-done')).length; const fill=bar.firstElementChild.getBoundingClientRect().width/bar.getBoundingClientRect().width; return {now:+bar.getAttribute('aria-valuenow'),max:+bar.getAttribute('aria-valuemax'),text:bar.getAttribute('aria-valuetext'),checklistDone:done,checklistTotal:items.length,fillShare:+fill.toFixed(3),named:!!bar.getAttribute('aria-labelledby')}`)
    expect(
      'dashboard',
      'the progress bar matches the checklist: completed steps out of total steps',
      !!pr && pr.now === pr.checklistDone && pr.max === pr.checklistTotal && Math.abs(pr.fillShare - pr.checklistDone / pr.checklistTotal) < 0.02 && pr.named,
      pr || 'no progress bar found',
    )

    // Integration progress card: header and summary row layout.
    const pc = await ev(`const c=T.q('.progress-card'); if(!c) return null; const b=e=>e.getBoundingClientRect(); const ic=b(c.querySelector('.section-card__icon')), h=b(c.querySelector('h2')), pct=b(c.querySelector('.progress__percent')), txt=b(c.querySelector('.progress__text')), bar=b(c.querySelector('.progress__track')); return {headingRightOfIcon:h.left>=ic.right, sameRow:Math.abs((ic.top+ic.height/2)-(h.top+h.height/2))<ic.height/2, percentAboveBar:pct.bottom<=bar.top+1, pxFromBarRightEdge:Math.round(bar.right-pct.right), pxBetweenTextAndPercent:Math.round(pct.left-txt.right), textAboveBar:txt.bottom<=bar.top+1}`)
    expect('dashboard', 'Integration progress: the icon and heading sit side by side on one row', !!pc && pc.headingRightOfIcon && pc.sameRow, pc || 'no progress card')
    expect(
      'dashboard',
      'Integration progress: the percentage is at the far right, directly above the bar, clear of the completion text',
      !!pc && pc.percentAboveBar && pc.textAboveBar && Math.abs(pc.pxFromBarRightEdge) <= 2 && pc.pxBetweenTextAndPercent >= 24,
      pc || 'no progress card',
    )

    // The Dashboard when its summary cannot be loaded (simulated in the test browser).
    await send('Fetch.enable', { patterns: [{ urlPattern: `${API}/api/dashboard*` }] })
    outageMode = 'refused'
    simulatingOutage = true
    try {
      await goto('/')
      const de = await ev(`return {alert:T.q('.error-message')?.getAttribute('role')||null,title:T.q('.error-message__title')?.textContent||null,values:T.qa('.stat-card__value').map(e=>e.textContent).join(''),hints:T.qa('.stat-card__hint').map(e=>e.textContent).join('|')}`)
      expect('dashboard', 'when the summary cannot be loaded, an alert says so and the cards show dashes, not invented numbers', de.alert === 'alert' && de.title === 'Could not load the library summary' && de.values === '————' && de.hints === 'Not available|Not available|Not available|Not available', de)
    } finally {
      outageMode = null
      simulatingOutage = false
      await send('Fetch.disable').catch(() => {})
    }
    await ev(`T.btn('Try again').click(); await T.tick(600)`)
    expect('dashboard', '"Try again" loads the summary once the backend answers', (await ev(`return T.qa('.stat-card__value').map(e=>e.textContent).join('|')`)) === wantValues)
    await vp(1440, 900)
    await goto('/')
    await shot('dashboard-real-1440')

    // A 1920x1080 monitor leaves a maximized browser about 940px of height.
    await vp(1920, 940)
    await goto('/')
    const fit = await ev(`const cards=[...T.qa('.stat-card'),...T.qa('.dashboard__grid > *')]; const bottom=Math.max(...cards.map(e=>e.getBoundingClientRect().bottom)); const top=Math.min(...cards.map(e=>e.getBoundingClientRect().top)); return {cards:cards.length,lowestCardBottom:Math.round(bottom),highestCardTop:Math.round(top),screenHeight:window.innerHeight,pageHeight:document.documentElement.scrollHeight,scrollY:window.scrollY}`)
    expect('dashboard', '1920x940: all eight cards are fully visible without scrolling', fit.cards === 8 && fit.highestCardTop >= 0 && fit.lowestCardBottom <= fit.screenHeight && fit.pageHeight <= fit.screenHeight, fit)
    await shot('dashboard-1920x940')

    await vp(1920, 1080)
    await goto('/')
    const wide = await ev(`return {dashboardWidth:Math.round(T.q('.dashboard')?.getBoundingClientRect().width||0),overflow:T.overflow()}`)
    expect('dashboard', '1920px: the dashboard uses the wide screen (more than 1400px across) without scrolling sideways', wide.dashboardWidth > 1400 && wide.overflow <= 0, wide)
    await shot('dashboard-1920')
    await vp(1440, 900)
  })

  // ------------------------------------------------------------ LISTS (stage 2: real data)
  // The expected answer for every list check comes from asking the backend
  // the same question the page asks. Nothing here names a particular record.
  const words = (s) => String(s ?? '').split(/\s+/).filter(Boolean)
  const longestWord = (s) => words(s).filter((w) => /^[A-Za-z]+$/.test(w)).sort((a, b) => b.length - a.length)[0] || words(s)[0] || ''
  const NO_MATCH = 'zzqxj'
  const fmt = (n) => new Intl.NumberFormat('en-US').format(n)
  const apiGet = async (path) => (await fetch(API + path)).json()
  const qs = (o) => '?' + new URLSearchParams(Object.entries(o).filter(([, v]) => v !== '' && v !== undefined && v !== null)).toString()
  // Waits for a typed search (sent 300 ms after typing stops) or a new page to arrive.
  const settle = async () => {
    await sleep(450)
    for (let i = 0; i < 60; i++) {
      if (await ev(`return !T.q('.list-region.is-refreshing') && !T.q('main .loading')`)) break
      await sleep(100)
    }
    await sleep(100)
  }
  const search = async (q) => {
    await ev(`T.set(T.q('.search__input'),${JSON.stringify(q)})`)
    await settle()
    return ev(`return {rows:T.rows(),cards:T.qa('.member-card').length,empty:T.empty(),foot:T.foot(),msg:T.q('.empty-state__message')?.textContent||null,page:T.q('.pagination__status')?.textContent||null}`)
  }
  const yearText = (y) => (y === null || y === undefined ? 'Unknown' : y < 0 ? `${-y} BCE` : String(y))
  // Requests to one backend path can be held (to see the loading state) or
  // refused (to see the error state), inside the test browser only.
  const withIntercept = async (pathPattern, mode, fn) => {
    await send('Fetch.enable', { patterns: [{ urlPattern: `${API}${pathPattern}` }] })
    outageMode = mode
    simulatingOutage = true
    try {
      await fn()
    } finally {
      outageMode = null
      releaseHeld()
      await send('Fetch.disable').catch(() => {})
      simulatingOutage = false
    }
  }

  // ------------------------------------------------------------ BOOKS
  await section('books', async () => {
    const B = 'books'
    await vp(1440, 900)
    await goto('/books')
    const first = await apiGet('/api/books' + qs({ page: 1, page_size: 25 }))
    const p1 = await ev(`return {rows:T.rows(),titles:T.qa('.cell-primary__title').map(e=>e.textContent),foot:T.foot(),page:T.q('.pagination__status')?.textContent||null,banner:!!T.q('.notice--gold'),toggle:!!T.q('.segmented')}`)
    expect(B, 'the catalog shows the first page of real books from the backend, in the backend\'s order', p1.rows === first.items.length && p1.titles.join('|') === first.items.map((b) => b.title).join('|'), { rows: p1.rows, firstOnPage: p1.titles[0], firstFromBackend: first.items[0]?.title })
    expect(B, `only one page is held in the browser: ${first.items.length} rows, not all ${fmt(first.total)} books`, p1.rows === 25 && first.total > 1000, { rows: p1.rows, backendTotal: first.total })
    expect(B, 'the count under the table gives the range and the backend\'s total, and the page number', p1.foot === `Showing 1–${first.items.length} of ${fmt(first.total)} books` && p1.page === `Page 1 of ${fmt(first.total_pages)}`, p1)
    expect(B, 'no sample data is left: no sample-data notice and no preview switch', !p1.banner && !p1.toggle, p1)
    const cells = await ev(`return T.qa('.data-table tbody tr').map(tr=>({authors:tr.querySelector('.cell-primary__sub').textContent,isbn:tr.children[1].textContent.trim(),year:tr.children[2].textContent.trim(),copies:tr.children[3].textContent.trim()}))`)
    const want = first.items.map((b) => ({ authors: b.authors, isbn: b.isbn_13 ?? b.isbn_10 ?? '—', year: yearText(b.publication_year), copies: b.available_copies > 0 ? `${b.available_copies} of ${b.total_copies} available` : 'All on loan' }))
    const mismatch = cells.findIndex((c, i) => JSON.stringify(c) !== JSON.stringify(want[i]))
    expect(B, 'every row shows the backend\'s authors, ISBN (ISBN-13, else ISBN-10, else a dash), year, and copies', cells.length === want.length && mismatch === -1, mismatch === -1 ? `${cells.length} rows compared` : { row: mismatch, page: cells[mismatch], backend: want[mismatch] })

    // Imported books are read-only (George's decision, December 6).
    const ro = await ev(`return {editButtons:T.qa('.data-table tbody button').filter(b=>/^Edit/.test(b.getAttribute('aria-label')||'')).length,deleteButtons:T.qa('.data-table tbody button').filter(b=>/^Delete/.test(b.getAttribute('aria-label')||'')).length,readOnly:T.qa('.data-table .read-only-label').length,note:T.q('#books-read-only-note')?.textContent||'',noteVisible:!!T.q('#books-read-only-note')?.offsetParent}`)
    const importedOnPage = first.items.filter((b) => b.source === 'csv').length
    expect(B, 'imported books show "Read-only" instead of Edit and Delete, and a visible sentence explains why', ro.readOnly === importedOnPage && ro.editButtons === first.items.length - importedOnPage && /read-only/i.test(ro.note) && ro.noteVisible, { ...ro, importedOnPage })

    // Paging
    await ev(`T.q('.pagination__next').click()`)
    await settle()
    const second = await apiGet('/api/books' + qs({ page: 2, page_size: 25 }))
    const p2 = await ev(`return {titles:T.qa('.cell-primary__title').map(e=>e.textContent),foot:T.foot(),page:T.q('.pagination__status')?.textContent,prevDisabled:T.q('.pagination__prev').disabled}`)
    expect(B, 'Next shows the second page, exactly as the backend returns it', p2.titles.join('|') === second.items.map((b) => b.title).join('|') && p2.foot === `Showing 26–50 of ${fmt(first.total)} books` && p2.page === `Page 2 of ${fmt(first.total_pages)}` && !p2.prevDisabled, { foot: p2.foot, page: p2.page, firstOnPage: p2.titles[0], firstFromBackend: second.items[0]?.title })
    await ev(`T.q('.pagination__prev').focus(); T.q('.pagination__prev').click()`)
    await settle()
    const back = await ev(`return {first:T.q('.cell-primary__title')?.textContent,page:T.q('.pagination__status')?.textContent,prevDisabled:T.q('.pagination__prev').disabled,focus:document.activeElement?.className||''}`)
    expect(B, 'Previous returns to page 1, where Previous is switched off and keyboard focus moves to Next', back.first === first.items[0].title && back.page.startsWith('Page 1 of') && back.prevDisabled && /pagination__next/.test(back.focus), back)
    await shot('books-page1-real-1440')

    // Searches answered by the backend, compared with the backend's own answer.
    const pick = first.items.find((b) => b.isbn_13 && Number.isInteger(b.publication_year) && b.publication_year > 0 && /[A-Za-z]{4,}/.test(b.title)) || first.items[0]
    const surname = words(pick.authors.split(',')[0]).pop()
    const titleWord = longestWord(pick.title)
    const bookSearches = [
      [surname.toLowerCase(), "an author's surname"],
      [titleWord.toUpperCase(), 'a title word typed in capitals'],
      [`${pick.isbn_13.slice(0, 3)}-${pick.isbn_13.slice(3)}`, 'an ISBN typed with a hyphen (finding B5)'],
      [String(pick.publication_year), 'a publication year (finding B5)'],
      [`${surname} ${titleWord}`.toLowerCase(), 'words from two fields, author and title (finding B5)'],
      [`  ${surname}  `, 'a name with extra spaces around it'],
    ]
    for (const [q, why] of bookSearches) {
      const api = await apiGet('/api/books' + qs({ q: q.trim(), page: 1, page_size: 25 }))
      const r = await search(q)
      expect(B, `search by ${why} shows what the backend finds`, api.total > 0 && r.rows === api.items.length && (r.foot || '').endsWith(`of ${fmt(api.total)} ${api.total === 1 ? 'book' : 'books'}`), { query: q, backendTotal: api.total, rows: r.rows, foot: r.foot })
    }

    // A new search starts again at page 1.
    await search('')
    await ev(`T.q('.pagination__next').click()`)
    await settle()
    await ev(`T.q('.pagination__next').click()`)
    await settle()
    const onPage3 = await ev(`return T.q('.pagination__status')?.textContent`)
    const r3 = await search('the')
    expect(B, 'a new search starts again at page 1', onPage3.startsWith('Page 3 of') && (r3.page === null || r3.page.startsWith('Page 1 of')), { before: onPage3, after: r3.page })

    // Years before year 1 and unknown years (finding B4).
    const earliest = await apiGet('/api/books' + qs({ sort: 'publication_year', order: 'asc', page_size: 1 }))
    const e0 = earliest.items[0]
    if (e0 && e0.publication_year < 0) {
      await search(e0.title)
      const shown = await ev(`const tr=T.qa('.data-table tbody tr').find(tr=>tr.querySelector('.cell-primary__title').textContent===${JSON.stringify(e0.title)}); return tr?tr.children[2].textContent.trim():null`)
      expect(B, `a year before year 1 is shown as BCE (finding B4): "${e0.title}"`, shown === yearText(e0.publication_year), { backend: e0.publication_year, shown })
      await shot('books-bce-year-1440')
    } else {
      rec(B, 'a year before year 1 is shown as BCE (finding B4)', 'ERROR', 'the backend has no book with a negative year to check with')
    }
    const lastAsc = await apiGet('/api/books' + qs({ sort: 'publication_year', order: 'asc', page_size: 1, page: earliest.total }))
    const u0 = lastAsc.items[0]
    if (u0 && u0.publication_year === null) {
      await search(u0.title)
      const shown = await ev(`const tr=T.qa('.data-table tbody tr').find(tr=>tr.querySelector('.cell-primary__title').textContent===${JSON.stringify(u0.title)}); return tr?tr.children[2].textContent.trim():null`)
      expect(B, 'an unknown year is shown as "Unknown" (finding B4)', shown === 'Unknown', { title: u0.title, shown })
    } else {
      rec(B, 'an unknown year is shown as "Unknown" (finding B4)', 'ERROR', 'the backend has no book with an unknown year to check with')
    }

    const z = await search(NO_MATCH)
    expect(B, 'a search with no match shows a clear message and no paging', z.rows === 0 && z.empty === 'No matching books' && (z.msg || '').includes(NO_MATCH) && z.page === null, z)
    const cleared = await search('')
    expect(B, 'clearing the search shows the whole catalog again', cleared.rows === 25 && (cleared.foot || '').endsWith(`of ${fmt(first.total)} books`), cleared)

    // Loading and error states, simulated inside the test browser.
    await withIntercept('/api/books*', 'hold', async () => {
      await send('Page.navigate', { url: BASE + '/books' })
      let seen = null
      for (let i = 0; i < 40 && !seen; i++) {
        await sleep(100)
        try {
          seen = await ev(`const l=T.q('main .loading'); return l?{role:l.getAttribute('role'),text:l.textContent.trim()}:null`)
        } catch {
          /* navigating */
        }
      }
      expect(B, 'while the catalog is on its way, a loading message is shown and announced', !!seen && seen.role === 'status' && seen.text === 'Loading books…', seen)
      await shot('books-loading-1440')
    })
    await settle()
    await withIntercept('/api/books*', 'refused', async () => {
      await goto('/books')
      const err = await ev(`const e=T.q('.error-message'); return e?{role:e.getAttribute('role'),title:e.querySelector('.error-message__title')?.textContent,text:e.querySelector('.error-message__text')?.textContent,retry:!!T.btn('Try again'),rows:T.rows()}:null`)
      expect(B, 'when the catalog cannot be loaded, an alert says so and offers "Try again"', !!err && err.role === 'alert' && err.title === 'Could not load the catalog' && /cannot reach/i.test(err.text) && err.retry && err.rows === 0, err)
      await shot('books-error-1440')
    })
    await ev(`T.btn('Try again').click()`)
    await settle()
    expect(B, '"Try again" loads the catalog once the backend answers', (await ev(`return T.rows()`)) === 25)

    // The Add book form: real field names, saving still switched off.
    await ev(`T.btn('Add book').focus(); T.btn('Add book').click(); await T.tick()`)
    const a = await ev(`return {...T.panel(),names:T.qa('.form-panel input').map(i=>i.name),labels:T.qa('.form-panel .field__label').map(l=>l.textContent),focus:T.ae()}`)
    expect(B, 'Add book opens an empty form with the backend\'s fields: Title, Authors, ISBN, Publication year', a.title === 'Add a book' && a.values.every((v) => v === '') && a.labels.join() === 'Title,Authors,ISBN,Publication year', a)
    expect(B, 'Add book submit is disabled with an explanation', a.submitDisabled === true && a.notice, a.submit)
    expect(B, 'opening the form moves keyboard focus into it', await ev(`return T.q('.form-panel').contains(document.activeElement)`), a.focus)
    await ev(`const i=T.q('#book-title'); i.focus(); T.set(i,'Test Title'); await T.tick()`)
    expect(B, 'form fields accept typing', (await ev(`return T.q('#book-title').value`)) === 'Test Title')
    await key('Enter', 13, '\r')
    const afterEnter = await ev(`return {path:location.pathname,panel:!!T.q('.form-panel'),rows:T.rows()}`)
    expect(B, 'pressing Enter in the form saves nothing and stays put', afterEnter.path === '/books' && afterEnter.panel && afterEnter.rows === 25, afterEnter)
    await key('Escape', 27)
    const afterEsc = await ev(`return {open:!!T.q('.form-panel'),focus:T.ae()}`)
    expect(B, 'Escape closes the form', afterEsc.open === false)
    expect(B, 'closing with Escape returns focus to the button that opened the form', /Add book/.test(afterEsc.focus), afterEsc.focus)
    if (!afterEsc.open) await ev(`T.btn('Add book').focus(); T.btn('Add book').click(); await T.tick()`)
    await ev(`T.btn('Cancel').click(); await T.tick()`)
    const closed = await ev(`return {panel:!!T.q('.form-panel'),focus:T.ae()}`)
    expect(B, 'Cancel closes the form', closed.panel === false)
    expect(B, 'closing with Cancel returns focus to the button that opened the form', /Add book/.test(closed.focus), closed.focus)
    await ev(`T.btn('Add book').click(); await T.tick()`)
    await ev(`T.q('.icon-btn[aria-label="Close form"]').click(); await T.tick()`)
    expect(B, 'X button closes the form', (await ev(`return !!T.q('.form-panel')`)) === false)

    // Is a form visible when it is opened while the page is scrolled down?
    for (const [w, h, path, how, label] of [
      [1280, 700, '/books', `T.btn('Add book').click()`, 'Books: Add book'],
      [1920, 800, '/books', `T.btn('Add book').click()`, 'Books: Add book'],
      [1280, 700, '/members', `const c=T.qa('.member-card'); c[c.length-1].querySelector('.member-card__actions button').click()`, 'Members: Edit last card'],
      [1280, 700, '/loans', `T.btn('New checkout').click()`, 'Loans: New checkout'],
      [375, 667, '/books', `T.btn('Add book').click()`, 'Books: Add book'],
      [375, 667, '/members', `const c=T.qa('.member-card'); c[c.length-1].querySelector('.member-card__actions button').click()`, 'Members: Edit last card'],
    ]) {
      await vp(w, h)
      await goto(path)
      await ev(`window.scrollTo(0,99999); await T.tick(); ${how}; await T.tick(250)`)
      const v = await ev(`const p=T.q('.form-panel').getBoundingClientRect(); const bar=T.q('.topbar').getBoundingClientRect().bottom; return {panelTop:Math.round(p.top),topbarBottom:Math.round(bar),viewport:window.innerHeight,focusInPanel:T.q('.form-panel').contains(document.activeElement),pageOverflow:T.overflow()}`)
      expect(B, `${label} while scrolled down @${w}x${h}: form top is visible below the top bar and focused`, v.panelTop >= v.topbarBottom && v.panelTop < v.viewport - 100 && v.focusInPanel && v.pageOverflow <= 0, v)
      if (w === 1920) await shot('books-panel-1920')
      if (w === 375 && path === '/books') await shot('books-form-375')
    }
    await vp(1440, 900)
  })

  // ------------------------------------------------------------ MEMBERS
  await section('members', async () => {
    const M = 'members'
    await vp(1440, 900)
    await goto('/members')
    const api = await apiGet('/api/members' + qs({ page: 1, page_size: 24 }))
    const cards = await ev(`return T.qa('.member-card').map(c=>({name:c.querySelector('.member-card__name').textContent,email:c.querySelector('.member-card__email').textContent,status:(c.querySelector('.badge')?.textContent||'').trim(),loans:[...c.querySelectorAll('.member-card__meta div')].find(d=>d.querySelector('dt').textContent==='Active loans')?.querySelector('dd').textContent.trim()}))`)
    const total = cards.length
    const wantCards = api.items.map((m) => ({ name: m.full_name, email: m.email, status: m.status === 'active' ? 'Active' : m.status === 'suspended' ? 'Suspended' : m.status, loans: `${m.active_loans}${m.overdue_loans > 0 ? ` (${m.overdue_loans} overdue)` : ''}` }))
    expect(M, 'the directory shows the backend\'s members, in the backend\'s order, with name, email, status, and loans', total > 0 && JSON.stringify(cards) === JSON.stringify(wantCards), total ? { cards: total, firstCard: cards[0], firstFromBackend: wantCards[0] } : 'no cards')
    const m0 = await ev(`return {foot:T.foot(),banner:!!T.q('.notice--gold'),toggle:!!T.q('.segmented'),inactive:/\\bInactive\\b/.test(document.querySelector('main').innerText)}`)
    expect(M, 'the count under the cards gives the backend\'s total, and no sample data is left', m0.foot === `Showing 1–${api.items.length} of ${fmt(api.total)} members` && !m0.banner && !m0.toggle, m0)
    expect(M, 'member status uses the backend\'s words: "Suspended", never "Inactive"', !m0.inactive && cards.every((c) => ['Active', 'Suspended'].includes(c.status)), cards.map((c) => c.status).join(', '))

    const pickM = api.items[Math.min(1, api.items.length - 1)]
    const lateM = api.items[Math.max(0, api.items.length - 2)]
    const memberSearches = [
      [pickM.first_name.toLowerCase(), 'a first name'],
      [lateM.last_name.toUpperCase(), 'a surname typed in capitals'],
      [api.items[0].email.split('@')[1], 'an email domain'],
      [api.items[api.items.length - 1].email.split('@')[0] + '@', 'the first part of an email address'],
    ]
    for (const [q, why] of memberSearches) {
      const want = await apiGet('/api/members' + qs({ q, page: 1, page_size: 24 }))
      const r = await search(q)
      expect(M, `search by ${why} shows what the backend finds`, want.total > 0 && r.cards === want.items.length, { query: q, backendTotal: want.total, cards: r.cards })
    }
    const z = await search(NO_MATCH)
    expect(M, 'a search with no match shows a clear message', z.cards === 0 && z.empty === 'No matching members', z)
    await search('')

    await ev(`T.btn('Add member').click(); await T.tick()`)
    const a = await ev(`return {...T.panel(),labels:T.qa('.form-panel .field__label').map(l=>l.textContent)}`)
    expect(M, 'Add member opens an empty, disabled form with first name, last name, email, and phone', a.title === 'Add a member' && a.values.every((v) => v === '') && a.submitDisabled && a.notice && a.labels.join() === 'First name,Last name,Email,Phone', a)
    await ev(`T.qa('.member-card')[${Math.min(1, total - 1)}].querySelector('.member-card__actions button').click(); await T.tick()`)
    const ed = await ev(`return T.panel()`)
    expect(M, 'Edit pre-fills the form with that member\'s values from the backend', ed.title === 'Edit member' && JSON.stringify(ed.values) === JSON.stringify([pickM.first_name, pickM.last_name, pickM.email, pickM.phone ?? '']), { form: ed.values, backend: [pickM.first_name, pickM.last_name, pickM.email, pickM.phone] })
    await ev(`T.btn('Cancel').click(); await T.tick()`)
    const rm = await ev(`const b=T.qa('.member-card')[0].querySelectorAll('.member-card__actions button')[1]; b.click(); await T.tick(); return {cards:T.qa('.member-card').length,aria:b.getAttribute('aria-disabled')}`)
    expect(M, 'Remove is switched off and does nothing', rm.cards === total && rm.aria === 'true', rm)

    // Real mouse hover on the email
    const box = await ev(`const r=T.q('.member-card__email-wrap').getBoundingClientRect(); return {x:r.left+20,y:r.top+r.height/2}`)
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y })
    await sleep(350)
    const tip = await ev(`const t=T.q('.member-card__email-tip'); const cs=getComputedStyle(t); const r=t.getBoundingClientRect(); return {visibility:cs.visibility,opacity:cs.opacity,text:t.textContent,insideViewport:r.right<=window.innerWidth&&r.left>=0}`)
    expect(M, 'email tooltip appears on real mouse hover', tip.visibility === 'visible' && tip.text === cards[0].email, tip)
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 })
    await shot('members-real-1440')
    for (const w of [1440, 1280, 1024, 375]) {
      await vp(w, 900)
      await sleep(200)
      note(M, `emails cut off with "..." at ${w}px`, `${await ev(`return T.qa('.member-card__email').filter(e=>e.scrollWidth>e.clientWidth).length`)} of ${total}`, 'device')
    }
    await vp(1440, 900)
    note(M, 'keyboard Tab stops on the page (links, buttons, inputs, emails)', await ev(`return {total:T.qa('a[href],button,input,select,[tabindex="0"]').length,emailStops:T.qa('.member-card__email-wrap[tabindex="0"]').length,emailRole:T.q('.member-card__email-wrap').getAttribute('role')}`), 'human')
  })

  // ------------------------------------------------------------ LOANS
  await section('loans', async () => {
    const L = 'loans'
    await vp(1440, 900)
    await goto('/loans')
    const TABS = ['all', 'active', 'overdue', 'returned']
    const LABELS = { on_loan: 'On loan', due_soon: 'Due soon', overdue: 'Overdue', returned: 'Returned' }
    const ALLOWED = { all: Object.values(LABELS), active: ['On loan', 'Due soon', 'Overdue'], overdue: ['Overdue'], returned: ['Returned'] }
    const tabs = async () => ev(`return T.qa('.tabs__tab').map(t=>({label:t.childNodes[0].textContent.trim(),count:+t.querySelector('.tabs__count').textContent,pressed:t.getAttribute('aria-pressed')}))`)
    const readRows = `T.qa('.data-table tbody tr').map(tr=>({book:tr.querySelector('.cell-primary__title').textContent,member:tr.querySelector('.cell-primary__sub').textContent,due:tr.children[2].textContent.trim(),status:tr.children[4].textContent.trim()}))`
    const all = await apiGet('/api/loans' + qs({ status: 'all', page: 1, page_size: 25 }))
    const t0 = await tabs()
    expect(L, 'the four tabs are All, Checked out, Overdue, Returned, and their counts are the backend\'s counts', t0.map((t) => t.label).join() === 'All,Checked out,Overdue,Returned' && t0.map((t) => t.count).join() === TABS.map((k) => all.counts[k]).join(), { shown: t0.map((t) => t.count).join(), backend: TABS.map((k) => all.counts[k]).join() })
    const rows0 = await ev(`return ${readRows}`)
    const wantRows = all.items.map((l) => ({ book: l.book.title, member: l.member.full_name, status: LABELS[l.status] }))
    expect(L, 'the table shows the backend\'s loans, in the backend\'s order, with book, member, and status', rows0.length > 0 && JSON.stringify(rows0.map(({ book, member, status }) => ({ book, member, status }))) === JSON.stringify(wantRows), { rows: rows0.length, first: rows0[0], firstFromBackend: wantRows[0] })
    const od = await ev(`return T.qa('.data-table tbody tr').filter(tr=>tr.querySelector('.text-danger')).map(tr=>tr.children[2].textContent.trim())`)
    const wantOd = all.items.filter((l) => l.status === 'overdue')
    expect(L, 'every overdue loan has its due date highlighted, with the backend\'s count of days overdue', od.length === wantOd.length && wantOd.every((l, i) => od[i] && od[i].includes(`${l.days_overdue} ${l.days_overdue === 1 ? 'day' : 'days'} overdue`)), { highlighted: od, backend: wantOd.map((l) => l.days_overdue) })
    await shot('loans-real-1440')

    for (const [i, key] of TABS.entries()) {
      await ev(`T.qa('.tabs__tab')[${i}].click()`)
      await settle()
      const want = await apiGet('/api/loans' + qs({ status: key, page: 1, page_size: 25 }))
      const r = await ev(`return {rows:T.rows(),pressed:T.qa('.tabs__tab').map(t=>t.getAttribute('aria-pressed')).join(),statuses:[...new Set(T.qa('.data-table tbody tr td:nth-child(5)').map(td=>td.textContent))]}`)
      expect(L, `tab ${t0[i].label} shows the backend's loans for status "${key}", and only matching statuses`, r.rows === want.items.length && r.pressed.split(',')[i] === 'true' && r.statuses.every((s) => ALLOWED[key].includes(s)), { ...r, backendRows: want.items.length })
    }

    // The searches below are compared with the backend's answer for all statuses.
    await ev(`T.qa('.tabs__tab')[0].click()`)
    await settle()
    const firstLoan = all.items[0]
    const loanSearches = [
      [firstLoan.book.title.toLowerCase(), 'a book title'],
      [firstLoan.member.full_name.split(' ')[0].toLowerCase(), "a member's first name"],
      [all.items[Math.min(1, all.items.length - 1)].member.full_name.split(' ')[0].toUpperCase(), 'a first name typed in capitals'],
    ]
    for (const [q, why] of loanSearches) {
      const want = await apiGet('/api/loans' + qs({ status: 'all', q, page: 1, page_size: 25 }))
      const r = await search(q)
      const counts = await ev(`return T.qa('.tabs__count').map(c=>+c.textContent).join()`)
      expect(L, `search by ${why} shows what the backend finds`, want.total > 0 && r.rows === want.items.length, { query: q, backendTotal: want.total, rows: r.rows })
      expect(L, `the tab counts follow the search for ${why} (finding B6)`, counts === TABS.map((k) => want.counts[k]).join(), { query: q, shown: counts, backend: TABS.map((k) => want.counts[k]).join() })
    }
    // A search and a tab that have no loan in common.
    await search('')
    let pick = null
    for (const l of all.items) {
      const q = l.member.full_name.split(' ')[0].toLowerCase()
      const c = (await apiGet('/api/loans' + qs({ q, page_size: 1 }))).counts
      const emptyTab = [3, 2, 1].find((i) => c[TABS[i]] === 0)
      if (c.all > 0 && emptyTab !== undefined) { pick = { q, tab: emptyTab }; break }
    }
    if (pick) {
      await search(pick.q)
      await ev(`T.qa('.tabs__tab')[${pick.tab}].click()`)
      await settle()
      const combo = await ev(`return {rows:T.rows(),empty:T.empty()}`)
      expect(L, 'a search and a tab with no loan in common show a clear message', combo.rows === 0 && combo.empty === 'No matching loans', { ...combo, ...pick })
      await ev(`T.qa('.tabs__tab')[0].click()`)
      await settle()
    } else {
      rec(L, 'a search and a tab with no loan in common show a clear message', 'ERROR', 'no search in the current data leaves a tab empty')
    }
    // Dates are not searchable, by the backend's design (finding B5). The page must give the backend's answer.
    const dateText = rows0[0].due.split(' · ')[0]
    const dateApi = await apiGet('/api/loans' + qs({ status: 'all', q: dateText, page_size: 25 }))
    const dr = await search(dateText)
    expect(L, 'searching for a due date as the table shows it gives the backend\'s answer (dates are not searchable, by design; finding B5)', dr.rows === dateApi.items.length, { query: dateText, backendTotal: dateApi.total, rows: dr.rows })
    await search('')

    const act = await ev(`const bs=T.qa('.data-table tbody .btn[aria-disabled=true]'); if(bs[0]) bs[0].click(); await T.tick(); return {disabledActions:bs.length,rows:T.rows(),returnedDashes:T.qa('.data-table tbody td.cell-actions .text-muted').length}`)
    const returnedOnPage = all.items.filter((l) => l.status === 'returned').length
    expect(L, 'every unreturned loan has a switched-off "Mark returned", every returned loan a dash, and clicking does nothing', act.disabledActions === all.items.length - returnedOnPage && act.returnedDashes === returnedOnPage && act.rows === all.items.length, { ...act, returnedOnPage })

    await ev(`T.btn('New checkout').click(); await T.tick()`)
    const c = await ev(`return {...T.panel(),dateInputs:T.qa('.form-panel input[type=date]').length,dueRule:T.q('#loan-due-rule')?.textContent||null,names:T.qa('.form-panel input').map(i=>i.name)}`)
    expect(L, 'New checkout opens a form whose saving is switched off, with an explanation', c.title === 'New checkout' && c.submitDisabled && c.notice, c)
    expect(L, 'the checkout form has no due-date field: the server sets 14 days (finding B8)', c.dateInputs === 0 && /14 days/.test(c.dueRule || ''), { dateInputs: c.dateInputs, dueRule: c.dueRule })
    await shot('loans-checkout-1440')
  })

  // ------------------------------------------------------------ RESPONSIVE
  await section('responsive', async () => {
    const pages = ['/', '/books', '/members', '/loans']
    for (const [w, h] of [[1920, 1080], [1440, 900], [1280, 800], [1024, 768], [900, 800], [768, 1024], [414, 896], [375, 667], [320, 568]]) {
      const bad = []
      for (const p of pages) {
        await vp(w, h)
        await goto(p)
        const o = await ev(`return {ov:T.overflow(),status:T.inView(T.q('.backend-status'))&&T.q('.backend-status').getBoundingClientRect().right<=window.innerWidth,statusText:T.status()}`)
        if (o.ov > 0 || !o.status || o.statusText !== EXPECTED_STATUS) bad.push(`${p}:${JSON.stringify(o)}`)
      }
      expect('responsive', `${w}px: no sideways scrolling on any page; status label fully visible`, bad.length === 0, bad.join(' | '))
    }
    // Form panels open at each width
    for (const w of [1920, 1440, 1024, 768, 375, 320]) {
      const bad = []
      for (const [p, b] of [['/books', 'Add book'], ['/members', 'Add member'], ['/loans', 'New checkout']]) {
        await vp(w, 900)
        await goto(p)
        await ev(`T.btn(${JSON.stringify(b)}).click(); await T.tick(200)`)
        const o = await ev(`const t=T.q('.table-wrap'); return {ov:T.overflow(),tableScroll:t?t.scrollWidth-t.clientWidth:0,panel:T.panel().inView}`)
        if (o.ov > 0 || o.tableScroll > 0 || !o.panel) bad.push(`${p}:${JSON.stringify(o)}`)
      }
      expect('responsive', `${w}px with form open: nothing scrolls sideways, form visible`, bad.length === 0, bad.join(' | '))
    }
    // Sidebar / drawer behaviour
    await vp(1024, 768)
    await goto('/')
    const desk = await ev(`return {sidebarLeft:T.q('.sidebar').getBoundingClientRect().left,menuShown:getComputedStyle(T.q('.topbar__menu')).display!=='none',visibility:getComputedStyle(T.q('.sidebar')).visibility}`)
    expect('responsive', '1024px: sidebar visible, no menu button', desk.sidebarLeft === 0 && !desk.menuShown, desk)
    expect('responsive', '1024px: desktop sidebar links stay reachable (not hidden)', desk.visibility === 'visible', desk.visibility)
    await vp(375, 667)
    await goto('/')
    const m0 = await ev(`const s=T.q('.sidebar'); return {hidden:s.getBoundingClientRect().right<=0,menuShown:getComputedStyle(T.q('.topbar__menu')).display!=='none',expanded:T.q('.topbar__menu').getAttribute('aria-expanded'),visibility:getComputedStyle(s).visibility,inert:s.inert===true,ariaHidden:s.getAttribute('aria-hidden')}`)
    expect('responsive', '375px: sidebar hidden, menu button shown', m0.hidden && m0.menuShown && m0.expanded === 'false', m0)
    // Keyboard: where does the first Tab press go while the drawer is closed?
    await ev(`document.activeElement.blur(); window.scrollTo(0,0)`)
    const stops = []
    for (let i = 0; i < 6; i++) {
      await key('Tab', 9)
      stops.push(await ev(`return T.ae()`))
    }
    const hiddenStops = stops.filter((s) => /left=-/.test(s)).length
    rec('a11y', '375px, menu closed: Tab key lands on hidden off-screen menu links', hiddenStops === 0 ? 'PASS' : 'FAIL', { hiddenStops, firstSix: stops })
    await ev(`T.q('.topbar__menu').click(); await T.tick(350)`)
    const m1 = await ev(`return {left:T.q('.sidebar').getBoundingClientRect().left,expanded:T.q('.topbar__menu').getAttribute('aria-expanded'),label:T.q('.topbar__menu').getAttribute('aria-label'),scrim:getComputedStyle(T.q('.scrim')).display,focus:T.ae()}`)
    expect('responsive', '375px: menu button opens the drawer', m1.left === 0 && m1.expanded === 'true' && m1.scrim === 'block', m1)
    await shot('drawer-open-375')
    expect('a11y', '375px: opening the menu moves keyboard focus into it', await ev(`return T.q('.sidebar').contains(document.activeElement)`), m1.focus)
    await key('Escape', 27)
    const esc = await ev(`await T.tick(300); return {open:T.q('.shell').classList.contains('nav-open'),focus:T.ae(),visibility:getComputedStyle(T.q('.sidebar')).visibility}`)
    expect('a11y', '375px: Escape closes the menu and returns focus to the menu button', esc.open === false && /icon-btn/.test(esc.focus), esc)
    expect('a11y', '375px: the closed menu is hidden from keyboard and screen readers', esc.visibility === 'hidden', esc.visibility)
    // Re-open if Escape closed it, so the remaining drawer checks run as before.
    if (!esc.open) await ev(`T.q('.topbar__menu').click(); await T.tick(350)`)
    const fit = await ev(`const s=T.q('.sidebar'); return {scrolls:s.scrollHeight>s.clientHeight}`)
    expect('responsive', '375x667: drawer content fits', !fit.scrolls, fit)
    await ev(`T.q('.scrim').click(); await T.tick(350)`)
    expect('responsive', '375px: tapping outside closes the drawer', (await ev(`return T.q('.shell').classList.contains('nav-open')`)) === false)
    await ev(`T.q('.topbar__menu').click(); await T.tick(300); T.btn('Loans').click(); await T.tick(350)`)
    const m2 = await ev(`return {h1:T.h1(),open:T.q('.shell').classList.contains('nav-open')}`)
    expect('responsive', '375px: choosing a page navigates and closes the drawer', m2.h1 === 'Loans' && !m2.open, m2)
    // Phone on its side
    await vp(667, 375)
    await goto('/')
    await ev(`T.q('.topbar__menu').click(); await T.tick(350)`)
    const land = await ev(`const s=T.q('.sidebar'); const nav=s.querySelector('nav').getBoundingClientRect(); const f=s.querySelector('.sidebar__footer').getBoundingClientRect(); return {contentCutOff:s.scrollHeight>s.clientHeight,canScroll:getComputedStyle(s).overflowY,footerOverlapsNav:f.top<nav.bottom,footerBottom:Math.round(f.bottom),viewport:window.innerHeight}`)
    rec('responsive', '667x375 (phone sideways): drawer content fits', !land.contentCutOff && !land.footerOverlapsNav ? 'PASS' : 'FAIL', land)
    await shot('drawer-landscape-667x375')
    // Tables as cards on phones
    await vp(375, 667)
    await goto('/loans')
    const cards = await ev(`const td=T.qa('.data-table tbody tr')[0].children[1]; const tabs=T.q('.tabs'); return {tdDisplay:getComputedStyle(td).display,label:getComputedStyle(td,'::before').content,tabsHiddenPx:tabs.scrollWidth-tabs.clientWidth,tabsVScroll:tabs.scrollHeight>tabs.clientHeight,lastTabVisible:T.qa('.tabs__tab')[3].getBoundingClientRect().right<=window.innerWidth}`)
    expect('responsive', '375px: table rows become labelled cards', cards.tdDisplay === 'flex' && cards.label.includes('Checked out'), cards)
    expect('responsive', '375px: Loans tabs have no vertical scroll', !cards.tabsVScroll)
    note('responsive', '375px: is the "Returned" tab visible without swiping?', { visible: cards.lastTabVisible, hiddenPx: cards.tabsHiddenPx }, 'device')
    await shot('loans-375')
    await vp(320, 568)
    await goto('/books')
    await shot('books-320')
    await vp(375, 667)
    // 24px is the published minimum target size, which the script can judge.
    // Whether a target is comfortable to tap (often quoted as 44px) is judged
    // on a real phone, so anything under 44px is recorded as an observation.
    const under44 = {}
    for (const p of ['/books', '/loans']) {
      await goto(p)
      const heights = await ev(`const h=s=>{const e=T.q(s);return e?Math.round(e.getBoundingClientRect().height):null}; return {menuButton:h('.topbar__menu'),primaryButton:h('.btn--primary'),rowAction:h('.btn--sm'),previewToggle:h('.segmented__option'),filterTab:h('.tabs__tab'),search:h('.search__input')}`)
      const present = Object.entries(heights).filter(([, v]) => v !== null)
      expect('a11y', `${p} at 375px: every touch target is at least 24px tall`, present.length > 0 && present.every(([, v]) => v >= 24), heights)
      for (const [k, v] of present) if (v < 44) under44[k] = v
    }
    note('a11y', '375px: touch targets shorter than 44px (height in px)', under44, 'device')
    await vp(1440, 900)
  })

  // ------------------------------------------------------------ TABLE WIDTH SWEEP
  await section('tablewidth', async () => {
    for (const p of ['/books', '/loans']) {
      const out = []
      for (const w of [721, 768, 820, 900, 901, 960, 1024, 1080, 1100, 1152, 1200, 1280, 1366]) {
        await vp(w, 800)
        await goto(p)
        const px = await ev(`const t=T.q('.table-wrap'); return t.scrollWidth-t.clientWidth`)
        out.push(`${w}:${px}`)
      }
      const scrolling = out.filter((o) => +o.split(':')[1] > 0)
      rec('tablewidth', `${p} table fits its frame from 721px to 1366px (no form open)`, scrolling.length ? 'FAIL' : 'PASS', scrolling.length ? 'px hidden at width -> ' + scrolling.join(', ') : out.join(', '))
    }
    // The table should switch to cards exactly when it would not fit.
    for (const [w, want] of [[1024, 'cards'], [1280, 'table'], [850, 'table'], [760, 'cards']]) {
      await vp(w, 800)
      await goto('/books')
      const disp = await ev(`return getComputedStyle(T.qa('.data-table tbody tr')[0].children[1]).display`)
      expect('tablewidth', `/books at ${w}px is shown as ${want}`, want === 'cards' ? disp === 'flex' : disp === 'table-cell', `cell display: ${disp}`)
      if (w === 1024) await shot('books-cards-1024')
    }
    await vp(375, 667)
    for (const p of ['/books', '/members', '/loans']) {
      await goto(p)
      const n = await ev(`const e=T.q('.disabled-note'); if(!e) return null; const r=e.getBoundingClientRect(); return {text:e.textContent,fitsWidth:r.right<=window.innerWidth&&r.left>=0}`)
      expect('tablewidth', `${p} at 375px: the "turned off" explanation is shown and fits the screen`, !!n && n.fitsWidth, n)
    }
    await vp(1440, 900)
  })

  // ------------------------------------------------------------ ACCESSIBILITY
  await section('a11y', async () => {
    await vp(1440, 900)
    // The backend's request schemas, read from the saved specification, give
    // the field names each form must use (so validation messages can be
    // placed beside the right field).
    const SPEC = JSON.parse(readFileSync(join(process.cwd(), 'docs', 'openapi-473c12f.json'), 'utf8'))
    const FORM_SCHEMA = { '/books': 'BookCreate', '/members': 'MemberCreate', '/loans': 'LoanCreate' }
    const FORM_FIELDS = Object.fromEntries(Object.entries(FORM_SCHEMA).map(([p, n]) => [p, Object.keys(SPEC.components.schemas[n].properties)]))
    for (const p of ['/', '/books', '/members', '/loans', '/does-not-exist']) {
      await goto(p)
      if (p !== '/' && p !== '/does-not-exist') await ev(`T.qa('.page-header__actions button')[0].click(); await T.tick()`)
      const r = await ev(`
        const name=e=>(e.getAttribute('aria-label')||e.textContent||'').trim();
        const ctrls=T.qa('button,a[href]');
        const names=ctrls.map(name); const dup={}; names.forEach(n=>dup[n]=(dup[n]||0)+1);
        const fields=T.qa('input,select,textarea');
        return {
          headings:T.qa('h1,h2,h3,h4').map(h=>h.tagName+':'+h.textContent.trim().slice(0,24)),
          unnamedControls:ctrls.filter(c=>!name(c)).length,
          repeatedNames:Object.entries(dup).filter(([n,c])=>c>2).map(([n,c])=>n+' x'+c),
          unlabeledFields:fields.filter(f=>!(f.labels&&f.labels.length)&&!f.getAttribute('aria-label')).map(f=>f.id||f.type),
          fieldsWithoutName:fields.filter(f=>!f.name).length+'/'+fields.length,
          landmarks:{main:T.qa('main').length,nav:T.qa('nav:not(.pagination)').length,pagingUnnamed:T.qa('nav.pagination:not([aria-label])').length,header:T.qa('header').length,aside:T.qa('aside').length},
          formFieldNames:T.qa('.form-panel input,.form-panel select,.form-panel textarea').map(f=>f.name),
          lang:document.documentElement.lang,
          skipLink:!!T.qa('a[href^="#"]').length,
          svgsNotHidden:T.qa('svg:not([aria-hidden=true])').length,
          tableCaption:T.q('table caption')?.textContent||null,
          thScope:T.qa('th:not([scope])').length,
        }`)
      const levels = r.headings.map((h) => +h[1])
      const skips = levels.some((l, i) => i > 0 && l > levels[i - 1] + 1)
      expect('a11y', `${p}: exactly one main heading`, levels.filter((l) => l === 1).length === 1, r.headings.join(' | ') || '(no headings)')
      expect('a11y', `${p}: headings start at level 1 and do not skip a level`, levels[0] === 1 && !skips, r.headings.join(' | ') || '(no headings)')
      expect(
        'a11y',
        `${p}: every button, link, field, and table header is named or labelled`,
        r.unnamedControls === 0 && r.unlabeledFields.length === 0 && r.thScope === 0 && r.svgsNotHidden === 0,
        { unnamedControls: r.unnamedControls, unlabeledFields: r.unlabeledFields, tableHeadersWithoutScope: r.thScope, iconsNotHidden: r.svgsNotHidden },
      )
      expect('a11y', `${p}: one main region, one site navigation region, every page-number navigation is named, and the page language is set`, r.landmarks.main === 1 && r.landmarks.nav === 1 && r.landmarks.pagingUnnamed === 0 && r.lang === 'en', { ...r.landmarks, lang: r.lang })
      if (FORM_FIELDS[p]) {
        expect('a11y', `${p}: the form's field names are the backend's request field names (${FORM_SCHEMA[p]})`, JSON.stringify(r.formFieldNames) === JSON.stringify(FORM_FIELDS[p]), { form: r.formFieldNames, backend: FORM_FIELDS[p] })
      }
      if (['/books', '/members', '/loans'].includes(p)) {
        expect('a11y', `${p}: no button or link name is repeated more than twice`, r.repeatedNames.length === 0, r.repeatedNames.join(', '))
        const d = await ev(`const bs=T.qa('[aria-disabled=true]'); const ok=bs.filter(b=>{const n=document.getElementById(b.getAttribute('aria-describedby'));return n&&n.offsetParent!==null&&/backend/i.test(n.textContent)}); return {disabled:bs.length,explained:ok.length,example:bs[0]?.getAttribute('aria-label'),note:T.q('.disabled-note')?.textContent||null}`)
        expect('a11y', `${p}: every switched-off action points to a visible explanation`, d.disabled === d.explained && (p === '/books' || d.disabled > 0), d)
      }
    }

    // Skip link: first Tab stop, visible when focused, and it moves focus to the main content.
    await goto('/books')
    await ev(`document.activeElement.blur(); window.scrollTo(0,0)`)
    await key('Tab', 9)
    const sk = await ev(`const e=document.activeElement; const r=e.getBoundingClientRect(); return {text:(e.textContent||'').trim().slice(0,30),isSkip:/skip/i.test(e.textContent||''),visible:r.top>=0&&r.left>=0&&r.width>1&&r.height>1}`)
    await key('Enter', 13, '\r')
    const skAfter = await ev(`await T.tick(150); const e=document.activeElement; return {focusInMain:e.tagName==='MAIN'||!!e.closest('main'),path:location.pathname}`)
    expect('a11y', 'the first Tab stop is a visible "skip to main content" link that moves focus to the main content', sk.isSkip && sk.visible && skAfter.focusInMain && skAfter.path === '/books', { firstTabStop: sk, afterEnter: skAfter })
    // Colour contrast
    const pairs = {
      '/': ['.stat-card__detail', '.stat-card__label', '.stat-card__value', '.page-header__description', '.brand__sub', '.nav__link:not(.active)', '.nav__link.active', '.backend-status', '.checklist li:not(.is-done)', '.section-card__text', '.section-card__link', '.sidebar__footer-muted'],
      '/books': ['.data-table th', '.cell-primary__sub', '.table-footnote', '.badge--success', '.read-only-label', '.disabled-note', '.pagination__status', '.pagination .btn--secondary:not(:disabled)', '.btn--primary', '.data-table td.mono'],
      '/members': ['.member-card__email', '.member-card__meta dt', '.btn--ghost:not([aria-disabled])', '.btn[aria-disabled=true]', '.badge--warning', '.text-danger'],
      '/loans': ['.badge--danger', '.badge--warning', '.badge--brand', '.text-danger', '.tabs__tab[aria-pressed=false]', '.tabs__tab[aria-pressed=true]', '.tabs__count'],
    }
    const contrast = []
    for (const [p, sels] of Object.entries(pairs)) {
      await goto(p)
      for (const s of sels) {
        const c = await ev(`return T.contrast(T.q(${JSON.stringify(s)}))`)
        if (!c) { contrast.push({ p, s, missing: true }); continue }
        const large = c.px >= 24 || (c.px >= 18.66 && c.weight >= 700)
        contrast.push({ p, s, ratio: c.ratio, px: c.px, need: large ? 3 : 4.5, ok: c.ratio >= (large ? 3 : 4.5) })
      }
    }
    await goto('/books')
    await ev(`T.btn('Add book').click(); await T.tick()`)
    for (const s of ['.field__label', '.field__hint', '.notice--muted p', '.btn--primary:disabled', '.panel__subtitle', '.form-panel .btn--secondary']) {
      const c = await ev(`return T.contrast(T.q(${JSON.stringify(s)}))`)
      if (c) contrast.push({ p: '/books form', s, ratio: c.ratio, px: c.px, need: 4.5, ok: c.ratio >= 4.5 })
    }
    await ev(`T.btn('Cancel').click(); T.set(T.q('.search__input'),'zzqxj')`)
    for (let i = 0; i < 30 && !(await ev(`return !!T.q('.empty-state__title')`)); i++) await sleep(100)
    for (const s of ['.empty-state__message', '.empty-state__title']) {
      const c = await ev(`return T.contrast(T.q(${JSON.stringify(s)}))`)
      if (c) contrast.push({ p: '/books empty', s, ratio: c.ratio, px: c.px, need: 4.5, ok: c.ratio >= 4.5 })
    }
    const ph = await ev(`const i=T.q('.search__input'); return getComputedStyle(i,'::placeholder').color`)
    const phRatio = contrastOnWhite(ph)
    expect('a11y', 'search placeholder text meets the 4.5:1 contrast guideline', phRatio >= 4.5, `${phRatio}:1 (${ph})`)
    for (const c of contrast) rec('contrast', `${c.p} ${c.s}`, c.missing ? 'ERROR' : c.ok ? 'PASS' : 'FAIL', c.missing ? 'element not found' : `${c.ratio}:1 at ${c.px}px (needs ${c.need}:1)`)

    // Focus indicator
    await goto('/books')
    await ev(`document.activeElement.blur()`)
    await key('Tab', 9)
    await key('Tab', 9)
    // An outline (unlike a shadow) is still drawn in Windows high-contrast mode.
    const f = await ev(`const e=document.activeElement; const cs=getComputedStyle(e); return {on:T.ae(),style:cs.outlineStyle,width:parseFloat(cs.outlineWidth),color:cs.outlineColor}`)
    const hasOutline = f.style !== 'none' && f.width >= 2
    expect('a11y', 'keyboard focus indicator is a solid outline at least 2px wide', hasOutline, f)
    const ringRatio = hasOutline ? contrastOnWhite(f.color) : 0
    expect('a11y', 'keyboard focus outline has at least 3:1 contrast against white', ringRatio >= 3, hasOutline ? `${ringRatio}:1 (${f.color})` : 'no outline to measure')
    const reducesMotion = await ev(`return [...document.styleSheets].some(s=>{try{return [...s.cssRules].some(r=>r.conditionText&&r.conditionText.includes('prefers-reduced-motion'))}catch{return false}})`)
    expect('a11y', 'animations are turned down when the system asks for reduced motion', reducesMotion === true, `reduced-motion rule present: ${reducesMotion}`)

    // Windows contrast themes, as the browser emulates them (finding A11).
    // A real contrast theme may use other colors; the point is that the
    // selected tab is drawn differently from the rest.
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] })
    await goto('/loans')
    const hc = await ev(`const u=s=>{const e=T.q(s);return e?getComputedStyle(e).borderBottomColor:null}; return {emulated:matchMedia('(forced-colors: active)').matches,selected:u('.tabs__tab[aria-pressed=true]'),others:[...new Set(T.qa('.tabs__tab[aria-pressed=false]').map(e=>getComputedStyle(e).borderBottomColor))]}`)
    await send('Emulation.setEmulatedMedia', { features: [] })
    expect('a11y', 'high-contrast mode (emulated): the selected Loans tab is underlined in a different color from the other tabs', hc.emulated && !!hc.selected && hc.others.length > 0 && !hc.others.includes(hc.selected), hc)
  })

  // ------------------------------------------------------------ REUSABLE PIECES
  // Loading indicator, error message, and delete confirmation, shown on a
  // development-only preview page. That page is left out of the production
  // build on purpose, so these checks are skipped there.
  await section('components', async () => {
    await vp(1440, 900)
    await goto('/preview/components')
    let h1 = null
    for (let i = 0; i < 30; i++) {
      h1 = await ev(`return T.h1()`)
      if (h1 === 'Component preview') break
      await sleep(100)
    }
    if (h1 !== 'Component preview') {
      skipped.push('The component preview page is not in this build (expected for a production build), so its checks were not run.')
      return
    }
    const C = 'components'
    const page = await ev(`return {notice:T.q('.notice--gold')?.textContent||'',inNav:T.qa('.nav__link').some(a=>/preview/i.test(a.getAttribute('href')||'')),title:document.title,levels:T.qa('h1,h2,h3,h4').map(h=>+h.tagName[1])}`)
    expect(C, 'the preview page says it is for development review only and is not linked from the menu', /development review only/i.test(page.notice) && /not part of the application/i.test(page.notice) && !page.inNav, page)
    expect(C, 'the preview page has one main heading and no skipped heading levels', page.levels.filter((l) => l === 1).length === 1 && !page.levels.some((l, i) => i > 0 && l > page.levels[i - 1] + 1), page.levels.join(','))

    const loading = await ev(`const e=T.q('.loading'); return e?{role:e.getAttribute('role'),text:e.textContent.trim(),spinnerHidden:e.querySelector('.loading__spinner')?.getAttribute('aria-hidden'),spinning:getComputedStyle(e.querySelector('.loading__spinner')).animationName}:null`)
    expect(C, 'loading indicator: announced as a status, with words as well as a spinner', !!loading && loading.role === 'status' && loading.text.length > 0 && loading.spinnerHidden === 'true' && loading.spinning !== 'none', loading)
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
    const still = await ev(`return {animation:getComputedStyle(T.q('.loading__spinner')).animationName,text:T.q('.loading').textContent.trim()}`)
    await send('Emulation.setEmulatedMedia', { features: [] })
    expect(C, 'loading indicator: with reduced motion (emulated) the spinner stops and the words remain', still.animation === 'none' && still.text.length > 0, still)

    const err0 = await ev(`const e=T.q('.error-message'); return e?{role:e.getAttribute('role'),title:e.querySelector('.error-message__title')?.textContent||'',retry:e.querySelector('button')?.textContent.trim()||null,count:T.q('#retry-count').textContent}:null`)
    await ev(`T.q('.error-message button').click(); await T.tick()`)
    const err1 = await ev(`return T.q('#retry-count').textContent`)
    expect(C, 'error message: announced as an alert, with a title and a working "Try again" button', !!err0 && err0.role === 'alert' && err0.title.length > 0 && err0.retry === 'Try again' && /0 times/.test(err0.count) && /1 time\b/.test(err1), { ...err0, afterOneClick: err1 })

    const dlg = `T.q('dialog.confirm-dialog')`
    const closedAtStart = await ev(`return ${dlg}.open`)
    await ev(`const b=T.btn('Show delete confirmation'); b.focus(); b.click(); await T.tick(150)`)
    const open = await ev(`const d=${dlg}; const t=document.getElementById(d.getAttribute('aria-labelledby')); return {open:d.open,modal:d.matches(':modal'),named:(t?.textContent||'').length>0,described:!!document.getElementById(d.getAttribute('aria-describedby')),focus:(document.activeElement.textContent||'').trim(),focusInside:d.contains(document.activeElement),buttons:[...d.querySelectorAll('button')].map(b=>b.textContent.trim())}`)
    expect(C, 'delete confirmation: closed until asked for, then opens as a named modal dialog', closedAtStart === false && open.open && open.modal && open.named && open.described, { closedAtStart, ...open })
    expect(C, 'delete confirmation: keyboard focus starts on Cancel, not on Delete', open.focusInside && open.focus === 'Cancel' && open.buttons.join() === 'Cancel,Delete', open)
    // After the last button, a browser's own modal dialog lets Tab move on to
    // the browser's toolbar and then back into the dialog. What must never
    // happen is focus landing on the page behind the dialog.
    const stops = []
    for (let i = 0; i < 6; i++) {
      await key('Tab', 9)
      stops.push(await ev(`const a=document.activeElement; const d=${dlg}; return d.contains(a)?'dialog: '+(a.textContent||'').trim():(a===document.body||a===document.documentElement?'browser (outside the page)':'PAGE BEHIND: '+T.ae())`))
    }
    expect(C, 'delete confirmation: while it is open, the Tab key never reaches the page behind it', stops.every((s) => !s.startsWith('PAGE BEHIND')) && stops.some((s) => s === 'dialog: Cancel') && stops.some((s) => s === 'dialog: Delete'), stops.join(' -> '))
    const colors = []
    for (const s of ['.confirm-dialog .btn--danger', '.confirm-dialog .btn--secondary', '.confirm-dialog__title', '.confirm-dialog__message', '.error-message__title', '.error-message__text', '.loading__label', '.preview-result']) {
      const c = await ev(`return T.contrast(T.q(${JSON.stringify(s)}))`)
      colors.push({ s, ratio: c ? c.ratio : null, ok: !!c && c.ratio >= 4.5 })
    }
    expect(C, 'loading, error, and confirmation text all meet the 4.5:1 contrast guideline', colors.every((c) => c.ok), colors.map((c) => `${c.s} ${c.ratio}:1`).join(' | '))
    await key('Escape', 27)
    const esc = await ev(`await T.tick(150); return {open:${dlg}.open,outcome:T.q('#confirm-outcome').textContent,focus:(document.activeElement.textContent||'').trim()}`)
    expect(C, 'delete confirmation: Escape cancels, closes the dialog, and returns focus to the button that opened it', esc.open === false && /cancelled/i.test(esc.outcome) && esc.focus === 'Show delete confirmation', esc)
    await ev(`const b=T.btn('Show delete confirmation'); b.focus(); b.click(); await T.tick(150); [...${dlg}.querySelectorAll('button')].find(b=>b.textContent.trim()==='Delete').click(); await T.tick(150)`)
    const yes = await ev(`return {open:${dlg}.open,outcome:T.q('#confirm-outcome').textContent,focus:(document.activeElement.textContent||'').trim()}`)
    expect(C, 'delete confirmation: Delete reports the choice, closes the dialog, and returns focus', yes.open === false && /confirmed/i.test(yes.outcome) && yes.focus === 'Show delete confirmation', yes)

    await vp(375, 667)
    await goto('/preview/components')
    for (let i = 0; i < 30 && (await ev(`return T.h1()`)) !== 'Component preview'; i++) await sleep(100)
    await ev(`const b=T.btn('Show delete confirmation'); b.scrollIntoView({block:'center'}); b.click(); await T.tick(150)`)
    const small = await ev(`const r=${dlg}.getBoundingClientRect(); return {overflow:T.overflow(),dialogLeft:Math.round(r.left),dialogRight:Math.round(r.right),dialogTop:Math.round(r.top),dialogBottom:Math.round(r.bottom),screen:[window.innerWidth,window.innerHeight]}`)
    expect(C, '375px: the preview page does not scroll sideways and the dialog fits on the screen', small.overflow <= 0 && small.dialogLeft >= 0 && small.dialogRight <= small.screen[0] && small.dialogTop >= 0 && small.dialogBottom <= small.screen[1], small)
    await shot('confirm-dialog-375')
    await key('Escape', 27)
    await vp(1440, 900)
    await goto('/preview/components')
    for (let i = 0; i < 30 && (await ev(`return T.h1()`)) !== 'Component preview'; i++) await sleep(100)
    await shot('component-preview-1440')
  })

  ws.close()
} catch (err) {
  rec('harness', 'test run aborted', 'ERROR', String(err.stack || err).slice(0, 500))
} finally {
  edge.kill()
  await sleep(500)
  try {
    rmSync(PROFILE, { recursive: true, force: true })
  } catch {
    /* the browser may still be releasing files; the temp folder is harmless */
  }
}

const resultsFile = join(OUT, 'ui-check-results.json')
writeFileSync(resultsFile, JSON.stringify({ ranAt: new Date().toISOString(), base: BASE, api: API, backend: backendHealth, browser: browserVersion, skipped, results, consoleMsgs, expectedNetworkErrors }, null, 2))
const count = (s) => results.filter((r) => r.status === s).length
console.log(`BROWSER ${browserVersion}`)
console.log(`TOTAL ${results.length} | PASS ${count('PASS')} | FAIL ${count('FAIL')} | NOTE ${count('NOTE')} | ERROR ${count('ERROR')}`)
for (const s of skipped) console.log(`SKIPPED: ${s}`)
const needsCount = (n) => results.filter((r) => r.status === 'NOTE' && r.needs === n).length
console.log(`OBSERVATIONS (not judged by this script): ${count('NOTE')} = ${needsCount('backend')} ${NEEDS.backend} + ${needsCount('device')} ${NEEDS.device} + ${needsCount('human')} ${NEEDS.human}`)
console.log(`BACKEND ${backendHealth ? `answering at ${API}: ${backendHealth.books} books, server date ${backendHealth.as_of}` : `not answering at ${API}`}`)
console.log(`CONSOLE errors/warnings: ${consoleMsgs.length} (plus ${expectedNetworkErrors} expected network errors during the simulated outage)`)
for (const m of consoleMsgs.slice(0, 15)) console.log('  [' + m.type + '] ' + m.text)
for (const r of results) if (r.status !== 'PASS') console.log(`${r.status}${r.needs ? ' (' + NEEDS[r.needs] + ')' : ''} | ${r.area} | ${r.name} | ${r.detail}`)
console.log('--- PASSED ---')
for (const r of results) if (r.status === 'PASS') console.log(`PASS | ${r.area} | ${r.name}`)
console.log(`\nResults saved to ${resultsFile}`)

// Optional: compare with an earlier run, matching checks by area + name.
if (COMPARE) {
  const before = JSON.parse(readFileSync(COMPARE, 'utf8').replace(/^﻿/, '')).results
  const keyOf = (r) => `${r.area} | ${r.name}`
  const old = new Map(before.map((r) => [keyOf(r), r]))
  const now = new Map(results.map((r) => [keyOf(r), r]))
  const lines = { fixed: [], broken: [], otherStatus: [], noteChanged: [], added: [], removed: [] }
  let same = 0
  for (const [k, r] of now) {
    const o = old.get(k)
    if (!o) lines.added.push(`${r.status} | ${k}`)
    else if (o.status !== r.status) {
      if (r.status === 'PASS') lines.fixed.push(`${o.status} -> PASS | ${k}`)
      else if (o.status === 'PASS') lines.broken.push(`PASS -> ${r.status} | ${k} | ${r.detail}`)
      else lines.otherStatus.push(`${o.status} -> ${r.status} | ${k}`)
    } else if (r.status === 'NOTE' && o.detail !== r.detail) lines.noteChanged.push(`${k}\n      before: ${o.detail}\n      after:  ${r.detail}`)
    else same++
  }
  for (const [k, o] of old) if (!now.has(k)) lines.removed.push(`${o.status} | ${k}`)
  console.log(`\n=== COMPARISON with ${COMPARE} ===`)
  console.log(`Earlier run: ${before.length} checks. This run: ${results.length} checks. Unchanged: ${same}.`)
  const show = (title, arr) => {
    console.log(`\n${title}: ${arr.length}`)
    for (const l of arr) console.log('  ' + l)
  }
  show('NEWLY PASSING (was failing)', lines.fixed)
  show('NEWLY FAILING (was passing) - regressions', lines.broken)
  show('Other status changes', lines.otherStatus)
  show('Observations whose value changed', lines.noteChanged)
  show('Checks added since the earlier run', lines.added)
  show('Checks no longer present', lines.removed)
}

process.exit(count('FAIL') + count('ERROR') > 0 ? 1 : 0)
