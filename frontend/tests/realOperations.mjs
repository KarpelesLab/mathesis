// Like learning.mjs, run after building the wasm package and the frontend.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import katex from 'katex'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { evaluate, initSync } from '../src/pkg/mathesis.js'

test('the reference lists the real-function registry and generates a runnable example for every signature', async t => {
  initSync({ module: readFileSync(new URL('../src/pkg/mathesis_bg.wasm', import.meta.url)) })
  const registry = JSON.parse(evaluate('RealFunctions[]'))
  assert.ok(registry.ok, registry.error)
  const signatures = registry.text.slice(1, -1).split(/(?<=\)), /).sort()

  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  t.after(() => server.httpServer.close())
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  t.after(() => browser.close())
  const page = await browser.newPage()
  await page.goto(server.resolvedUrls.local[0] + '#docs/RealFunction')
  const search = page.locator('.docs-search input')
  const select = page.locator('.operation select')
  await search.fill('AiRy')
  assert.deepEqual(await select.locator('option').allTextContents(), ['airy_ai(x)', 'airy_bi(x)'])
  await select.selectOption('airy_bi(x)')
  await search.fill('')
  assert.equal(await select.inputValue(), 'airy_bi(x)')

  // Read the actual insertion buttons after Vue handles each selection, keeping
  // the loop in the browser to avoid one Playwright round trip per operation.
  const examples = await select.evaluate(async menu => {
    const results = []
    for (const option of Array.from(menu.options)) {
      menu.value = option.value
      menu.dispatchEvent(new Event('change', { bubbles: true }))
      await Promise.resolve()
      const example = menu.closest('.operation').querySelector('.fn-chip').textContent.trim()
      const href = menu.closest('.operation').querySelector('.worked-example')?.href
      results.push([option.value, example, href])
    }
    return results
  })
  assert.deepEqual(examples.map(([signature]) => signature), signatures)
  for (const [signature, input, href] of examples) {
    assert.ok(href?.includes('/course/'), 'missing course link for ' + signature)
    assert.equal(input.split('"')[1], signature.split('(')[0], input)
    const result = JSON.parse(evaluate(input))
    assert.ok(result.ok, input + ' → ' + result.error)
    katex.renderToString(result.tex, { strict: false, throwOnError: true })
  }
  await search.fill('gamma_p_inv')
  await page.locator('.operation .worked-example').click()
  await page.locator('.passage.active .worked-run').waitFor()
  assert.match(await page.locator('.passage.active .calculation').innerText(), /gamma_p_inv/)
  t.diagnostic(`Checked ${examples.length} generated real-function examples`)
})
