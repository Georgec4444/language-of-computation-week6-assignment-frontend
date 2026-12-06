// Real outage and recovery, against the ISOLATED test backend only.
// Stops and starts the container named week6-library-test-api-1 (never the
// presentation backend), and watches what the app (served on 4173, pointed
// at port 8001) does. Usage: node recovery.mjs <edge.exe> <docker.exe> <outDir>
import { execFileSync, spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const [EDGE, DOCKER, OUT] = process.argv.slice(2)
const CONTAINER = 'week6-library-test-api-1'
const APP = 'http://localhost:4173'
const PORT = 9391
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const log = (...a) => console.log(new Date().toTimeString().slice(0, 8), ...a)
const docker = (...args) => execFileSync(DOCKER, args, { encoding: 'utf8' }).trim()
if (!docker('inspect', '--format', '{{.Name}} {{index .Config.Labels "com.docker.compose.project"}}', CONTAINER).includes('week6-library-test')) throw new Error('not the test container')
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'rec-'))}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
async function getJson(path, opts) { for (let i = 0; i < 80; i++) { try { return await (await fetch(`http://127.0.0.1:${PORT}${path}`, opts)).json() } catch { await sleep(250) } } }
const results = []
const check = (name, ok, detail) => { results.push({ name, ok, detail }); log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(detail)) }
try {
  await getJson('/json/version'); const t = await getJson('/json/new?about:blank', { method: 'PUT' })
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r))
  let id = 0; const pending = new Map()
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)(m.result ?? m.error); pending.delete(m.id) } }
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })
  const ev = async (expr) => (await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result?.value
  const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, `${name}.png`), Buffer.from(r.data, 'base64')) }
  const state = () => ev(`return {label:document.querySelector('.backend-status__label')?.textContent, rows:document.querySelectorAll('.data-table tbody tr').length, alert:document.querySelector('.error-message__text')?.textContent||null}`)
  await send('Page.enable'); await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: APP + '/books' }); await sleep(2500)
  check('before: connected, books listed', (await state()).label === 'Backend connected' && (await state()).rows === 25, await state())

  log('stopping', CONTAINER); const t0 = Date.now(); docker('stop', CONTAINER); log(`stopped after ${Date.now() - t0} ms`)
  await ev(`window.dispatchEvent(new Event('focus'))`); await sleep(1500)
  const s1 = await state()
  check('backend stopped: the indicator says "Backend unavailable"; the rows already on screen stay', s1.label === 'Backend unavailable' && s1.rows === 25, s1)
  await send('Page.navigate', { url: APP + '/loans' }); await sleep(2500)
  const s2 = await state()
  check('backend stopped: a page opened now shows "Cannot reach the library server" with Try again, not a blank page', s2.label === 'Backend unavailable' && /cannot reach/i.test(s2.alert || '') && (await ev(`return !!document.querySelector('.error-message__retry')`)), s2)
  await shot('recovery-backend-stopped-1440')

  log('starting', CONTAINER); const t1 = Date.now(); docker('start', CONTAINER)
  let healthyAt = null
  for (let i = 0; i < 120; i++) { try { const h = await (await fetch('http://127.0.0.1:8001/api/health')).json(); if (h.status === 'ok') { healthyAt = Date.now() - t1; break } } catch { /* starting */ } await sleep(500) }
  log(`healthy again after ${healthyAt} ms`)
  check('the test backend is healthy again after restarting', healthyAt !== null, { ms: healthyAt })
  await ev(`document.querySelector('.error-message__retry').click()`); await sleep(1500)
  await ev(`window.dispatchEvent(new Event('focus'))`); await sleep(1500)
  const s3 = await state()
  check('after "Try again": the loans are listed and the indicator says "Backend connected"; no reload of the page was needed', s3.label === 'Backend connected' && s3.rows > 0 && !s3.alert, s3)
  await shot('recovery-backend-back-1440')
  ws.close()
} finally {
  edge.kill()
  try { docker('start', CONTAINER) } catch { /* already running */ }
}
writeFileSync(join(OUT, 'recovery-results.json'), JSON.stringify(results, null, 2))
console.log(`RECOVERY ${results.filter((r) => r.ok).length} of ${results.length} passed`)
