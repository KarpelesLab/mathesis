<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { hrefFor, stepQuery } from '../../routes'
import { connections, courses, subjects } from '../../courses'
import { text, type Course } from '../../courseTypes'
import type { Lang } from '../../i18n'
import { heart, drawingCourse } from '../../drawing'
import FeatureIndex from './FeatureIndex.vue'
import MethodIndex from './MethodIndex.vue'
import { nativeGuide } from '../../nativeGuide'
import { featuresOf } from '../../enginePaths'
import Reader from './Reader.vue'
import Cover from './Cover.vue'
import { renderJulia } from './boards/julia'

const props = defineProps<{ route: string; search: string }>()
const emit = defineEmits<{ insert: [expression: string]; sketch: [] }>()
const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const active = shallowRef<Course>()
const chapter = ref<string>()
const target = ref('')
const visible = computed(() => props.route === heart.route || props.route.startsWith('#course/'))
watch(
  [() => props.route, () => props.search],
  ([route, params]) => {
    // Keep reading position when someone opens a related function or example.
    if (route === '#courses') active.value = undefined
    else if (visible.value) {
      const [, id, name] = route.split('/')
      active.value = route === heart.route ? drawingCourse : courses.find((c) => c.id === id)
      chapter.value = name
      target.value = params
    }
  },
  { immediate: true },
)

const levels = ['beginner', 'intermediate', 'advanced']
const query = ref('')
const level = ref(0)
const subject = ref('')
const anySubject = text('All subjects', 'Toutes les matières', 'すべての分野')
const featured = courses.find((c) => c.id === 'complex')!
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return subjects
    .filter((s) => !subject.value || s.id === subject.value)
    .map((s) => ({
      ...s,
      matches: s.courses
        .map((course) => ({
          course,
          items: course.lessons.flatMap((lesson, i) => {
            const difficulty = course.applicationOf ? 1 : i + 1
            if (level.value && level.value !== difficulty) return []
            const href = hrefFor(course.id === 'drawing' ? heart.route : '#course/' + course.id + '/' + lesson.id)
            const matches = (s: string) => s.toLowerCase().includes(q)
            const native =
              q &&
              nativeGuide.find(
                (g) =>
                  g.lesson === lesson && (g.names.some((n) => n.toLowerCase() === q) || g.task.toLowerCase() === q),
              )
            if (native) return [{ title: native.title, level: difficulty, href: native.href }]
            if (
              !q ||
              [
                course.title[lang.value],
                course.subtitle[lang.value],
                ...(course.applicationOf ? connections(course).map((c) => c.title[lang.value]) : []),
                ...featuresOf(course.id),
                ...nativeGuide.filter((g) => g.lesson === lesson).flatMap((g) => [g.task, ...g.names]),
                lesson.title[lang.value],
                lesson.expression,
                ...lesson.references,
              ].some(matches)
            )
              return [{ title: lesson.title, level: difficulty, href }]
            // A term defined in a single step should lead to the explanation,
            // including when the definition is in the note below the equation.
            const step = lesson.steps.findIndex((item) =>
              [item.heading, item.body, item.note].some((part) => part && matches(part[lang.value])),
            )
            if (step >= 0)
              return [
                { title: lesson.steps[step].heading, level: difficulty, href: href + stepQuery(course.id, step) },
              ]
            return (lesson.examples ?? []).flatMap((example, k) =>
              [example.expression, example.question[lang.value], example.explanation[lang.value]].some(matches)
                ? [{ title: example.question, level: difficulty, href: href + '?example=' + (k + 1) }]
                : [],
            )
          }),
        }))
        .filter((c) => c.items.length),
    }))
    .filter((s) => s.matches.length)
})
const cover = ref<HTMLCanvasElement>()
watch(cover, (el) => {
  if (el) renderJulia(el, 1, 0, 0, 3.6, 1344)
})
const headline = text('From a line to a fractal', 'D’une droite à une fractale', '数直線からフラクタルへ')
const intro = text(
  'Start at zero. Watch a line grow into a plane, see how multiplying by i turns an arrow, then follow that arrow into a Julia set.',
  'Partez de zéro. Regardez une droite devenir un plan, puis une multiplication par i faire tourner une flèche. Suivez-la jusqu’à un ensemble de Julia.',
  'ゼロから始めましょう。数直線が平面に広がり、i を掛けると矢印が回ります。その先にはジュリア集合が待っています。',
)
const start = text('Start with the line', 'Commencer par la droite', '数直線から始める')
const jump = text('Jump to the fractal', 'Voir la fractale', 'フラクタルへ')
</script>
<template>
  <Reader
    v-if="active"
    :key="active.id"
    :course="active"
    :chapter="chapter"
    :query="target"
    :visible="visible"
    @insert="emit('insert', $event)"
    @sketch="emit('sketch')"
  />
  <main v-else class="catalogue scroll">
    <section class="feature">
      <canvas v-if="route === '#courses'" ref="cover" aria-hidden="true" />
      <div class="pitch">
        <div class="overline"><span></span>{{ featured.title[lang] }}</div>
        <h1>{{ headline[lang] }}</h1>
        <p>{{ intro[lang] }}</p>
        <div class="intro-links">
          <a class="start" :href="hrefFor('#course/complex')">{{ start[lang] }} <span>→</span></a>
          <a :href="hrefFor('#course/complex/julia')">{{ jump[lang] }} ↗</a>
        </div>
      </div>
    </section>
    <header>
      <h2>{{ t('learn.title') }}</h2>
      <div class="filter">
        <input type="search" v-model="query" :placeholder="t('learn.search')" :aria-label="t('learn.search')" />
        <select v-model="level" :aria-label="t('learn.all')">
          <option :value="0">{{ t('learn.all') }}</option>
          <option v-for="(key, i) of levels" :key="key" :value="i + 1">{{ t('learn.' + key) }}</option>
        </select>
      </div>
    </header>
    <nav class="subjects" :aria-label="anySubject[lang]">
      <button :aria-pressed="!subject" @click="subject = ''">{{ anySubject[lang] }}</button>
      <button
        v-for="branch of subjects"
        :key="branch.id"
        :aria-pressed="branch.id === subject"
        @click="subject = branch.id"
      >
        {{ branch.title[lang] }}
      </button>
      <select class="subject-picker" v-model="subject" :aria-label="anySubject[lang]">
        <option value="">{{ anySubject[lang] }}</option>
        <option v-for="branch of subjects" :key="branch.id" :value="branch.id">{{ branch.title[lang] }}</option>
      </select>
    </nav>
    <FeatureIndex />
    <MethodIndex />
    <section class="branch" v-for="branch in filtered" :key="branch.id" :data-subject="branch.id">
      <h2>{{ branch.title[lang] }}</h2>
      <div class="course-grid">
        <article
          v-for="{ course, items } in branch.matches"
          :key="course.id"
          :data-application="course.applicationOf ? course.id : undefined"
        >
          <a
            class="entry"
            :href="
              query || level
                ? items[0].href
                : hrefFor(course.id === 'drawing' ? heart.route : '#course/' + course.id)
            "
          >
            <Cover :id="course.id" />
            <h3>{{ course.title[lang] }} <span>↗</span></h3>
            <p class="problem" v-if="course.applicationOf">{{ course.subtitle[lang] }}</p>
          </a>
          <a class="topic" v-for="item of items" :key="item.href" :href="item.href">
            <span>{{ item.title[lang] }}</span>
            <small>{{ t('learn.' + levels[item.level - 1]) }}</small>
          </a>
        </article>
      </div>
    </section>
    <p v-if="!filtered.length">{{ t('learn.empty') }}</p>
  </main>
</template>

<style scoped>
.catalogue {
  padding: 0 0.4rem 3rem 0;
}
.feature {
  position: relative;
  isolation: isolate;
  min-height: clamp(24rem, 36vw, 34rem);
  display: flex;
  align-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--rule);
}
.feature canvas {
  position: absolute;
  right: -6%;
  z-index: -1;
  width: 72%;
  mask-image: linear-gradient(to right, transparent 0%, black 39%, black 85%, transparent 100%);
  transform: rotate(-10deg);
}
.pitch {
  padding: 3rem 0.2rem;
  width: 55%;
  max-width: 43rem;
}
.overline {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  text-transform: uppercase;
  font: 0.82rem var(--font-mono);
  letter-spacing: 0.12em;
  color: #80e4d4;
}
.overline span {
  width: 1.8rem;
  height: 1px;
  background: currentColor;
}
h1,
h2,
h3 {
  font-family: var(--font-serif);
  font-weight: 500;
  text-wrap: balance;
  letter-spacing: -0.035em;
  margin: 0;
}
h1 {
  font-size: clamp(3rem, 5.8vw, 6.2rem);
  line-height: 1;
  margin: 1.1rem 0;
}
p {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.65;
  color: #c8d6df;
  max-width: 42ch;
  margin: 0;
}
a {
  text-decoration: none;
  color: inherit;
}
.intro-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-size: 0.96rem;
  flex-wrap: wrap;
  margin-top: 1.8rem;
}
.start {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 0.85rem 1.25rem;
  background: var(--amber);
  color: #08131f;
  font-weight: 600;
  border-radius: 2rem;
}
.start:hover {
  background: #ffe7be;
}
.start span {
  font-size: 1.3rem;
  line-height: 1;
}
header {
  margin: 2rem 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
h2 {
  font-size: clamp(2rem, 3vw, 3rem);
}
.filter {
  display: flex;
  gap: 0.5rem;
}
input,
select {
  font: inherit;
  font-size: 0.92rem;
  min-width: 0;
  color: #deecee;
  border: 1px solid #365066;
  background: #0f2030;
  padding: 0.7rem 0.9rem;
  border-radius: 0.65rem;
}
input::placeholder {
  color: #a5b8c5;
}
.subjects {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 2.2rem;
}
.subjects button {
  background: none;
  border: 1px solid #365066;
  color: var(--chalk-dim);
  cursor: pointer;
  font: inherit;
  font-size: 0.87rem;
  padding: 0.55rem 0.9rem;
  border-radius: 2rem;
}
.subjects button:hover {
  border-color: #80e4d4;
}
.subject-picker {
  display: none;
}
@media (max-width: 980px) {
  .subjects button:nth-of-type(n + 4) {
    display: none;
  }
  .subject-picker {
    display: block;
    flex: 1 1 15rem;
    max-width: 100%;
  }
}
.subjects button[aria-pressed='true'] {
  background: #80e4d4;
  color: #08131f;
  border-color: #80e4d4;
}
.branch {
  margin-bottom: 3rem;
}
.branch h2 {
  display: flex;
  gap: 1.25rem;
  align-items: center;
  color: #8be5db;
  font: 0.85rem var(--font-mono);
  letter-spacing: 0.075em;
  text-transform: uppercase;
  margin-bottom: 1.15rem;
}
.branch h2:after {
  content: '';
  height: 1px;
  background: var(--rule);
  flex: 1;
}
.course-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.8rem 1.6rem;
}
.cover {
  border-radius: 1rem;
}
h3 {
  font-size: clamp(1.58rem, 2.25vw, 2.18rem);
  line-height: 1.15;
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
h3 span {
  font: 1.15rem var(--font-sans);
  color: var(--amber);
}
article[data-application] {
  display: flex;
  flex-direction: column;
}
article[data-application] .entry {
  flex: 1;
}
.problem {
  font-size: 1rem;
  line-height: 1.55;
  color: var(--chalk-dim);
  margin: -0.2rem 0 1.15rem;
}
.entry:hover h3,
.topic:hover,
.intro-links a + a:hover {
  color: var(--amber);
}
.topic {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  padding: 0.85rem 0;
  border-top: 1px solid var(--rule);
  color: var(--chalk-dim);
  font-size: 0.95rem;
}
small {
  font-size: 0.75rem;
  color: var(--dust);
}
@media (max-width: 1030px) {
  .course-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .intro-links {
    gap: 1rem;
    font-size: 0.89rem;
  }
}
@media (max-width: 720px) {
  .catalogue {
    padding-right: 0;
  }
  .pitch {
    width: 100%;
    padding: 12.5rem 0.4rem 1.5rem;
  }
  .feature canvas {
    width: 120%;
    right: -10%;
    top: calc(6rem - 50vw);
    mask-image: radial-gradient(ellipse 56% 34%, black 32%, transparent 98%);
    transform: rotate(-18deg);
  }
  h1 {
    font-size: clamp(2.5rem, 10vw, 3.4rem);
    margin: 0.75rem 0;
  }
  .filter {
    width: 100%;
  }
  input {
    flex: 1;
  }
  header {
    margin: 1.3rem 0 1rem;
    gap: 0.7rem;
  }
  .start {
    gap: 0.45rem;
    padding: 0.7rem 0.95rem;
  }
  .intro-links {
    margin-top: 1.2rem;
    gap: 0.9rem;
    font-size: 0.86rem;
  }
}
@media (max-width: 600px) {
  .course-grid {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
}
</style>
