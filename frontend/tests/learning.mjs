// Run after building the wasm package and installing Chromium with Playwright.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright'
import { preview } from 'vite'

let server, browser, base
before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
})

after(async () => {
  await browser?.close()
  server?.httpServer.close()
})

async function open(t, route = '', width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 960 }, locale: 'en-US' })
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.goto(base + route)
  await page.locator('main:visible').first().waitFor()
  return page
}

async function screenshot(page, name) {
  if (process.env.SCREENSHOTS) {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ animations: 'disabled', path: process.env.SCREENSHOTS + '/' + name + '.png' })
  }
}

test('explore and filter all levels without completing prerequisites', async t => {
  const page = await open(t)
  await screenshot(page, 'courses')
  assert.equal(await page.locator('.lesson-link').count(), 15)
  await page.locator('a[href$="/explore/fourier-drawing/"]').click()
  await page.locator('.fourier-story.full').waitFor()
  await page.reload()
  await page.locator('.fourier-story.full').waitFor()
  assert.equal(page.url(), base+'explore/fourier-drawing/')
  await page.locator('.phase').nth(2).click()
  assert.equal(await page.locator('figure g > g').count(),4)
  await page.context().grantPermissions(['clipboard-read','clipboard-write'])
  await page.locator('.fourier-story .share').click()
  const link=await page.evaluate(()=>navigator.clipboard.readText())
  assert.equal(link,base+'explore/fourier-drawing/?arms=4')
  await page.goto(link)
  await page.locator('.phase[aria-pressed=true]').waitFor()
  assert.equal(await page.locator('.phase[aria-pressed=true]').innerText(),'4')
  await page.locator('.fourier-story .primary').click()
  await screenshot(page,'fourier-art')
  await page.locator('.fourier-story .primary').click()
  await page.locator('.studio .run').click()
  await page.locator('.visual canvas').waitFor()
  await page.locator('.sections a[href="#courses"]').click()
  await page.locator('.lesson-link[href$="/waves/sine/"]').click()
  await page.locator('.lesson').waitFor()
  await page.getByRole('button', { name: 'Play' }).click()
  await page.waitForFunction(() => document.querySelector('#parameter').value !== '135')
  await page.getByRole('button', { name: 'Pause' }).click()
  await page.getByRole('button', { name: 'Reset' }).click()
  assert.equal(await page.locator('#parameter').inputValue(), '135')
  const wheel = await page.locator('.wheel').boundingBox()
  await page.mouse.click(wheel.x + wheel.width * 0.52, wheel.y + wheel.height * 0.9)
  assert.equal(await page.locator('#parameter').inputValue(), '270')
  await page.locator('.crumb a').click()
  await page.locator('.filters select').selectOption('3')
  assert.equal(await page.locator('.lesson-link').count(), 5)
  await page.locator('.filters input').fill('lattice')
  assert.equal(await page.locator('.lesson-link').count(), 1)
  await page.locator('.lesson-link').click()
  await page.locator('.lesson').waitFor()
  assert.ok(page.url().endsWith('/mathesis/course/linear/lattice/'))
  await screenshot(page, 'lattice')
  await page.locator('.references a[href="#docs/ShortestVector"]').click()
  await page.locator('.fn[aria-current]').waitFor()
  await page.reload()
  await page.locator('.fn[aria-current]').waitFor()
  assert.equal(await page.locator('.fn[aria-current]').getAttribute('id'), 'docs/ShortestVector')
  assert.ok(await page.locator('.fn[aria-current]').evaluate(el => {
    const rect = el.getBoundingClientRect()
    return rect.top >= 0 && rect.bottom <= innerHeight
  }))
  await screenshot(page, 'shortest-vector-docs')
  await page.setViewportSize({ width: 1024, height: 540 })
  await page.locator('.docs-grid nav a').last().click()
  await page.locator('.docs-cat[aria-current]').waitFor()
  await page.locator('.docs-cat[aria-current] .fn-chip').first().click()
  await page.locator('.cm-content').waitFor()
  assert.ok((await page.locator('.cm-content').innerText()).trim().length > 0)
})

test('every lesson has feedback, persistent progress and a runnable expression', async t => {
  const page = await open(t)
  const solutions = {
    'waves/sine': 270, 'waves/frequency': 4, 'waves/fourier': 8,
    'calculus/slope': 4, 'calculus/derivative': -1.5, 'calculus/integral': 10,
    'linear/vectors': -3, 'linear/determinant': -2, 'linear/lattice': -1,
    'matrices/shear': 1.5, 'matrices/eigenvectors': 45, 'matrices/svd': 1.5,
    'complex/rotation': 3, 'complex/roots': 8, 'complex/julia': -1,
  }
  for (const [lesson, answer] of Object.entries(solutions)) {
    const url = base + 'course/' + lesson + '/'
    const response = await page.goto(url)
    assert.equal(response.status(), 200)
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://karpeleslab.github.io/mathesis/course/' + lesson + '/')
    await page.locator('.lesson').waitFor()
    await screenshot(page, 'start-' + lesson.replace('/', '-'))
    await page.locator('.actions-row .primary').click()
    await page.locator('.check').click()
    assert.match(await page.locator('.feedback').innerText(), /Try again/, lesson)
    await page.locator('#parameter').fill(String(answer))
    await page.locator('#parameter').press('Enter')
    await page.locator('.check').click()
    assert.match(await page.locator('.feedback').innerText(), /Exactly!/, lesson)
    await screenshot(page, lesson.replace('/', '-'))
    await page.locator('.steps button').last().click()
    assert.match(await page.locator('.steps [aria-current]').innerText(), /Explanation/)
    const expr = await page.locator('.try-notebook code').innerText()
    await page.locator('.try-notebook').click()
    await page.locator('.run').click()
    const cell = page.locator('.cell').last()
    await cell.locator('.result > :not(.pending)').first().waitFor()
    assert.equal(await cell.locator('.source').innerText(), expr)
    assert.equal(await cell.locator('.error').count(), 0, lesson + ': ' + await cell.innerText())
    await page.goBack()
    await page.locator('.lesson').waitFor()
    assert.equal(page.url(), url)
    assert.equal(Number(await page.locator('#parameter').inputValue()), answer, lesson)
  }
  await page.reload()
  await page.locator('.sections a[href="#courses"]').click()
  assert.equal(await page.locator('.progress').innerText(), '15 of 15 completed')
})

test('the diagrams can be manipulated directly and explanations are open', async t => {
  const page = await open(t, 'course/matrices/eigenvectors/')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('button.share').click()
  await page.locator('.toast').waitFor()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), base + 'course/matrices/eigenvectors/')
  const surface = await page.locator('.matrix .drag').boundingBox()
  await page.mouse.click(surface.x + surface.width * .75, surface.y + surface.height * .25)
  assert.equal(await page.locator('#parameter').inputValue(), '45')
  await page.locator('.siblings a').last().click()
  await page.locator('.steps button').last().click()
  assert.equal(await page.locator('#parameter').inputValue(), '1.5')
  await page.locator('.crumb a').click()
  assert.match(await page.locator('.progress').innerText(), /^0 of/)
  await page.locator('a[href$="/complex/julia/"]').click()
  await page.locator('.julia canvas').click({position: {x:15,y:15}})
  assert.match(await page.locator('.orbit').innerText(), /∞/)
  await page.locator('.orbit button').click()
  assert.doesNotMatch(await page.locator('.orbit').innerText(), /∞/)
  await page.goto(base + 'course/waves/frequency/')
  await page.locator('.keys button').last().click()
  assert.equal(await page.locator('#parameter').inputValue(), '8')
  await page.locator('.siblings a').last().click()
  await page.locator('.mix button').nth(6).click()
  await page.locator('.mix button').last().click()
  assert.equal(await page.locator('#parameter').inputValue(), '7')
})

test('shared notebooks, drafts and direct function links stay accessible', async t => {
  const share = Buffer.from(JSON.stringify(['a=6', 'a*7'])).toString('base64url')
  const page = await open(t, '#n=' + share)
  await page.locator('.cell:nth-child(2) .katex').first().waitFor()
  assert.match(await page.locator('.cell:nth-child(2) .result').innerText(), /42/)
  await page.locator('.cm-content').pressSequentially('a*8')
  await page.locator('a[href="#docs"]').first().click()
  await page.locator('.docs-search input').fill('Det[')
  await page.locator('a[href="#docs/Det"]').click()
  await page.locator('.fn[aria-current]').waitFor()
  await screenshot(page, 'docs')
  await page.locator('a[href="#notebook"]').first().click()
  await page.locator('.cm-content').waitFor()
  assert.equal(await page.locator('.cm-content').innerText(), 'a*8')
  await page.locator('.cm-content').press('Enter')
  await page.locator('.cell:nth-child(3) .result > :not(.pending)').first().waitFor()
  assert.match(await page.locator('.cell:nth-child(3) .result').innerText(), /48/)
  await screenshot(page, 'notebook')
})

test('narrow screens and locale changes work on all views', async t => {
  const page = await open(t, 'course/calculus/integral/', 360)
  for (const locale of ['en', 'fr', 'ja']) {
    await page.locator('.lang select').selectOption(locale)
    for (const route of ['course/calculus/integral/', 'course/complex/julia/', 'course/matrices/eigenvectors/', 'course/waves/fourier/', 'explore/fourier-drawing/', '#courses', '#docs', '#notebook']) {
      await page.goto(base + route)
      const selector = { 'explore/fourier-drawing/': '.fourier-story.full', '#courses': '.course-grid', '#docs': '.docs', '#notebook': '.notebook' }[route] || '.lesson'
      await page.locator(selector).waitFor()
      assert.equal(await page.locator('html').getAttribute('lang'), locale)
      assert.ok(await page.evaluate(() => {
        const elements = [document.documentElement, document.querySelector('main:not([style*="display: none"])')]
        return elements.every(el => el.scrollWidth <= el.clientWidth + 1)
      }), locale + ' ' + route)
      await screenshot(page, locale + route.replaceAll('/', '-'))
    }
  }
})

test('each reference example evaluates in the shipped engine and renders', async t => {
  const page = await open(t, '#docs')
  await page.locator('.fn').first().waitFor()
  const functions = await page.locator('.fn').evaluateAll(nodes => nodes.map(node => ({
    id: node.id,
    examples: [...node.querySelectorAll('.fn-chip')].map(button => button.textContent.trim()),
  })))
  assert.equal(new Set(functions.map(fn => fn.id)).size, functions.length)
  const { readFileSync } = await import('node:fs')
  const { initSync, evaluate } = await import('../src/pkg/mathesis.js')
  const { default: katex } = await import('katex')
  initSync({ module: readFileSync(new URL('../src/pkg/mathesis_bg.wasm', import.meta.url)) })
  let count = 0
  for (const { id, examples } of functions) {
    assert.ok(examples.length, id)
    for (const input of examples) {
      const result = JSON.parse(evaluate(input))
      assert.ok(result.ok, input + ' → ' + result.error)
      if (result.tex) katex.renderToString(result.tex, { strict: false, throwOnError: true })
      count++
    }
  }
  t.diagnostic(`Checked ${count} examples across ${functions.length} reference entries`)
})

test('advanced users can complete and run a new function directly', async t => {
  const page = await open(t, '#notebook')
  const editor = page.locator('.cm-content')
  await editor.pressSequentially('FieldNor')
  const item = page.locator('.cm-completionLabel').filter({ hasText: 'FieldNorm' })
  await item.waitFor()
  await item.click()
  assert.equal(await editor.innerText(), 'FieldNorm[]')
  await page.locator('.sig-desc').waitFor()
  await editor.pressSequentially('1+NumberField[{-5,0,1}]')
  await page.locator('.run').click()
  await page.locator('.result .katex').waitFor()
  assert.match(await page.locator('.result').innerText(), /[−-]4/)
})

test('sketch a path, play it and share the Fourier drawing', async t => {
  const page = await open(t,'#notebook')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('.visualize').click()
  const pad = page.locator('.studio svg')
  await pad.waitFor()
  await screenshot(page,'studio')
  const {x,y,width,height} = await pad.boundingBox()
  await page.mouse.move(x+width*.25,y+height*.8)
  await page.mouse.down()
  for(const [a,b] of [[.5,.2],[.75,.8],[.25,.8]]) {
    await page.mouse.move(x+width*a,y+height*b,{steps:10})
  }
  await page.mouse.up()
  await page.locator('.studio .run').click()
  const visual = page.locator('.visual')
  await visual.locator('.stage').waitFor()
  await visual.locator('.harmonics button').last().click()
  await visual.locator('.play').click()
  await page.waitForFunction(()=>document.querySelector('.control input').value!=='0.35')
  await visual.locator('.play').click()
  const time = await visual.locator('.control input').inputValue()
  const source = await page.locator('.source').innerText()
  assert.ok(source.startsWith('FourierDrawing['))
  await screenshot(page,'sketch')
  await visual.locator('.visual-share').click()
  const url=await page.evaluate(()=>navigator.clipboard.readText())
  assert.ok(url.startsWith(base+'#c=') && url.includes('&v='))
  await page.goto('about:blank')
  await page.goto(url)
  await visual.locator('.stage').waitFor()
  assert.equal(await page.locator('.source').innerText(),source)
  assert.equal(await visual.locator('.control input').inputValue(),time)
  assert.equal(await visual.locator('.harmonics output').innerText(),'95 / 95')
})

test('interactive plots, custom graphics and 3D camera settings replay together',async t => {
  const page=await open(t,'#notebook')
  await page.context().grantPermissions(['clipboard-read','clipboard-write'])
  for (let i=1;i<=6;i++) {
    await page.locator('.visualize').click()
    await page.locator('.studio nav button').nth(i).click()
    await page.locator('.studio .run').click()
    const cell=page.locator('.cell').nth(i-1)
    await cell.locator('.visual canvas').waitFor()
    await cell.scrollIntoViewIfNeeded()
    const canvas=cell.locator('canvas')
    const box=await canvas.boundingBox()
    const before=await canvas.evaluate(c=>c.toDataURL())
    await page.mouse.move(box.x+box.width*.54,box.y+box.height*.52)
    await page.mouse.down()
    await page.mouse.move(box.x+box.width*.38,box.y+box.height*.33,{steps:5})
    await page.mouse.up()
    if(i===5)await cell.locator('.control input').fill('-1.5')
    if(i===3)await cell.locator('.control input').nth(1).fill('7')
    await page.waitForFunction(([i,before])=>document.querySelectorAll('.visual canvas')[i].toDataURL()!==before,[i-1,before])
    await screenshot(page,'studio-'+i)
  }
  const settings=()=>page.locator('.visual output').allTextContents()
  const expected=await settings()
  await page.locator('.share-nb').click()
  const url=await page.evaluate(()=>navigator.clipboard.readText())
  assert.ok(url.startsWith(base+'#n=') && url.includes('&v='))
  const views=JSON.parse(Buffer.from(url.split('&v=')[1],'base64url').toString())
  assert.ok(views[0].probe && views[1].probe && views[5].camera)
  assert.equal(views[2].parameters[0],7)
  assert.equal(views[4].parameters[0],-1.5)
  await page.goto('about:blank')
  await page.goto(url)
  await page.locator('.cell').nth(5).locator('canvas').waitFor()
  assert.deepEqual(await settings(),expected)
  await page.setViewportSize({width:360,height:740})
  assert.ok(await page.locator('.visual').evaluateAll(nodes=>nodes.every(el=>el.scrollWidth<=el.clientWidth+1)))
})
