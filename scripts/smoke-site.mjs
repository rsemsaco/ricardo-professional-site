import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'
import { getPageMeta } from '../src/data/pageMeta.js'
import { dataContent } from '../src/data/dataContent.js'
import { siteConfig } from '../src/data/siteConfig.js'
import { getModeFromPath, isKnownModePath } from '../src/app/router.js'

const origin = 'http://127.0.0.1:4173'
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: 'inherit' })
let browser
async function ready() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(origin)).ok) return } catch {}
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  throw new Error('Preview server did not start')
}
async function checkWidth(page, label) {
  const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: window.innerWidth }))
  assert.ok(widths.scroll <= widths.viewport + 2, label + ' horizontal overflow ' + JSON.stringify(widths))
}
async function verifyData(page) {
  await page.goto(origin + '/dados/')
  await page.waitForSelector('html[data-experience="data"] #projetos')
  assert.equal(await page.title(), getPageMeta('data').title)
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), getPageMeta('data').canonical)
  assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), getPageMeta('data').socialTitle)
  await checkWidth(page, 'Dados')
  const cards = page.locator('#projetos .matrix__cells > button')
  assert.equal(await cards.count(), 6)
  const order = [4, 0, 2, 1, 3]
  for (let i = 0; i < 6; i++) {
    const button = cards.nth(i)
    await button.click()
    const modal = page.locator('dialog[open]')
    await modal.waitFor()
    if (i < 5) {
      const item = dataContent.projects[order[i]]
      assert.equal(await modal.locator('h3').innerText(), item.title)
      assert.deepEqual(await modal.locator('a').evaluateAll(links => links.map(a => a.getAttribute('href'))), item.links ? item.links.map(link => link.href) : item.href ? [item.href] : [])
    } else assert.equal(await modal.locator('h3').innerText(), 'Do problema à solução.')
    await page.keyboard.press('Escape')
    await modal.waitFor({ state: 'hidden' })
    assert.ok(await button.evaluate(el => el === document.activeElement), 'Modal focus restoration')
  }
  for (let i = 0; i < 3; i++) {
    await page.locator('.journey__dot').nth(i).click()
    const slide = page.locator('.journey__slide[data-active="true"]')
    assert.equal(await slide.locator('a').count(), i === 0 ? 0 : 1)
  }
  for (let i = 0; i < 3; i++) {
    assert.ok((await page.locator('#cases figure').innerText()).includes(dataContent.testimonials[i].project))
    await page.getByRole('button', { name: 'Próximo depoimento' }).click()
  }
  for (let i = 0; i < 7; i++) {
    const detail = page.locator('#skills details').nth(i)
    await detail.locator('summary').click()
    if (i < 3) {
      const item = dataContent.services[i]
      const url = new URL(await detail.locator('a').getAttribute('href'))
      assert.equal(url.searchParams.get('text'), siteConfig.contact.messages[item.messageKey])
    }
    await checkWidth(page, 'Dados skills ' + i)
    await detail.locator('summary').click()
  }
  for (let i = 0; i < 3; i++) {
    const detail = page.locator('#cursos details').nth(i)
    await detail.locator('summary').click()
    const link = await detail.locator('a').getAttribute('href')
    if (i === 0) assert.equal(link, dataContent.courses[0].href)
    else assert.equal(new URL(link).searchParams.get('text'), siteConfig.contact.messages[i === 1 ? 'course' : 'speaking'])
    await checkWidth(page, 'Dados courses ' + i)
    await detail.locator('summary').click()
  }
  assert.equal(await page.locator('#formacao-complementar article').count(), 2)
  assert.equal(await page.locator('#contato .site-footer__body > div:first-child > h2').innerText(), 'Vamos Construir.')
  await checkWidth(page, 'Dados footer')
}
async function verifyPsychology(page) {
  await page.goto(origin + '/psicologia/')
  await page.waitForSelector('html[data-experience="psychology"] #atendimentos')
  assert.equal(await page.title(), getPageMeta('psychology').title)
  assert.equal(await page.getByRole('link', { name: /Agendar consulta/i }).count(), 0)
  assert.equal(await page.locator('a[href*="wa.me"]').count(), 0)
  assert.ok((await page.locator('.therapy-notice').innerText()).includes('Não ofereço atendimentos psicológicos independentes'))
  for (const id of ['abordagem','experiencia','formacao','pesquisa','atendimentos','perguntas-frequentes']) assert.equal(await page.locator('#'+id).count(), 1)
  await checkWidth(page, 'Psicologia')
}
try {
  assert.equal(getModeFromPath('/dados/'), 'data')
  assert.equal(getModeFromPath('/dados/index.html'), 'data')
  assert.ok(isKnownModePath('/psicologia/'))
  assert.equal(siteConfig.psychology.bookingEnabled, false)
  assert.equal(siteConfig.psychology.crp, null)
  await ready()
  for (const mode of ['psychology', 'data']) {
    const meta = getPageMeta(mode)
    const response = await fetch(origin + '/' + meta.slug + '/')
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes('<title>' + meta.title + '</title>'))
    assert.ok(html.includes('content="' + meta.socialTitle + '"'))
    assert.ok(html.includes('href="' + meta.canonical + '"'))
  }
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
  for (const viewport of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844}]) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' })
    await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort())
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await verifyData(page)
    await verifyPsychology(page)
    const switcher = page.getByRole('navigation', { name: 'Alternar área profissional' })
    await switcher.getByRole('link', { name: 'Dados' }).click()
    await page.waitForSelector('html[data-experience="data"] #projetos')
    await switcher.getByRole('link', { name: 'Psicologia' }).click()
    await page.waitForSelector('html[data-experience="psychology"] #atendimentos')
    assert.deepEqual(errors, [])
    console.log('PASS desktop/tablet/mobile:', viewport.width, 'px; routes, dialogs, focus, CTAs, accordions, carousels, credentials, clinical gate, reduced motion')
    await context.close()
  }
  const context = await browser.newContext({ viewport: {width:1440,height:900}, reducedMotion:'no-preference' })
  await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort())
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(origin + '/psicologia/')
  for (const [label, mode] of [['Dados','data'],['Psicologia','psychology']]) {
    await page.getByRole('navigation', { name: 'Alternar área profissional' }).getByRole('link', { name: label }).click()
    await page.waitForFunction(expected => document.documentElement.dataset.experience === expected && !document.querySelector('.experience-surface').inert, mode)
    await checkWidth(page, 'Transition to ' + label)
  }
  assert.deepEqual(errors, [])
  console.log('PASS Human to Data transitions in both directions')
  await context.close()
} finally {
  await browser?.close()
  server.kill()
}
