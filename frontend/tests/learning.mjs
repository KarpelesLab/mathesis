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
  // Keep Playwright's normal page-load budget separate from UI action timeouts.
  page.setDefaultNavigationTimeout(30000)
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

async function center(page, index) {
  await page
    .locator('.passage')
    .nth(index)
    .evaluate(node => {
      node.scrollIntoView({ block: 'center' })
      return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    })
  await page.locator('.passage.active[data-index="' + index + '"]').waitFor()
}

test('short phone screens keep shared steps in view after typesetting and resizing', async t => {
  const page = await open(t, 'course/complex/rotation/?step=5', 360)
  await page.setViewportSize({ width: 360, height: 690 })
  for (const [url, step] of [
    ['complex/rotation', 5],
    ['complex/julia', 4],
    ['calculus/integral', 2],
    ['linear/lattice', 3],
  ]) {
    await page.goto(base + 'course/' + url + '/?step=' + step)
    await page.locator('.board svg').first().waitFor()
    await page.locator('.katex').first().waitFor()
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    })
    const reading = await page.evaluate(() => {
      const board = document.querySelector('.board')
      const frame = board.querySelector('.frame').getBoundingClientRect()
      const diagram = board.querySelector('svg').getBoundingClientRect()
      const body = document.querySelector('.active .body').getBoundingClientRect()
      return {
        step: Number(board.dataset.step) + 1,
        lesson: board.dataset.lesson,
        fits:
          diagram.left >= frame.left - 1 && diagram.right <= frame.right + 1 && diagram.bottom <= frame.bottom + 1,
        visible: body.top < innerHeight && body.bottom > board.getBoundingClientRect().bottom,
      }
    })
    assert.deepEqual(reading, { step, lesson: url.split('/')[1], fits: true, visible: true }, url)
    await screenshot(page, 'phone-' + url.split('/')[1])
  }
  await page.locator('.chapter-menu').selectOption('vectors')
  await page.locator('.board[data-lesson="vectors"]').waitFor()
  assert.equal(page.url(), base + 'course/linear/vectors/')
})

test('a long passage keeps its board through the last example and links to the next chapter', async t => {
  const page = await open(t, 'course/quadrature/weights/?step=3', 360)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 360, height: 680 })
  await page.reload()
  const board = page.locator('.board[data-lesson=weights][data-step="2"]')
  await board.locator('svg').first().waitFor()
  const first = page.locator('.passage[data-index="2"]')
  await first.locator('summary').click()
  await first.locator('.worked a').last().evaluate(node => {
    node.scrollIntoView({ block: 'end' })
    return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
  assert.equal(await board.count(), 1)
  const target = await page.locator('.contents a').nth(1).evaluate(a => a.href)
  await first.locator('.next-chapter').click()
  await page.locator('.active[data-index="3"]').waitFor()
  assert.equal(page.url(), target)
  await page.getByRole('button', { name: 'Previous step' }).click()
  await board.waitFor()
  await page.getByRole('button', { name: 'Next step' }).click()
  await page.locator('.active[data-index="3"]').waitFor()
  await page.goBack()
  await board.waitFor()
})

test('finishing layout cannot undo a scroll to the next step in the same frame', async t => {
  const page = await open(t, 'course/factorizations/stability/?step=2')
  await page.locator('.passage.active[data-index="7"] .katex').first().waitFor()
  await page.evaluate(async () => {
    await document.fonts.ready
    const steps = document.querySelectorAll('.passage')
    await new Promise(resolve => requestAnimationFrame(() => {
      // Simulate a formula becoming taller above the current chapter.
      steps[0].style.minHeight = steps[0].offsetHeight + 50 + 'px'
      steps[8].scrollIntoView({ block: 'center' })
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    }))
  })
  assert.equal(await page.locator('.passage.active').getAttribute('data-index'), '8')
  assert.equal(await page.locator('.board').getAttribute('data-step'), '2')
})

test('search opens the matching explanation, including notes and drawing steps', async t => {
  const page = await open(t)
  const search = page.locator('.filter input')
  await search.fill('how many dots remain')
  await page.locator('.topic[href$="/course/sorting/belts/?step=3"]').click()
  await page.locator('.board[data-lesson="belts"][data-step="2"]').waitFor()
  await page.locator('.return').click()
  await search.fill('each term')
  await page.locator('.topic[href$="/course/fractions/series/?step=3"]').click()
  assert.match(await page.locator('.passage.active .note').innerText(), /Each term/)
  await page.locator('.return').click()
  await search.fill('opposite spins')
  await page.locator('.topic[href$="/explore/fourier-drawing/?arms=4"]').click()
  await page.locator('.board[data-step="2"] svg.drawing').waitFor()
  assert.equal(page.url(), base + 'explore/fourier-drawing/?arms=4')
  await page.locator('.continue').click()
  await page.locator('.reader[data-course="convolution"]').waitFor()
})

test('the static lesson includes equations and the explanations that refer to them', async t => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 360, height: 640 } })
  t.after(() => page.close())
  await page.goto(base + 'course/fractions/series/')
  const lesson = page.locator('noscript main')
  assert.ok((await lesson.locator('math').count()) >= 3)
  assert.match(await lesson.innerText(), /Each term/)
  assert.ok((await lesson.locator('h1').boundingBox()).y < 200)
})

test('the echo clocks start together and shift only when the knock moves with reduced motion', async t => {
  const page = await open(t)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base + 'course/echo/phase/')
  const hands = page.locator('.board svg path[transform^="rotate"]')
  await hands.first().waitFor()
  const angles = () => hands.evaluateAll(paths => paths.map(path => path.getAttribute('transform')))
  assert.deepEqual(await angles(), Array(4).fill('rotate(0)'))
  await page.getByRole('button', { name: 'Next step' }).click()
  await page.locator('.board[data-step="1"]').waitFor()
  assert.deepEqual(await angles(), ['rotate(0)', 'rotate(90)', 'rotate(180)', 'rotate(270)'])
})

test('explore all levels, follow the heart and share the construction', async t => {
  const page = await open(t)
  await page.locator('canvas').waitFor()
  await screenshot(page, 'courses')
  const count = await page.locator('.entry').count()
  const applications = await page.locator('[data-application]').count()
  assert.ok(count >= 11)
  assert.equal(await page.locator('.topic').count(), (count - 1) * 3 + 1)
  await page.getByRole('button', {name: 'Numbers & algebra'}).click()
  assert.equal(await page.locator('.branch').count(), 1)
  assert.equal(await page.locator('.entry').count(), 3)
  await screenshot(page, 'numbers-index')
  await page.locator('.subjects button').first().click()
  await page.locator('.entry[href$="/explore/fourier-drawing/"]').click()
  await page.locator('.drawing').waitFor()
  await center(page, 2)
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('.reader .share').click()
  const link = await page.evaluate(() => navigator.clipboard.readText())
  assert.equal(link, base + 'explore/fourier-drawing/?arms=4')
  await page.goto(link)
  await page.locator('.board[data-step="2"] svg.drawing').waitFor()
  assert.equal(await page.locator('.drawing line').count(), 4)
  await center(page, 3)
  await screenshot(page, 'fourier-art')
  await page.locator('.own').click()
  await page.locator('.studio .run').click()
  await page.locator('.visual canvas').waitFor()
  await page.locator('.sections a[href="#courses"]').click()
  await page.locator('.filter select').selectOption('3')
  assert.equal(await page.locator('.topic').count(), count - 1 - applications)
  await page.locator('.filter input').fill('lattice')
  await page.locator('.topic[href$="/course/linear/lattice/"]').click()
  await page.locator('.board[data-lesson="lattice"] svg').waitFor()
  assert.equal(page.url(), base + 'course/linear/lattice/')
  await page.goto(base + '#course/linear/lattice')
  await page.locator('.reader').waitFor()
  assert.equal(page.url(), base + 'course/linear/lattice/')
})

test('each course and chapter has a document, a board and runnable examples', async t => {
  const page = await open(t)
  const courses = await page.locator('.entry').evaluateAll(nodes => nodes.map(a => a.href))
  const directory = await page
    .locator('.topic,.entry')
    .evaluateAll(nodes => [...new Set(nodes.map(a => a.pathname))].sort())
  const sitemap = await page.evaluate(async () => {
    const xml = await fetch('sitemap.xml').then(response => response.text())
    return Array.from(
      new DOMParser().parseFromString(xml, 'text/xml').querySelectorAll('loc'),
      node => new URL(node.textContent).pathname,
    ).sort()
  })
  assert.deepEqual(sitemap, [new URL(base).pathname, ...directory])
  assert.equal(directory.length, (courses.length - 1) * 4 + 1)
  for (const course of courses) {
    t.diagnostic('Checked ' + new URL(course).pathname)
    const response = await page.goto(course)
    assert.equal(response.status(), 200)
    await page.locator('.board svg').first().waitFor()
    assert.equal(await page.locator('.board').getAttribute('data-step'), '0')
    const chapters = await page.locator('.contents a').evaluateAll(nodes => nodes.map(a => a.href))
    const links = await page.locator('.next-chapter').evaluateAll(nodes => nodes.map(a => a.href))
    assert.deepEqual(links, chapters.slice(1), course)
    for (const [i, url] of chapters.entries()) {
      const response = await page.goto(url)
      assert.equal(response.status(), 200)
      assert.equal(
        await page.locator('link[rel=canonical]').getAttribute('href'),
        'https://karpeleslab.github.io' + new URL(url).pathname,
      )
      const id = course.endsWith('drawing/') ? 'drawing' : url.split('/').at(-2)
      await page
        .locator('.board[data-lesson="' + id + '"][data-step="0"] svg')
        .first()
        .waitFor()
      await page.evaluate(() => document.fonts.ready)
      await screenshot(page, 'chapter-' + id)
      const start = await page.locator('.passage.active').getAttribute('data-index')
      const last = Number(await page.locator('.passage:has(.example)').nth(i).getAttribute('data-index'))
      for (let index = Number(start); index <= last; index++) {
        await center(page, index)
        const art = await page.locator('.board div.frame').innerHTML()
        assert.doesNotMatch(art, /NaN|Infinity|undefined/, id + ' step ' + index)
        if (process.env.SCREENSHOTS) await screenshot(page, id + '-' + (index - start))
      }
      assert.equal(await page.locator('.katex-error').count(), 0)
      await page.locator('.example').nth(i).click()
      await page.locator('.run').click()
      const cell = page.locator('.cell').last()
      await cell.locator('.result > :not(.pending)').first().waitFor()
      assert.equal(await cell.locator('.error').count(), 0, id + ' ' + (await cell.innerText()))
      await page.goBack()
      await page.locator('.passage.active[data-index="' + last + '"]').waitFor()
    }
  }
})

test('the number line grows into a plane, then traces a turn in either scroll direction', async t => {
  const page = await open(t)
  await page.locator('.start').click()
  assert.equal(page.url(), base + 'course/complex/')
  const axis = page.locator('.imaginary-axis')
  await axis.waitFor()
  assert.equal(await axis.getAttribute('opacity'), '0')
  await center(page, 2)
  assert.equal(await axis.getAttribute('opacity'), '0')
  const bounds = await page.locator('.real-axis').boundingBox()
  const grow = await page
    .locator('.passage')
    .nth(3)
    .evaluate(node => {
      const root = document.querySelector('.reading')
      root.scrollTop +=
        node.getBoundingClientRect().top -
        root.getBoundingClientRect().top +
        node.offsetHeight * 0.22 -
        root.clientHeight / 2
      return new Promise(resolve =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            resolve(Number(document.querySelector('.imaginary-axis').getAttribute('opacity'))),
          ),
        ),
      )
    })
  assert.ok(grow > 0 && grow < 1)
  assert.deepEqual(await page.locator('.real-axis').boundingBox(), bounds)
  await center(page, 3)
  assert.equal(await axis.getAttribute('opacity'), '1')
  assert.equal(await page.locator('.unit-circle').count(), 0)
  const zero = page.locator('.angle-zero')
  assert.ok(Number(await zero.getAttribute('x')) > 0)
  await center(page, 4)
  assert.equal(await page.locator('.accent').textContent(), '90°')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('.reader .share').click()
  const link = await page.evaluate(() => navigator.clipboard.readText())
  assert.equal(link, base + 'course/complex/rotation/?step=5')
  await center(page, 6)
  await page.locator('.unit-circle').waitFor()
  await center(page, 0)
  assert.equal(await axis.getAttribute('opacity'), '0')
  assert.equal(await page.locator('.unit-circle').count(), 0)
  await page.goto(link)
  await page.locator('.board[data-step="4"] svg').waitFor()
  await page.locator('.replay').click()
  await page.waitForFunction(() => document.querySelector('.accent')?.textContent === '90°')
  await page.locator('.contents a').last().click()
  await page.locator('.board[data-lesson="julia"]').waitFor()
  await center(page, 14)
  await page.locator('.zoom button').last().click()
  assert.equal(await page.locator('.zoom span').innerText(), '×2')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base + 'course/linear/lattice/?step=3')
  await page.locator('.board .rotate').waitFor()
  await page.locator('.board .rotate').press('ArrowLeft')
  await page.locator('.pause[aria-label="Play"]').waitFor()
  await page.goto(base + 'course/waves/frequency/?step=2')
  await page.locator('.board button:not(.caption button)').first().click()
})

test('a choice splits both ways and changing a prediction or closing a bridge changes the result', async t => {
  const page = await open(t, 'course/probability/paths/')
  const branches = page.locator('.branches path')
  await branches.first().waitFor()
  const ends = await branches.evaluateAll(paths =>
    paths.map(path => {
      const end = path.getPointAtLength(path.getTotalLength())
      return [Math.round(end.x), Math.round(end.y)]
    }),
  )
  assert.deepEqual(ends, [
    [300, 64],
    [300, 64],
  ])
  await page.goto(base + 'course/statistics/least-squares/?step=3')
  const point = page.locator('.board [role=slider]')
  await point.press('ArrowRight')
  assert.match(await page.locator('.board svg').first().textContent(), /C\(4.1\) = 50.05/)
  await page.goto(base + 'course/graphs/shortest-path/?step=5')
  const bridge = page.locator('.hit').nth(3)
  await bridge.press('Enter')
  assert.match(await page.locator('.graphs .caption').textContent(), /9 min/)
  await bridge.press('Enter')
  assert.match(await page.locator('.graphs .caption').textContent(), /5 min/)
})

test('quantifier order, group composition and the next course link work from deep links', async t => {
  const page = await open(t, 'course/logic/quantifiers/?step=3')
  const choices = page.locator('.logic [role=button]')
  await choices.first().waitFor()
  assert.equal(await choices.count(), 12)
  assert.match(await page.locator('.logic').textContent(), /True.*True/s)
  await choices.nth(1).click()
  assert.match(await page.locator('.logic').textContent(), /True.*False/s)
  await page.locator('.continue').click()
  await page.locator('.board[data-lesson=networks]').waitFor()
  assert.equal(page.url(), base + 'course/graphs/')
  await page.goto(base + 'course/symmetry/group/?step=2')
  const cells = page.locator('.board .composition[role=button]')
  await cells.first().waitFor()
  assert.equal(await cells.count(), 36)
  const positions = await cells.evaluateAll(nodes =>
    nodes.map(node => {
      const { left, top } = node.getBoundingClientRect()
      return [left, top].join(',')
    }),
  )
  assert.equal(new Set(positions).size, 36)
  await cells.nth(12).click()
  assert.equal(await cells.nth(12).getAttribute('aria-pressed'), 'true')
  await cells.nth(8).press('Enter')
  assert.equal(await cells.nth(8).getAttribute('aria-pressed'), 'true')
  assert.equal(await page.locator('.board .composition[aria-pressed=true]').count(), 1)
  await page.setViewportSize({ width: 390, height: 760 })
  await cells.nth(31).click()
  assert.equal(await cells.nth(31).getAttribute('aria-pressed'), 'true')
  await screenshot(page, 'phone-symmetry')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base + 'course/topology/mobius/?step=3')
  const surface = page.locator('.board svg.topology')
  await surface.waitFor()
  const before = await surface.innerHTML()
  const drag = surface.locator('[tabindex="0"]')
  await drag.press('ArrowRight')
  assert.notEqual(await surface.innerHTML(), before)
  await drag.press('Home')
  assert.ok(before === (await surface.innerHTML()))
  await screenshot(page, 'phone-topology')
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
    for (const route of ['course/complex/', 'course/calculus/integral/', 'course/complex/julia/', 'course/matrices/eigenvectors/', 'course/waves/fourier/', 'explore/fourier-drawing/', '#courses', '#docs', '#notebook']) {
      await page.goto(base + route)
      const selector = { '#courses': '.catalogue', '#docs': '.docs', '#notebook': '.notebook' }[route] || '.board svg'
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
    lesson: node.querySelector('.worked-example')?.href,
    examples: [...node.querySelectorAll('.fn-chip')].map(button => button.textContent.trim()),
  })))
  assert.deepEqual(functions.filter(f=>!f.lesson).map(f=>f.id).sort(),
    ['docs/DiscreteLog', 'docs/FactorGNFS', 'docs/IndexCalculus'])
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

test('feature paths link directly to every level and back from a worked function',async t=>{
  const page=await open(t,'#courses',390)
  const index=page.locator('.engine-index')
  await index.locator('summary').click()
  await index.locator('select').selectOption('lfunctions')
  assert.deepEqual(await index.locator('.stages a').evaluateAll(links=>links.map(a=>a.href)),
    ['series','products','characters'].map(id=>base+'course/lfunctions/'+id+'/'))
  await index.locator('select').selectOption('serde')
  assert.equal(await index.locator('.stages a').count(),3)
  assert.ok(await index.locator('p').isVisible())
  await index.locator('select').selectOption('interval')
  assert.equal(await index.locator('.reference').textContent(),'IntervalBounds →')
  await index.locator('.reference').click()
  const example=page.locator('[id="docs/IntervalBounds"] .worked-example')
  await example.click()
  await page.locator('.board svg').first().waitFor()
  assert.match(page.url(),/course\/bounds\//)
  await page.goto(base+'#courses')
  await page.locator('.filter input').fill('lfunctions')
  assert.equal(await page.locator('.entry[href*="/course/lfunctions/"]').count(),1)
})

test('all everyday stories are beginner-accessible with paths to and from the underlying mathematics', async t => {
  const page = await open(t, '#courses', 390)
  await page.getByRole('button', { name: 'Maths in everyday life' }).click()
  const stories = page.locator('[data-application]')
  const count = await stories.count()
  assert.ok(count >= 6)
  await page.locator('.filter select').selectOption('1')
  assert.equal(await page.locator('.topic').count(), count * 3)
  await page.locator('.filter input').fill('complex')
  const headphones = page.locator('[data-application="headphones"]')
  assert.equal(await headphones.locator('.topic').count(), 3)
  await headphones.locator('.topic').last().click()
  assert.equal(page.url(), base+'course/headphones/delay/')
  await page.locator('.connections a[href$="/course/complex/"]').click()
  await page.locator('.reader[data-course="complex"]').waitFor()
  await page.locator('.connections a[href$="/course/headphones/"]').click()
  await page.locator('.reader[data-course="headphones"]').waitFor()
  assert.equal(page.url(), base+'course/headphones/')
})

test('a worked question survives sharing, notebook evaluation and returning to its chapter', async t => {
  const page = await open(t, '#courses', 390)
  await page.locator('.filter input').fill('how many pieces, and of what size')
  await page.locator('.topic').click()
  const link = base + 'course/fractions/sharing/?example=1'
  assert.equal(page.url(), link)
  await page.locator('.active .worked-run').waitFor()
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('.reader .share').click()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), link)
  await page.reload()
  await page.locator('.active .worked-run').click()
  await page.locator('.run').click()
  await page.locator('.cell .result > :not(.pending)').first().waitFor()
  assert.equal(await page.locator('.cell .error').count(), 0)
  await page.goBack()
  await page.locator('.active .worked-run').waitFor()
  await page.locator('.active a[href*="?step="]').click()
  await page.locator('.active .example').waitFor()
  await page.locator('.active .worked summary').click()
  await page.locator('.active .worked a').first().click()
  await page.locator('.active .worked-run').waitFor()
  assert.equal(page.url(), link)
})

test('method search maps a Rust API name to the right mathematical worked example', async t => {
  const page = await open(t, '#courses', 390)
  const picker = page.locator('.subject-picker')
  await picker.selectOption('transformations')
  assert.equal(await page.locator('.entry').count(), 3)
  await picker.selectOption('')
  const methods = page.locator('.method-index')
  await methods.locator('summary').click()
  await methods.locator('input').fill('solve_sylvester')
  assert.equal(await methods.locator('a').count(), 1)
  const link = await methods.locator('a').getAttribute('href')
  assert.match(link, /matrixfunctions\/skew\//)
  await page.locator('.filter input').fill('solve_sylvester')
  assert.equal(await page.locator('.topic').first().getAttribute('href'), link)
  await methods.locator('a').click()
  await page.locator('.board[data-lesson="skew"] svg').waitFor()
  await page.locator('.active .worked-run').waitFor()
  assert.equal(await page.locator('.caption .pause').count(), 1)
})

test('every worked question opens its own passage on a small screen', async t => {
  const page = await open(t, '#courses', 375)
  await page.setViewportSize({ width: 375, height: 680 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const urls = await page.locator('.entry[href*="/course/"]').evaluateAll(nodes => nodes.map(a => a.href))
  let count = 0
  for (const url of urls) {
    await page.goto(url)
    await page.locator('.reader').waitFor()
    // Check actual links in the reader, including later examples in the same
    // chapter and the transition to a different chapter within one document.
    const questions = await page
      .locator('.worked a')
      .evaluateAll(nodes => nodes.map(a => [a.href, a.textContent.trim().replace(/ →$/, '')]))
    for (const [link, title] of questions) {
      await page.locator('.worked a').evaluateAll((nodes, href) => nodes.find(a => a.href === href).click(), link)
      await page.waitForFunction(q => document.querySelector('.passage.active h2')?.textContent === q, title)
      assert.equal(page.url(), link)
      assert.ok(await page.locator('.passage.active .calculation').isVisible(), link)
      const fits = await page.locator('.reading').evaluate(el => el.scrollWidth <= el.clientWidth + 1)
      assert.ok(fits, link)
      count++
    }
  }
  assert.ok(count > 0)
  t.diagnostic(`Checked ${count} worked links`)
})
