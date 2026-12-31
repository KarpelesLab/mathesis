import { catalogue as methodCatalogue } from './methodCatalogue.js'
// Audit the actual locked library, including flags outside its default set.
import { strict as assert } from 'node:assert'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { createServer } from 'vite'

test('every locked puremp feature has a known scope, with working paths for every taught feature', async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  const { engineVersion, enginePaths } = await server.ssrLoadModule('/src/enginePaths.ts')
  const { courses, subjects, nextCourse, connections } = await server.ssrLoadModule('/src/courses.ts')
  const { CATEGORIES } = await server.ssrLoadModule('/src/docs.ts')
  const metadata = JSON.parse(
    execFileSync('cargo', ['metadata', '--locked', '--format-version', '1'], {
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
    }),
  )
  const dependencies = metadata.packages.filter((pkg) => pkg.name === 'puremp')
  assert.equal(dependencies.length, 1, 'the notebook and solver must use the same puremp')
  const [engine] = dependencies
  assert.equal(engine.version, engineVersion)
  const { nativeGuide } = await server.ssrLoadModule('/src/nativeGuide.ts')
  const guide = methodCatalogue(engine.manifest_path)
  assert.deepEqual(Object.fromEntries(nativeGuide.map((g) => [g.task, g.names])), guide)
  for (const g of nativeGuide) {
    assert.ok(g.lesson && g.names.length > 0, g.task)
    const target = new URL(g.href, 'https://example.org/')
    const index = target.searchParams.get('example')
    if (index) assert.equal(g.lesson.examples?.[Number(index) - 1]?.question, g.title, g.task)
  }
  t.diagnostic(`${nativeGuide.length} native method tasks with ${Object.values(guide).flat().length} API names`)
  assert.deepEqual(Object.keys(enginePaths).sort(), Object.keys(engine.features).sort())
  const enabled = metadata.resolve.nodes.find((n) => n.id === engine.id).features
  const names = new Set(CATEGORIES.flatMap((c) => c.fns.map((f) => f.name)))
  assert.equal(names.size, CATEGORIES.flatMap((c) => c.fns).length, 'duplicate reference anchors')
  assert.equal(new Set(courses.map((c) => c.id)).size, courses.length, 'duplicate course routes')
  for (const [feature, { course, scope, reference, related = [] }] of Object.entries(enginePaths)) {
    if (scope !== 'host') assert.ok(enabled.includes(feature), feature + ' missing from browser')
    if (scope === 'api') {
      assert.ok(['dlog', 'gnfs'].includes(feature), feature)
      continue
    }
    const path = courses.find((c) => c.id === course)
    assert.equal(path?.lessons.length, 3, feature + ' needs three levels')
    assert.equal(new Set([course, ...related]).size, related.length + 1, feature + ' duplicate course')
    for (const id of related)
      assert.ok(
        courses.some((c) => c.id === id),
        feature + ' missing course ' + id,
      )
    if (scope === 'math') assert.ok(names.has(reference), feature + ' reference ' + reference)
  }
  const catalogue = subjects.flatMap((s) => s.courses)
  const chapters = catalogue.flatMap((c) => c.lessons)
  for (const course of catalogue) {
    const next = nextCourse(course)
    assert.ok(catalogue.includes(next), course.id + ' has no next course')
    assert.notEqual(course, next, course.id + ' recommends itself')
    assert.ok(!connections(course).includes(next), course.id + ' recommends the same course twice')
    for (const id of course.applicationOf ?? []) {
      const concept = courses.find((c) => c.id === id)
      assert.ok(concept && !concept.applicationOf, course.id + ' links to a missing concept ' + id)
    }
    assert.equal(new Set(course.lessons.map((l) => l.id)).size, course.lessons.length, course.id)
    for (const lesson of course.lessons) {
      assert.ok(lesson.steps.length >= 3, course.id + '/' + lesson.id)
      for (const ref of lesson.references) assert.ok(names.has(ref), course.id + ' reference ' + ref)
      for (const lang of ['en', 'fr', 'ja']) {
        for (const item of [
          course.title,
          course.subtitle,
          lesson.title,
          ...lesson.steps.flatMap((s) => [s.heading, s.body, ...(s.note ? [s.note] : [])]),
        ]) {
          assert.ok(item[lang].trim(), course.id + ' missing ' + lang)
        }
      }
    }
  }
  t.diagnostic(
    `${enabled.length} browser features, ${Object.keys(enginePaths).length} flags, ${catalogue.length} courses, ${chapters.length} chapters, ${chapters.flatMap((l) => l.steps).length} steps, ${names.size} functions`,
  )
})
