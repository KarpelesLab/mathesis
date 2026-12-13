<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { text, type Lesson } from '../../courses'
import type { Lang } from '../../i18n'
import { hrefFor } from '../../routes'
import { shareLink } from '../../share'
import LessonDemo from './LessonDemo.vue'

const props = defineProps<{
  lesson: Lesson
  course: string
  level: number
  done: boolean
  next: string
}>()
const value = defineModel<number>({ required: true })
const emit = defineEmits<{ insert: [expression: string]; solved: [] }>()
const { t, locale } = useI18n({useScope:'global'})
const lang = computed(() => locale.value as Lang)
const stage = ref(0)
const feedback = ref<boolean>()
const heading = ref<HTMLDivElement>()
const demo = ref<InstanceType<typeof LessonDemo>>()
const parts = [
  text('Explore', 'Explorer', '観察'),
  text('Challenge', 'Défi', '挑戦'),
  text('Explanation', 'Explication', '解説'),
]
const reveal = text('See why', 'Comprendre', '理由を見る')
const tryIt = text('Take the challenge', 'Relever le défi', '挑戦する')
const revisit = text('Start over', 'Recommencer', '最初から')
const sample = computed(() => {
  const {min,max,step=1,solved} = props.lesson
  for (let i = 0; i <= (max-min)/step; i++) {
    const v = Number((min + i * step).toFixed(3))
    if (solved(v)) return v
  }
  throw new Error('Unreachable lesson challenge: ' + props.lesson.id)
})
const expression = computed(() => props.lesson.expression(value.value))

const notice = ref('')
let timeout: number | undefined
async function share() {
  const { question, title } = props.lesson
  const outcome = await shareLink(location.origin + location.pathname, question[lang.value], title[lang.value])
  if (outcome === 'cancelled') return
  notice.value = t('toast.' + outcome)
  clearTimeout(timeout)
  timeout = window.setTimeout(() => notice.value = '', 2400)
}
onBeforeUnmount(() => clearTimeout(timeout))

function go(part: number) {
  if (stage.value === part) return
  demo.value?.pause()
  demo.value?.resetSeed()
  // The explanation starts from a worked solution, even if the learner
  // skipped straight to it. Only checking a correct answer records progress.
  if (part === 2 && !props.lesson.solved(value.value)) value.value = sample.value
  if (stage.value === 2) value.value = props.lesson.initial
  feedback.value = undefined
  stage.value = part
  // In the stacked mobile layout the controls may be a screen below the
  // question. Bring the next part into view if the previous one scrolled away.
  nextTick(() => {
    if (heading.value && heading.value.getBoundingClientRect().top < 80) {
      heading.value.scrollIntoView({block:'start'})
    }
  })
}

function check() {
  demo.value?.pause()
  demo.value?.resetSeed()
  feedback.value = props.lesson.solved(value.value)
  if (feedback.value) emit('solved')
}
</script>

<template>
  <article class="lesson">
    <div class="journey">
      <nav class="crumb">
        <a href="#courses">← {{ t('learn.courses') }}</a>
        <span>/</span>{{ course }}
      </nav>
      <button class="share" @click="share" :aria-label="t('nav.share')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"/></svg>
        <span>{{ t('nav.share') }}</span>
      </button>
      <div v-if="notice" role="status" class="toast">{{ notice }}</div>
      <nav class="steps" :aria-label="lesson.title[lang]">
        <button v-for="(part,i) in parts" :key="i" @click="go(i)" :aria-current="stage === i ? 'step' : undefined">
          <span>{{ i + 1 }}</span>{{ part[lang] }}
        </button>
      </nav>
    </div>
    <div class="story">
      <div ref="heading" class="question">
        <p class="topic">{{ t('learn.level', {n: level}) }} · {{ lesson.title[lang] }}
          <span v-if="done" :title="t('learn.done')">✓</span>
        </p>
        <h1>{{ lesson.question[lang] }}</h1>
        <div :key="stage" class="copy">
          <p v-if="stage===0">{{ lesson.idea[lang] }}</p>
          <p v-else-if="stage===1" class="task">{{ lesson.challenge[lang] }}</p>
          <p v-else>{{ lesson.insight[lang] }}</p>
        </div>
      </div>
      <figure>
        <LessonDemo ref="demo" :lesson="lesson" :target="stage > 0" v-model="value" @update:model-value="feedback = undefined"/>
      </figure>
      <div class="actions-row">
        <p class="feedback" role="status" v-if="stage===1 && feedback !== undefined">
          <strong>{{ t(feedback ? 'learn.success' : 'learn.again') }}</strong>
          {{ feedback ? lesson.readout(value) : lesson.hint[lang] }}
        </p>
        <button v-if="stage===0" class="primary" @click="go(1)">{{ tryIt[lang] }} →</button>
        <template v-else-if="stage===1">
          <button v-if="!feedback" class="primary check" @click="check">{{ t('learn.check') }}</button>
          <button :class="{primary: feedback}" @click="go(2)">{{ reveal[lang] }} →</button>
        </template>
        <template v-else>
          <a :href="hrefFor(next)" class="primary">{{ t(next === '#courses' ? 'learn.courses' : 'learn.next') }} →</a>
          <button @click="go(0)">↺ {{ revisit[lang] }}</button>
        </template>
      </div>
    </div>
    <div class="beyond">
      <button class="try-notebook" @click="emit('insert',expression)">
        <code>{{ expression }}</code>
        <span>{{ t('learn.open') }} →</span>
      </button>
      <div class="references">
        {{ t('learn.reference') }}
        <a v-for="name in lesson.references" :key="name" :href="'#docs/'+name">{{ name }} ↗</a>
      </div>
    </div>
    <slot/>
  </article>
</template>

<style scoped>
.lesson {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  max-width: 1550px;
  margin: 0 auto;
}
button, a { color: var(--chalk-dim); text-decoration: none; background: none; border: none; cursor: pointer; font: inherit; padding: 0 }
button:hover, a:hover { color: var(--course) }
.journey, .steps, .steps button, .crumb { display: flex; align-items: center; gap: 1rem }
.journey { padding: clamp(1rem,3.5vh,2.5rem) 0; justify-content: space-between; font-size: .92rem }
.crumb span { color: var(--faint) }
.share { order: 3; display: inline-flex; gap: .45rem; align-items: center; color: var(--amber); padding: .4rem }
.share svg { width: 1.15rem; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round }
.steps { gap: clamp(1rem,2.6vw,3rem) }
.steps button { gap: .55rem }
.steps span { border-radius: 50%; border: 1px solid #486156; width: 1.7rem; height: 1.7rem; display: grid; place-items: center; font: .8rem var(--font-mono) }
.steps [aria-current] { color: var(--course) }
.steps [aria-current] span { background: var(--course); border-color: transparent; color: var(--slate) }
.story {
  display: grid;
  grid-template-columns: 34% minmax(0,1fr);
  grid-template-rows: auto auto;
  gap: 0 4%;
  align-content: center;
  padding: clamp(1.5rem,4vh,4rem) 0;
  flex: 1;
}
.question { align-self: end; scroll-margin-top: .65rem }
.topic { font: 500 .8rem/1.5 var(--font-mono); letter-spacing: .09em; color: var(--course); text-transform: uppercase; margin: 0 0 1.2rem }
h1 { font: 600 clamp(2.4rem,3.9vw,4.15rem)/1.05 var(--font-serif); letter-spacing: -.04em; text-wrap: balance; margin: 0 }
.copy { animation: rise .25s ease both }
.copy p { font-size: clamp(1.02rem,1.28vw,1.18rem); line-height: 1.65; color: var(--chalk-dim); margin: 1.2rem 0 0 }
.copy .task { color: var(--chalk); font-size: 1.23rem }
figure { grid-column: 2; grid-row: 1 / 3; align-self: center; min-width: 0; margin: 0 }
.actions-row { align-self: start; margin: 1.6rem 0 0; display: flex; gap: 1.1rem; align-items: center; flex-wrap: wrap; font-size: .94rem }
.primary { display: inline-flex; background: var(--amber); color: var(--slate); padding: .85rem 1.3rem; border-radius: .6rem; font-weight: 600 }
.primary:hover { background: var(--chalk); color: var(--slate) }
.feedback { width: 100%; line-height: 1.55; color: var(--chalk-dim); margin: 0 }
.feedback strong { color: var(--course) }
.beyond { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; padding: 1.2rem 0; border-top: 1px solid var(--rule) }
.try-notebook { display: flex; flex: 1; min-width: 0; gap: 1.5rem; align-items: center; text-align: left; font-size: .9rem; color: var(--amber) }
.try-notebook code { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: .94rem var(--font-mono); color: var(--chalk) }
.try-notebook span { flex: none }
.references { display: flex; gap: 1rem; flex-wrap: wrap; color: var(--dust); font-size: .86rem }
.references a { font: .83rem var(--font-mono) }
@media (min-width: 960px) and (max-height: 820px) {
  .story { padding-block: 1rem }
  .journey { padding-block: 1rem }
  .copy p { font-size: 1.02rem }
  h1 { font-size: clamp(2.45rem,3.55vw,3.3rem) }
}
@media (max-width: 960px) {
  .journey { font-size: .86rem }
  .story { grid-template-columns: 38% minmax(0,1fr); gap: 0 3% }
  .beyond { flex-direction: column; align-items: stretch; gap: .8rem }
}
@media (max-width: 790px) {
  .journey { display: grid; grid-template-columns: 1fr auto; gap: .75rem; justify-content: stretch }
  .share { order: 0 }
  .share span { display: none }
  .steps { grid-column: span 2 }
  .steps { justify-content: space-between; gap: .25rem }
  .steps button { gap: .35rem; font-size: .8rem }
  .steps span { width: 1.35rem; height: 1.35rem; font-size: .72rem }
  .story { display: flex; flex-direction: column; justify-content: center; padding: .8rem 0 1.7rem; gap: 1.25rem }
  .topic { margin-bottom: .7rem; font-size: .72rem }
  h1 { font-size: clamp(2rem,7.2vw,3.2rem); text-wrap: pretty }
  .copy p, .copy .task { margin-top: .85rem; font-size: 1rem; line-height: 1.55 }
  figure, .question, .actions-row { width: 100% }
  .actions-row { margin: 0 }
  .try-notebook { display: grid; gap: .5rem; grid-template-columns: minmax(0,1fr) }
  .references { font-size: .8rem; gap: .65rem }
}
</style>
