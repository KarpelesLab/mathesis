<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import signatures from '../realSignatures.txt?raw'
import {operations as namesIn} from '../worked'
import {courses} from '../courses'
import {enginePaths} from '../enginePaths'
import {hrefFor} from '../routes'
import { CATEGORIES } from '../docs'
import type { Lang } from '../i18n'

const props = defineProps<{ route: string }>()
const emit = defineEmits<{ insert: [expression: string] }>()
const { t, tm, locale } = useI18n({ useScope: 'global' })

const query = ref('')
const search = ref<HTMLInputElement>()
const body = ref<HTMLElement>()
const lang = computed(() => locale.value as Lang)

// Link the reference back to the first worked example, keeping direct
// entry points for experienced readers who arrive via a function name.
const lessons = new Map<string, { href: string; title: typeof courses[number]['title'] }>()
for (const course of courses) {
  for (const lesson of course.lessons) {
    const href = hrefFor('#course/' + course.id + '/' + lesson.id)
    for (const name of namesIn(lesson.expression)) {
      if (!lessons.has(name)) lessons.set(name, { href, title: lesson.title })
    }
    lesson.examples?.forEach((example, i) => {
      for (const name of namesIn(example.expression)) {
        if (!lessons.has(name)) lessons.set(name, { href: href + '?example=' + (i+1), title: example.question })
      }
    })
  }
}
for (const { reference, course } of Object.values(enginePaths)) {
  const entry = courses.find(c => c.id === course)
  if (entry && reference && !lessons.has(reference)) lessons.set(reference, {href: hrefFor('#course/'+entry.id), title:entry.title})
}

const operations = signatures.trim().split('\n').sort()
const term = computed(() => query.value.trim().toLowerCase())
const matching = computed(() => operations.filter((s) => s.split('(')[0].includes(term.value)))
const options = computed(() => matching.value.length ? matching.value : operations)
const selected = ref('lerp(x, y, t)')
const signature = computed(() => options.value.includes(selected.value) ? selected.value : options.value[0])
const selectedLesson = computed(() => lessons.get(signature.value.split('(')[0]))
const example = computed(() => {
  const [name, params] = signature.value.slice(0, -1).split('(')
  const inputs = params ? params.split(', ').map((p) => {
    if (name === 'lambert_wm1') return '-1/4'
    if (name === 'log1mexp') return '-1'
    // Avoid the pole at tan(π/2). Integer shapes also keep inverse
    // distribution examples quick enough for the browser.
    if (name === 'tanpi' || (p === 'x' && name.endsWith('_inv'))) return '1/4'
    if (p === 'a') return '1'
    if (p === 'b') return '2'
    if (p === 'c') return '3'
    if (p === 'd') return name === 'pow_ratio' ? '3' : '-4'
    if (p === 's' || p === 'n' || name === 'acosh') return '2'
    if (p === 'y') return '3/2'
    return '1/2'
  }) : []
  return 'RealFunction["' + name + '", {' + inputs.join(', ') + '}]'
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return CATEGORIES
  return CATEGORIES.map((c) => ({
    ...c,
    fns: c.fns.filter(
      (f) =>
        (f.name === 'RealFunction' && matching.value.length > 0) ||
        f.name.toLowerCase().includes(q) ||
        f.syntax.toLowerCase().includes(q) ||
        f.desc[lang.value].toLowerCase().includes(q),
    ),
  })).filter((c) => c.fns.length > 0)
})

const guide = computed(() => tm('guide') as unknown as { h: string; p: string }[])

// A real anchor for every function and category lets users bookmark or link
// directly into the reference, including when loaded from a collapsed search.
watch(() => props.route, async (route) => {
  query.value = ''
  await nextTick()
  if (route === '#docs') {
    search.value?.focus()
    body.value?.scrollTo(0, 0)
  } else {
    document.getElementById(route.slice(1))?.scrollIntoView()
  }
}, { immediate: true })
</script>

<template>
  <main class="docs">
    <div class="docs-search">
      <h2>{{ t('docs.title') }}</h2>
      <input ref="search" v-model="query" type="search" :placeholder="t('docs.search')" :aria-label="t('docs.search')" @input="body?.scrollTo(0,0)"/>
    </div>
    <div class="docs-grid">
      <nav :aria-label="t('docs.title')">
        <a href="#docs" @click="query = ''; body?.scrollTo(0,0)">{{ t('docs.guide') }}</a>
        <a v-for="cat in CATEGORIES" :key="cat.id" :href="'#docs/'+cat.id" @click="query = ''">{{ cat.title[lang] }}</a>
      </nav>
      <div ref="body" class="docs-body">
        <section v-if="!query" class="guide">
          <h3>{{ t('docs.guide') }}</h3>
          <div v-for="(g, i) in guide" :key="i" class="guide-item">
            <h4>{{ g.h }}</h4>
            <p>{{ g.p }}</p>
          </div>
        </section>

        <p v-if="filtered.length === 0" class="docs-empty">{{ t('docs.empty') }}</p>

        <section v-for="cat in filtered" :key="cat.id" class="docs-cat" :id="'docs/'+cat.id"
          :aria-current="route === '#docs/'+cat.id ? 'location' : undefined">
          <h3>{{ cat.title[lang] }}</h3>
          <div v-for="fn in cat.fns" :key="fn.name" :id="'docs/'+fn.name" class="fn"
            :aria-current="route === '#docs/'+fn.name ? 'location' : undefined">
            <a class="fn-syntax" :href="'#docs/'+fn.name">{{ fn.syntax }} <span aria-hidden="true">#</span></a>
            <p class="fn-desc">{{ fn.desc[lang] }}</p>
            <a v-if="lessons.has(fn.name)" class="worked-example" :href="lessons.get(fn.name)!.href">{{ lessons.get(fn.name)!.title[lang] }} ↗</a>
            <div v-if="fn.name === 'RealFunction'" class="operation">
              <select :value="signature" aria-label="RealFunction" @change="selected = ($event.target as HTMLSelectElement).value">
                <option v-for="op in options" :key="op">{{ op }}</option>
              </select>
              <a class="worked-example" v-if="selectedLesson" :href="selectedLesson.href">{{ selectedLesson.title[lang] }} ↗</a>
              <button class="fn-chip" :title="t('learn.open')" @click="emit('insert', example)">{{ example }}</button>
            </div>
            <div class="fn-ex">
              <button
                v-for="ex in fn.examples"
                :key="ex"
                class="fn-chip"
                :title="t('learn.open')"
                @click="emit('insert', ex)"
              >
                {{ ex }}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
.worked-example { display:inline-block; margin:0 0 .65rem; font-size:.91rem; text-decoration:none; color:var(--amber) }
.worked-example:hover { text-decoration: underline }
.operation {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 0 10px;
}
.operation select {
  font: 13px var(--font-mono);
  color: var(--chalk);
  background: var(--slate-raised);
  border: 1px solid var(--rule);
  max-width: 100%;
  padding: 6px;
  border-radius: 6px;
}
</style>
