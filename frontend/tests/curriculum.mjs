// This is deliberately separate from the Cargo flag and reference audits.
// Only executable examples inside a course count toward these totals.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import katex from 'katex'
import { createServer } from 'vite'
import { evaluate, initSync } from '../src/pkg/mathesis.js'

const read = (file) => readFileSync(new URL(file, import.meta.url))
const apiOnly = ['DiscreteLog', 'FactorGNFS', 'IndexCalculus']

test('the curriculum exercises notebook functions, real operations and distributions in the shipped engine', async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  initSync({ module: read('../src/pkg/mathesis_bg.wasm') })
  const { subjects } = await server.ssrLoadModule('/src/courses.ts')
  const { CATEGORIES } = await server.ssrLoadModule('/src/docs.ts')
  const { operations, examples } = await server.ssrLoadModule('/src/worked/index.ts')
  const commands = CATEGORIES.flatMap((c) => c.fns.map((f) => f.name))
  const registry = JSON.parse(evaluate('RealFunctions[]'))
  assert.ok(registry.ok, registry.error)
  const names = registry.text
    .slice(1, -1)
    .split(/(?<=\)), /)
    .map((s) => s.split('(')[0])
  const stats = read('../../src/eval/stats.rs').toString()
  const families = stats.split('match (name, params) {')[1].split('fn fit(')[0]
  const models = (code) => Array.from(code.matchAll(/\("([A-Za-z]+)", /g), (m) => m[1]).sort()
  const fitted = models(stats.split('fn fit(')[1])
  const posteriors = models(stats.split('fn posterior(')[1].split('fn distribution(')[0])
  const fits = new Set(),
    updates = new Set(),
    intervals = new Set(),
    queries = new Set()
  const laws = Array.from(families.matchAll(/\("([A-Za-z]+)", /g), (m) => m[1])
  assert.ok(laws.length >= 22)
  assert.deepEqual(operations('{"Sin[x]",e,RealFunction["sin",{1}]}'), ['RealFunction', 'sin'])
  const calls = new Set(),
    real = new Set(),
    distributions = new Set()
  let count = 0
  for (const course of subjects.flatMap((s) => s.courses)) {
    for (const [chapter, lesson] of course.lessons.entries()) {
      for (const { formula } of lesson.steps) {
        if (formula) katex.renderToString(formula, { throwOnError: true, strict: false })
      }
      for (const item of [lesson, ...(lesson.examples ?? [])]) {
        const { expression } = item
        const where = course.id + '/' + lesson.id + ' ' + expression
        if (item !== lesson) {
          count++
          assert.equal(item.course, course.id)
          assert.equal(item.chapter, chapter + 1)
          for (const lang of ['en', 'ja', 'fr']) {
            assert.ok(item.question[lang].trim(), where)
            assert.ok(item.explanation[lang].trim(), where)
          }
          if (item.formula) katex.renderToString(item.formula, { throwOnError: true, strict: false })
        }
        const result = JSON.parse(evaluate(expression))
        assert.ok(result.ok, where + ' → ' + result.error)
        if (result.tex) katex.renderToString(result.tex, { throwOnError: true, strict: false })
        for (const call of operations(expression)) calls.add(call)
        for (const m of expression.matchAll(/\bRealFunction\[\s*"([a-z0-9_]+)"/g)) real.add(m[1])
        for (const m of expression.matchAll(/\bDistributionFit\[\s*"([A-Za-z]+)"/g)) fits.add(m[1])
        for (const m of expression.matchAll(/\bConjugatePosterior\[\s*"([A-Za-z]+)"/g)) updates.add(m[1])
        for (const m of expression.matchAll(/\bConfidenceInterval\[\s*"([A-Za-z]+)"/g)) intervals.add(m[1])
        for (const m of expression.matchAll(/\bDistribution\["\w+",\s*\{[^\]]*?\},\s*"(\w+)"/g)) queries.add(m[1])
        for (const m of expression.matchAll(/\bDistribution\[\s*"([A-Za-z]+)"/g)) distributions.add(m[1])
      }
    }
  }
  assert.equal(count, examples.length)
  assert.deepEqual(commands.filter((s) => !calls.has(s)).sort(), apiOnly, 'uncovered notebook functions')
  assert.deepEqual([...real].sort(), names.sort(), 'named RealFunction calls')
  assert.deepEqual([...distributions].sort(), laws.sort(), 'distribution families')
  assert.deepEqual([...fits].sort(), fitted, 'fitted families')
  assert.deepEqual([...updates].sort(), posteriors, 'conjugate updates')
  assert.deepEqual([...intervals].sort(), [
    'BinomialProportion',
    'BootstrapMean',
    'BootstrapMedian',
    'ExponentialRate',
    'NormalMean',
    'PoissonRate',
  ])
  assert.deepEqual([...queries].sort(), [
    'CDF',
    'ISF',
    'LogCDF',
    'LogPDF',
    'LogPMF',
    'LogSF',
    'PDF',
    'PMF',
    'Quantile',
    'SF',
    'Sample',
  ])
  t.diagnostic(
    `${commands.length - apiOnly.length}/${commands.length} notebook entries, ${real.size} real operations, ${laws.length} distributions, ${count} supplementary examples. API only: ${apiOnly.join(', ')}`,
  )
})
