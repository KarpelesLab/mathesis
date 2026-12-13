<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { courses } from '../../courses'
import type { Lang } from '../../i18n'
import LessonDemo from './LessonDemo.vue'

const props = defineProps<{ route: string }>()
const emit = defineEmits<{ insert: [expression: string] }>()
const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)

const levels = ['beginner', 'intermediate', 'advanced']
const query = ref('')
const level = ref(0)
const scroller = ref<HTMLElement>()
const demo = ref<InstanceType<typeof LessonDemo>>()
const feedback = ref<boolean>()
const featured = courses[0].lessons[0]
const catalogue = courses.flatMap(course => course.lessons.map((lesson, i) => ({
  course, lesson, level: i+1, url: `#course/${course.id}/${lesson.id}`,
})))
const selected = computed(() => catalogue.find(item =>
  item.url === props.route || (item.level === 1 && props.route === '#course/' + item.course.id),
))
const next = computed(() => {
  const item = selected.value
  if (!item || item.level === item.course.lessons.length) return '#courses'
  return catalogue[catalogue.indexOf(item) + 1].url
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return courses.map(course => ({
    ...course,
    items: catalogue.filter(item =>
      item.course === course &&
      (!level.value || item.level === level.value) &&
      (!q || [course.title[lang.value], item.lesson.title[lang.value], item.lesson.idea[lang.value],
        item.lesson.expression(item.lesson.initial)].some(text => text.toLowerCase().includes(q))),
    ),
  })).filter(course => course.items.length)
})

// Keep each experiment in place when visiting the notebook or another lesson.
const values = ref(Object.fromEntries(catalogue.map(({ lesson }) => [lesson.id, lesson.initial])))
const progressKey = 'mathesis.completed'
const completed = ref(new Set<string>())
try {
  const saved = JSON.parse(localStorage.getItem(progressKey) ?? '[]')
  if (Array.isArray(saved)) {
    for (const item of catalogue) if (saved.includes(item.lesson.id)) completed.value.add(item.lesson.id)
  }
} catch { /* Storage may be unavailable. Keep progress in memory. */ }

function check() {
  demo.value?.pause()
  const lesson = selected.value!.lesson
  feedback.value = lesson.solved(values.value[lesson.id])
  if (feedback.value) {
    completed.value.add(lesson.id)
    try { localStorage.setItem(progressKey, JSON.stringify([...completed.value])) } catch { /* session only */ }
  }
}

watch(() => props.route, () => {
  demo.value?.pause()
  feedback.value = undefined
  if (selected.value || props.route === '#courses') scroller.value?.scrollTo(0, 0)
})
</script>

<template>
  <main ref="scroller" class="learn scroll">
    <template v-if="!selected">
      <section class="feature waves">
        <div>
          <p class="kicker"><span/>{{ t('learn.featured') }}</p>
          <h1>{{ featured.title[lang] }}</h1>
          <p class="explain">{{ t('learn.intro') }}</p>
          <a :href="catalogue[0].url" class="primary">{{ t('learn.explore') }} <span>→</span></a>
        </div>
        <LessonDemo ref="demo" :lesson="featured" v-model="values[featured.id]"/>
      </section>
      <section class="catalogue">
        <div class="browse">
          <div>
            <h2>{{ t('learn.title') }}</h2>
            <span class="progress">{{ t('learn.completed', {done: completed.size, total: catalogue.length}) }}</span>
          </div>
          <div class="filters">
            <label class="lookup">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
              <input v-model="query" type="search" :placeholder="t('learn.search')" :aria-label="t('learn.search')">
            </label>
            <select v-model="level" :aria-label="t('learn.all')">
              <option :value="0">{{ t('learn.all') }}</option>
              <option v-for="(key,i) in levels" :key="key" :value="i+1">{{ t('learn.level',{n:i+1}) }} · {{ t('learn.'+key) }}</option>
            </select>
          </div>
        </div>
        <div class="course-grid">
          <section v-for="course in filtered" :key="course.id" :class="['course',course.id]">
            <h3>
              <a :href="'#course/'+course.id">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <g v-if="course.id==='waves'">
                    <path d="M1 20Q10  -8 20 20T39 20"/>
                    <path opacity=".5" d="M1 26Q10 -2 20 26T39 26"/>
                  </g>
                  <g v-else-if="course.id==='calculus'">
                    <path d="M3 4Q19 66 37 4"/><path d="M16 37L37 10"/>
                  </g>
                  <g v-else>
                    <path d="M5 12L21 3L36 12V29L21 37L5 29ZM5 12L21 21L36 12M21 21V37"/>
                  </g>
                </svg>
                {{ course.title[lang] }}
              </a>
            </h3>
            <a v-for="entry in course.items" :key="entry.url" class="lesson-link" :href="entry.url">
              <span class="level">{{ t('learn.level',{n:entry.level}) }}</span>
              <span>{{ entry.lesson.title[lang] }}</span>
              <span v-if="completed.has(entry.lesson.id)" class="tick" :title="t('learn.done')">
                ✓<span class="sr-only">{{ t('learn.done') }}</span>
              </span>
              <span v-else aria-hidden="true">→</span>
            </a>
          </section>
        </div>
        <p v-if="!filtered.length" class="empty">{{ t('learn.empty') }} <button @click="query='';level=0">{{ t('learn.reset') }}</button></p>
      </section>
    </template>

    <article v-else :class="['lesson', selected.course.id]">
      <nav class="crumb">
        <a href="#courses">← {{ t('learn.courses') }}</a><span>/</span>
        <a :href="'#course/'+selected.course.id">{{ selected.course.title[lang] }}</a>
      </nav>
      <div class="lesson-grid">
        <section>
          <p class="kicker">
            {{ t('learn.level',{n:selected.level}) }} · {{ t('learn.'+levels[selected.level-1]) }}
            <span v-if="completed.has(selected.lesson.id)">✓ {{ t('learn.done') }}</span>
          </p>
          <h1>{{ selected.lesson.title[lang] }}</h1>
          <p class="explain">{{ selected.lesson.idea[lang] }}</p>
        </section>
        <div class="experiment">
          <LessonDemo ref="demo" :key="selected.lesson.id" :lesson="selected.lesson"
            v-model="values[selected.lesson.id]" @update:model-value="feedback=undefined"/>
          <button class="try-notebook" @click="emit('insert', selected.lesson.expression(values[selected.lesson.id]))">
            <code>{{ selected.lesson.expression(values[selected.lesson.id]) }}</code>
            <span>{{ t('learn.open') }} →</span>
          </button>
          <div class="references">
            {{ t('learn.reference') }}
            <a v-for="name in selected.lesson.references" :key="name" :href="'#docs/' + name">{{ name }} ↗</a>
          </div>
        </div>
        <section class="task">
          <h2>{{ t('learn.task') }}</h2>
          <p>{{ selected.lesson.challenge[lang] }}</p>
          <div class="task-actions">
            <button class="primary" @click="check">{{ t('learn.check') }}</button>
            <a :href="next">{{ t(next === '#courses' ? 'learn.courses' : 'learn.next') }} →</a>
          </div>
          <div role="status">
            <p v-if="feedback !== undefined" class="feedback">
              <strong>{{ t(feedback ? 'learn.success' : 'learn.again') }}</strong>
              {{ feedback ? selected.lesson.insight[lang] : selected.lesson.hint[lang] }}
            </p>
          </div>
        </section>
      </div>
      <nav class="siblings" :aria-label="selected.course.title[lang]">
        <a v-for="entry in catalogue.filter(e=>e.course===selected!.course)" :key="entry.url" :href="entry.url"
          :aria-current="entry === selected ? 'page' : undefined">
          <span class="level">{{ t('learn.level',{n:entry.level}) }} {{ completed.has(entry.lesson.id) ? '✓' : '' }}</span>
          {{ entry.lesson.title[lang] }}
        </a>
      </nav>
    </article>
  </main>
</template>

<style scoped>
.learn { padding: 0 .25rem 3rem }
.waves { --course: #7bdcc0 }
.calculus { --course: #f1ad77 }
.linear { --course: #c0acf4 }
.learn a { color: inherit; text-decoration: none }
.learn h1, .learn h2, .learn h3 { margin: 0; font-family: var(--font-serif); font-weight: 600; letter-spacing: -.03em; line-height: 1.08 }
.feature, .lesson-grid { display: grid; grid-template-columns: 2fr 3fr; gap: 4.5%; align-items: center; padding: 2.5rem 0 }
.feature h1 { font-size: clamp(2.7rem,4.7vw,4.2rem); text-wrap: balance; line-height: 1.03 }
.kicker { color: var(--course); display: flex; align-items: center; gap: .7rem; font: 500 .76rem var(--font-mono); text-transform: uppercase; letter-spacing: .12em; margin: 0 0 1rem }
.feature .kicker span { display: inline-block; width: .48rem; height: .48rem; background: currentColor; border-radius: 50% }
.explain { line-height: 1.65; font-size: 1.06rem; color: var(--chalk-dim); margin: 1rem 0 1.7rem; max-width: 40ch }
.learn .primary {
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1.15rem;
  background: var(--amber);
  color: var(--slate);
  border-radius: .6rem;
  font: 600 .94rem var(--font-sans);
  padding: .72rem 1.15rem;
}
.primary span { font-size: 1.3rem; line-height: 1 }
.learn .primary:hover { background: #f7cb78 }
.catalogue { border-top: 1px solid var(--rule); padding-top: 1.75rem }
.browse, .browse > div { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap }
.browse { justify-content: space-between; margin-bottom: 1.25rem }
.browse > .filters { gap: .6rem }
.browse h2 { font-size: 2rem }
.progress { color: var(--dust); font: .8rem var(--font-mono) }
.lookup { position: relative }
.lookup svg, h3 svg { stroke: currentColor; stroke-width: 2; fill: none; stroke-linejoin: round; stroke-linecap: round }
.lookup svg { width: 1rem; position: absolute; top: .74rem; left: .8rem; color: var(--dust) }
.browse input, .browse select {
  font: .9rem var(--font-sans);
  min-height: 2.5rem;
  background: var(--slate-raised);
  color: var(--chalk-dim);
  border: 1px solid var(--rule);
  border-radius: .55rem;
  padding: .4rem .65rem;
}
.browse input { width: 14rem; padding-left: 2.25rem }
.browse input::placeholder { color: var(--dust) }
.browse select { cursor: pointer }
.course-grid, .siblings { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 1.25rem }
.course { background: var(--slate-raised); border: 1px solid var(--rule); padding: 0 1.25rem .35rem; border-radius: 1rem }
h3 a { display: flex; align-items: center; gap: .85rem; min-height: 5rem; font-size: 1.55rem }
h3 svg { width: 38px; color: var(--course); flex: none }
.lesson-link { display: grid; grid-template-columns: auto 1fr auto; align-items: center; border-top: 1px solid var(--rule); gap: .8rem; padding: .95rem 0; font-size: .92rem }
.lesson-link > span:last-child { font-size: 1.1rem; color: var(--dust); line-height: 1 }
.level { font: 500 .73rem var(--font-mono); color: var(--course); white-space: nowrap }
.learn .lesson-link:hover, .lesson-link:hover > span:last-child, .lesson-link > .tick:last-child, h3 a:hover, .siblings a:hover, .crumb a:hover { color: var(--course) }
.empty button { color: var(--amber); border: 0; background: transparent; cursor: pointer; font-size: inherit }
.crumb { display: flex; gap: 1rem; margin-top: 1.7rem; color: var(--chalk-dim); font-size: .94rem }
.crumb span { color: var(--faint) }
.lesson-grid { align-items: start; row-gap: 0 }
.lesson h1 { font-size: clamp(2.15rem,3.6vw,3.5rem); text-wrap: balance }
.lesson .explain { max-width: none; font-size: 1rem }
.experiment { grid-column: 2; grid-row: 1 / 3; min-width: 0 }
.try-notebook { display: flex; gap: 1rem; justify-content: space-between; align-items: center; width: 100%; color: var(--amber); border: 1px solid var(--rule); border-radius: .6rem; padding: 1rem; background: var(--slate-raised); margin-top: .9rem; cursor: pointer; font: .9rem var(--font-sans) }
.try-notebook:hover { border-color: var(--amber) }
.try-notebook span { flex: none }
.try-notebook code { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: left; font: .92rem var(--font-mono); color: var(--chalk) }
.references { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; color: var(--dust); font-size: .84rem; margin: 1rem .2rem }
.references a { color: var(--chalk-dim); font: .82rem var(--font-mono) }
.references a:hover { color: var(--amber) }
.task { border-top: 1px solid var(--rule); padding-top: 1.2rem }
.task h2 { font-size: 1.5rem }
.task p { margin: .75rem 0 1.1rem; line-height: 1.55 }
.task-actions { display: flex; gap: 1.3rem; flex-wrap: wrap; align-items: center; font-size: .9rem; color: var(--amber) }
.task-actions a:hover { text-decoration: underline }
.task .feedback { color: var(--chalk-dim); margin: 1.2rem 0 0; font-size: .96rem }
.feedback strong { color: var(--course) }
.siblings a { display: grid; gap: .4rem; font-size: .94rem; padding: 1rem .15rem; border-top: 2px solid var(--rule) }
.siblings [aria-current] { border-color: var(--course) }
@media (max-width: 980px) {
  .course-grid { gap: .8rem }
  .course { padding: 0 .85rem .3rem }
  .lesson-link { font-size: .86rem; gap: .55rem }
  h3 a { font-size: 1.35rem; gap: .55rem }
  h3 svg { width: 32px }
  .lesson-grid { grid-template-columns: 1fr 1.25fr }
}
@media (max-width: 790px) {
  .course-grid { grid-template-columns: 1fr }
  .feature, .lesson-grid { grid-template-columns: 1fr; padding: 1.6rem 0; gap: 1.4rem }
  .experiment { grid-column: auto; grid-row: auto }
  .lesson .explain { margin-bottom: 0 }
  .feature h1 { font-size: 2.4rem }
  .kicker { font-size: .7rem; margin-bottom: .65rem }
  .explain { font-size: 1rem; margin: .75rem 0 1rem; max-width: none }
  .browse { gap: .75rem }
  .browse > div { gap: .55rem }
  .browse h2 { font-size: 1.65rem }
  .progress { font-size: .72rem }
  .filters, .browse input { width: 100%; min-width: 0 }
  .filters > * { flex: 1; min-width: 0 }
  .browse input, .browse select { font-size: .8rem }
  h3 a { min-height: 4rem }
  .siblings { grid-template-columns: 1fr; gap: 0 }
  .siblings a { display: flex; align-items: center; gap: 1rem }
  .try-notebook { flex-direction: column; align-items: start; gap: .55rem }
  .try-notebook code { max-width: 100% }
}
</style>
