// Focused UI contract. UR_FIXTURE_MEDIA=1 isolates pending illustration/media
// dependencies at browser boundaries ONLY; never certifies media integration.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getLesson } from '../lessons.js';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const lesson = getLesson('?list=2026-11-21');
const fixture = process.env.UR_FIXTURE_MEDIA === '1';
const server = http.createServer(async (req, res) => {
  const file = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
  if (file.includes('..')) { res.writeHead(404).end(); return; }
  try {
    const body = await fs.readFile(path.join(root, file));
    res.writeHead(200, { 'Content-Type': ({ '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.mp3':'audio/mpeg' })[path.extname(file)] }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ headless:true });
const report = { fixture, mediaVerified:false, cases:[] };
async function check(name, fn) {
  if (process.env.UR_CASE && process.env.UR_CASE !== name) return;
  const context = await browser.newContext({ viewport:{ width:320, height:740 }, reducedMotion:'reduce' });
  const page = await context.newPage(); page.setDefaultTimeout(4000);
  const errors = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (new URL(r.url()).origin !== new URL(base).origin) external.push(r.url()); });
  if (fixture) {
    await page.route('**/illustrations.js', async route => {
      const source = await fs.readFile(path.join(root, 'illustrations.js'), 'utf8');
      await route.fulfill({ contentType:'text/javascript', body:source.replace('illustrations.get(id) ?? null', "illustrations.get(id) ?? { src:'./images/words/meat.svg', alt:'Ilustración de prueba: integración pendiente.' }") });
    });
  }
  await page.addInitScript(() => {
    window.qaAudio = []; window.qaNative = [];
    window.Audio = class {
      constructor(src) { this.src = src; this.paused = true; window.qaAudio.push(this); }
      play() { this.paused = false; return Promise.resolve(); }
      pause() { this.paused = true; }
    };
    Object.defineProperty(window, 'speechSynthesis', { value:{ getVoices:() => [], addEventListener() {}, cancel() {}, speak(u) { window.qaNative.push(u.text); } } });
  });
  try {
    await page.goto(`${base}?list=${lesson.id}`, { waitUntil:'domcontentloaded' });
    await page.getByRole('button', { name:'Quitar todas', exact:true }).waitFor();
    await fn(page);
    assert.deepEqual(errors, []); assert.deepEqual(external, []);
    report.cases.push({ name, passed:true }); console.log('PASS', name);
  } catch (e) {
    report.cases.push({ name, passed:false, error:e.message, pageErrors:errors }); console.error('FAIL', name, e.message);
  } finally { await context.close(); }
}
async function hidden(page) {
  assert.equal(await page.locator('.phonetics').count(), 0);
  assert.doesNotMatch(await page.locator('#main').ariaSnapshot(), /Fonética|Sonido ur|Sonido o|ɜː|əʊ/);
}
async function revealed(page, item) {
  assert.equal(await page.locator('.phonetics').count(), 1);
  assert.ok(await page.getByText(`Fonética /${item.ipa}/`, { exact:true }).isVisible());
  assert.ok(await page.getByRole('button', { name:item.phonicsLabel, exact:true }).isVisible());
}
try {
  await check('learn_reveal_hidden_retrieval_and_special_words', async page => {
    await page.locator('.mode-row').filter({ hasText:/^Aprender/ }).click();
    for (const [index, item] of lesson.words.entries()) {
      await hidden(page);
      await page.getByRole('button', { name:'Mostrar la palabra', exact:true }).click();
      await revealed(page, item);
      if (index === 0 && process.env.QA_SCREENSHOT) await page.screenshot({ path:process.env.QA_SCREENSHOT, fullPage:true });
      if (item.pattern) await page.locator('.family-buttons button').click();
      else assert.equal(await page.locator('.family-buttons button').count(), 0);
      await page.getByRole('button', { name:item.phonicsLabel, exact:true }).click();
      assert.equal(await page.evaluate(() => window.qaAudio.at(-1).src), `audio/phonics/${item.phonicsSound}.mp3`);
      await page.getByRole('button', { name:'Ocultar y escribir', exact:true }).click();
      await hidden(page);
      assert.ok(await page.evaluate(() => window.qaAudio.every(a => a.paused)), 'hide cancels the revealed sound');
      await page.locator('#answer').fill(item.word);
      await page.getByRole('button', { name:'Comprobar', exact:true }).click();
      await revealed(page, item);
      await page.getByRole('button', { name:index === lesson.words.length - 1 ? 'Terminar' : 'Siguiente palabra', exact:true }).click();
    }
  });
  await check('practice_reveal_cancellation_and_quiet_failure', async page => {
    await page.getByRole('button', { name:'Quitar todas', exact:true }).click();
    await page.getByRole('checkbox', { name:'fur', exact:true }).check();
    await page.getByRole('button', { name:'Practicar 1 palabra', exact:true }).click();
    await hidden(page);
    for (let i = 0; i < 2; i++) {
      await page.locator('#answer').fill('tryagain');
      await page.getByRole('button', { name:'Comprobar', exact:true }).click();
      if (i === 0) await hidden(page);
    }
    await revealed(page, lesson.words[0]);
    await page.getByRole('button', { name:'Sonido ur', exact:true }).click();
    await page.evaluate(() => window.qaAudio.at(-1).onerror());
    assert.match(await page.locator('#audio-note').innerText(), /sonido no está disponible/);
    assert.deepEqual(await page.evaluate(() => window.qaNative), []);
    await page.getByRole('button', { name:'Sonido ur', exact:true }).click();
    await page.getByRole('button', { name:'Ocultar y escribir', exact:true }).click();
    await hidden(page);
    assert.ok(await page.evaluate(() => window.qaAudio.every(a => a.paused)), 'practice hide cancels phoneme');
    await page.locator('#answer').fill('fur');
    await page.getByRole('button', { name:'Comprobar', exact:true }).click();
    await revealed(page, lesson.words[0]);
  });
  await check('notebook_compare_is_the_gate', async page => {
    await page.getByRole('button', { name:'Quitar todas', exact:true }).click();
    await page.getByRole('checkbox', { name:'only', exact:true }).check();
    await page.getByRole('button', { name:/Cuaderno con lápiz/ }).click();
    await hidden(page);
    await page.getByRole('button', { name:'Comparar', exact:true }).click();
    await revealed(page, lesson.words[8]);
  });
  await check('assessment_hides_phonetics_until_submitted_results', async page => {
    await page.locator('.mode-row').filter({ hasText:/^Simulacro tranquilo/ }).click();
    for (let i = 0; i < lesson.words.length; i++) {
      await hidden(page);
      await page.locator('#answer').fill('tryagain');
      await page.locator('#answer-form button[type=submit]').click();
    }
    await hidden(page);
    assert.equal(await page.evaluate(() => window.qaAudio.some(a => a.src.includes('/phonics/'))), false);
    await page.getByRole('button', { name:'Entregar simulacro', exact:true }).click();
    assert.equal(await page.locator('.phonetics').count(), lesson.words.length);
    for (const item of lesson.words) assert.ok(await page.getByText(`Fonética /${item.ipa}/`, { exact:true }).isVisible());
    for (const size of ['100%', '200%']) {
      await page.evaluate(size => document.documentElement.style.fontSize = size, size);
      const layout = await page.evaluate(() => ({
        width:document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth,
        controls:[...document.querySelectorAll('.phonetics button')].map(n => {
          const b = n.getBoundingClientRect(); return { width:b.width, height:b.height, right:b.right };
        }),
      }));
      assert.ok(layout.scroll <= layout.width + 1, `${size}: results must not overflow`);
      assert.ok(layout.controls.every(b => b.width >= 48 && b.height >= 48 && b.right <= layout.width + 1), `${size}: phoneme controls stay usable`);
    }
  });
} finally {
  await browser.close(); await new Promise(resolve => server.close(resolve));
  if (process.env.QA_REPORT) await fs.writeFile(process.env.QA_REPORT, JSON.stringify(report, null, 2));
}
assert.ok(report.cases.length > 0, 'no empty filtered gate');
if (report.cases.some(c => !c.passed)) process.exitCode = 1;
