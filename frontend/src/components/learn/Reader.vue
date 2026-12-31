<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Lang } from '../../i18n'
import { text, type Course, type Step } from '../../courseTypes'
import { drawingArms, hrefFor, stepQuery } from '../../routes'
import { shareLink } from '../../share'
import { heart } from '../../drawing'
import { connections, nextCourse } from '../../courses'

const boards = {
  spectra: defineAsyncComponent(() => import('./boards/SpectraBoard.vue')),
  powersums: defineAsyncComponent(() => import('./boards/PowersumsBoard.vue')),
  quadrature: defineAsyncComponent(() => import('./boards/QuadratureBoard.vue')),
  approximants: defineAsyncComponent(() => import('./boards/ApproximantsBoard.vue')),
  towers: defineAsyncComponent(() => import('./boards/TowersBoard.vue')),
  certificates: defineAsyncComponent(() => import('./boards/CertificatesBoard.vue')),
  interpolation: defineAsyncComponent(() => import('./boards/InterpolationBoard.vue')),
  trajectories: defineAsyncComponent(() => import('./boards/TrajectoriesBoard.vue')),
  gradients: defineAsyncComponent(() => import('./boards/GradientsBoard.vue')),
  echo: defineAsyncComponent(() => import('./boards/EchoBoard.vue')),
  heating: defineAsyncComponent(() => import('./boards/HeatingBoard.vue')),
  modular: defineAsyncComponent(() => import('./boards/ModularBoard.vue')),
  eisenstein: defineAsyncComponent(() => import('./boards/EisensteinBoard.vue')),
  periods: defineAsyncComponent(() => import('./boards/PeriodsBoard.vue')),
  factorizations: defineAsyncComponent(() => import('./boards/FactorizationsBoard.vue')),
  matrixfunctions: defineAsyncComponent(() => import('./boards/MatrixfunctionsBoard.vue')),
  iteration: defineAsyncComponent(() => import('./boards/IterationBoard.vue')),
  cubes: defineAsyncComponent(() => import('./boards/CubesBoard.vue')),
  clocks: defineAsyncComponent(() => import('./boards/ClocksBoard.vue')),
  divisors: defineAsyncComponent(() => import('./boards/DivisorsBoard.vue')),
  recurrences: defineAsyncComponent(() => import('./boards/RecurrencesBoard.vue')),
  ideals: defineAsyncComponent(() => import('./boards/IdealsBoard.vue')),
  fieldunits: defineAsyncComponent(() => import('./boards/FieldunitsBoard.vue')),
  lambert: defineAsyncComponent(() => import('./boards/LambertBoard.vue')),
  bessel: defineAsyncComponent(() => import('./boards/BesselBoard.vue')),
  orthogonal: defineAsyncComponent(() => import('./boards/OrthogonalBoard.vue')),
  pendulum: defineAsyncComponent(() => import('./boards/PendulumBoard.vue')),
  randomart: defineAsyncComponent(() => import('./boards/RandomartBoard.vue')),
  projection: defineAsyncComponent(() => import('./boards/ProjectionBoard.vue')),
  modes: defineAsyncComponent(() => import('./boards/ModesBoard.vue')),
  catenary: defineAsyncComponent(() => import('./boards/CatenaryBoard.vue')),
  diffraction: defineAsyncComponent(() => import('./boards/DiffractionBoard.vue')),
  cancellation: defineAsyncComponent(() => import('./boards/CancellationBoard.vue')),
  confidence: defineAsyncComponent(() => import('./boards/ConfidenceBoard.vue')),
  diagnostics: defineAsyncComponent(() => import('./boards/DiagnosticsBoard.vue')),
  classification: defineAsyncComponent(() => import('./boards/ClassificationBoard.vue')),
  normalforms: defineAsyncComponent(() => import('./boards/NormalformsBoard.vue')),
  kernel: defineAsyncComponent(() => import('./boards/KernelBoard.vue')),
  integralbasis: defineAsyncComponent(() => import('./boards/IntegralbasisBoard.vue')),
  euler: defineAsyncComponent(() => import('./boards/EulerBoard.vue')),
  zeta: defineAsyncComponent(() => import('./boards/ZetaBoard.vue')),
  quadratic: defineAsyncComponent(() => import('./boards/QuadraticBoard.vue')),
  summaries: defineAsyncComponent(() => import('./boards/SummariesBoard.vue')),
  regression: defineAsyncComponent(() => import('./boards/RegressionBoard.vue')),
  arrivals: defineAsyncComponent(() => import('./boards/ArrivalsBoard.vue')),
  continued: defineAsyncComponent(() => import('./boards/ContinuedBoard.vue')),
  egyptian: defineAsyncComponent(() => import('./boards/EgyptianBoard.vue')),
  bitwise: defineAsyncComponent(() => import('./boards/BitwiseBoard.vue')),
  headphones: defineAsyncComponent(() => import('./boards/HeadphonesBoard.vue')),
  printing: defineAsyncComponent(() => import('./boards/PrintingBoard.vue')),
  umbrella: defineAsyncComponent(() => import('./boards/UmbrellaBoard.vue')),
  bakery: defineAsyncComponent(() => import('./boards/BakeryBoard.vue')),
  sorting: defineAsyncComponent(() => import('./boards/SortingBoard.vue')),
  pixels: defineAsyncComponent(() => import('./boards/PixelsBoard.vue')),
  polynomials: defineAsyncComponent(() => import('./boards/PolynomialsBoard.vue')),
  exact: defineAsyncComponent(() => import('./boards/ExactBoard.vue')),
  convolution: defineAsyncComponent(() => import('./boards/ConvolutionBoard.vue')),
  wire: defineAsyncComponent(() => import('./boards/WireBoard.vue')),
  bridges: defineAsyncComponent(() => import('./boards/BridgesBoard.vue')),
  parallel: defineAsyncComponent(() => import('./boards/ParallelBoard.vue')),
  multivariate: defineAsyncComponent(() => import('./boards/MultivariateBoard.vue')),
  series: defineAsyncComponent(() => import('./boards/SeriesBoard.vue')),
  special: defineAsyncComponent(() => import('./boards/SpecialBoard.vue')),
  sampling: defineAsyncComponent(() => import('./boards/SamplingBoard.vue')),
  distributions: defineAsyncComponent(() => import('./boards/DistributionsBoard.vue')),
  fitting: defineAsyncComponent(() => import('./boards/FittingBoard.vue')),
  units: defineAsyncComponent(() => import('./boards/UnitsBoard.vue')),
  sparse: defineAsyncComponent(() => import('./boards/SparseBoard.vue')),
  constants: defineAsyncComponent(() => import('./boards/ConstantsBoard.vue')),
  primes: defineAsyncComponent(() => import('./boards/PrimesBoard.vue')),
  padic: defineAsyncComponent(() => import('./boards/PadicBoard.vue')),
  lfunctions: defineAsyncComponent(() => import('./boards/LfunctionsBoard.vue')),
  galois: defineAsyncComponent(() => import('./boards/GaloisBoard.vue')),
  numberfields: defineAsyncComponent(() => import('./boards/NumberfieldsBoard.vue')),
  elliptic: defineAsyncComponent(() => import('./boards/EllipticBoard.vue')),
  bounds: defineAsyncComponent(() => import('./boards/BoundsBoard.vue')),
  roots: defineAsyncComponent(() => import('./boards/RootsBoard.vue')),
  integral: defineAsyncComponent(() => import('./boards/IntegralBoard.vue')),
  integers: defineAsyncComponent(() => import('./boards/IntegersBoard.vue')),
  binary: defineAsyncComponent(() => import('./boards/BinaryBoard.vue')),
  decimal: defineAsyncComponent(() => import('./boards/DecimalBoard.vue')),
  logic: defineAsyncComponent(() => import('./boards/LogicBoard.vue')),
  symmetry: defineAsyncComponent(() => import('./boards/SymmetryBoard.vue')),
  dynamics: defineAsyncComponent(() => import('./boards/DynamicsBoard.vue')),
  numerics: defineAsyncComponent(() => import('./boards/NumericsBoard.vue')),
  optimization: defineAsyncComponent(() => import('./boards/OptimizationBoard.vue')),
  bayes: defineAsyncComponent(() => import('./boards/BayesBoard.vue')),
  graphs: defineAsyncComponent(() => import('./boards/GraphsBoard.vue')),
  topology: defineAsyncComponent(() => import('./boards/TopologyBoard.vue')),
  probability: defineAsyncComponent(() => import('./boards/ProbabilityBoard.vue')),
  statistics: defineAsyncComponent(() => import('./boards/StatisticsBoard.vue')),
  fractions: defineAsyncComponent(() => import('./boards/FractionsBoard.vue')),
  algebra: defineAsyncComponent(() => import('./boards/AlgebraBoard.vue')),
  numbers: defineAsyncComponent(() => import('./boards/NumbersBoard.vue')),
  geometry: defineAsyncComponent(() => import('./boards/GeometryBoard.vue')),
  trigonometry: defineAsyncComponent(() => import('./boards/TrigonometryBoard.vue')),
  complex: defineAsyncComponent(() => import('./boards/ComplexBoard.vue')),
  waves: defineAsyncComponent(() => import('./boards/WavesBoard.vue')),
  matrices: defineAsyncComponent(() => import('./boards/MatrixBoard.vue')),
  calculus: defineAsyncComponent(() => import('./boards/CalculusBoard.vue')),
  linear: defineAsyncComponent(() => import('./boards/LinearBoard.vue')),
  drawing: defineAsyncComponent(() => import('./boards/DrawingBoard.vue')),
}
const behind = text('The maths behind it', 'Les maths derrière cet exemple', '背景にある数学')
const inUse = text('See it in everyday life', 'Dans la vie quotidienne', '暮らしの中で見る')
const linked = computed(() => connections(props.course))
const more = text('Continue with', 'Poursuivre avec', '続けて読む')
const related = computed(() => nextCourse(props.course))
const MathOutput = defineAsyncComponent(() => import('../MathOutput.vue'))
const props = defineProps<{ course: Course; chapter?: string; query: string; visible: boolean }>()
const emit = defineEmits<{ insert: [expr: string]; sketch: [] }>()
const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const board = computed(() => boards[props.course.id as keyof typeof boards])
const root = ref<HTMLElement>()
const prose = ref<HTMLElement>()
const plate = ref<HTMLElement>()
const practice = text('Worked examples', 'Exemples détaillés', '計算例と解説')
const returnToStep = text('Back to the explanation', 'Revenir à l’explication', '解説に戻る')
const rows = computed(() => {
  const selected = Number(new URLSearchParams(props.query).get('example'))
  return props.course.lessons.flatMap((lesson, n) => {
    const steps = lesson.steps.map((item: Step, i) => ({ item, lesson, n, i, example: 0 }))
    const extra = props.chapter === lesson.id && lesson.examples?.[selected - 1]
    if (extra) {
      // The last construction stays on the board during a worked question.
      // Keep its clock as well, or an animated diagram freezes at time zero.
      const item = {
        heading: extra.question,
        body: extra.explanation,
        formula: extra.formula,
        animated: lesson.steps[steps.length - 1].animated,
      }
      steps.push({ item, lesson, n, i: steps.length - 1, example: selected })
    }
    return steps
  })
})
const index = ref(0)
const row = computed(() => rows.value[index.value] ?? rows.value[rows.value.length - 1])
const progress = ref(0.5)
const fraction = ref(0)
const time = ref(0)
const reduced = ref(matchMedia('(prefers-reduced-motion: reduce)').matches)
const paused = ref(reduced.value)
const feedback = ref('')
const replay = text('Replay this step', 'Revoir cette étape', 'このステップを再生')
const replaying = ref(false)
const automatic = computed(() => row.value.item.animated)
const canReplay = computed(() => !automatic.value && (index.value > 0 || props.course.id === 'complex'))
const boardProgress = computed(() => (replaying.value ? Math.min(0.5, time.value * 0.25) : progress.value))

const draw = text('Draw your own', 'À vous de dessiner', '自分で描く')
const scroll = text(
  'Scroll to follow the construction',
  'Défilez pour suivre la construction',
  'スクロールして続きを見る',
)
const next = text('Next step', 'Étape suivante', '次へ')
const prev = text('Previous step', 'Étape précédente', '前へ')
const nextChapter = text('Next chapter', 'Chapitre suivant', '次の章')
const chapterName = text('Chapter', 'Chapitre', '章')
const pad = (n: number) => String(n).padStart(2, '0')
const url = (id: string) =>
  hrefFor(props.course.id === 'drawing' ? heart.route : '#course/' + props.course.id + '/' + id)
let passages: { start: number; anchor: number; end: number }[] = []
let measuredWidth = 0,
  measuredHeight = 0
let lastScrollTop = 0
let frame = 0,
  before = 0,
  clock = 0,
  messageTimer = 0
let observer: ResizeObserver
let ready = false

// Measure after layout or a font/size change, never on an animation frame.
// An anchor is the scroll position that centres a paragraph in the available
// reading area. The board sits above this area on a narrow screen.
function measure() {
  if (!props.visible || !root.value || !prose.value || !plate.value) return
  const el = root.value
  // A new scroll can land in the same frame as a font or formula resize,
  // before its scroll event fires. Don't undo that move when remeasuring.
  // A shorter document can also clamp the old position at its bottom.
  const clamped =
    lastScrollTop > el.scrollHeight - el.clientHeight && el.scrollTop === el.scrollHeight - el.clientHeight
  const moved = el.scrollTop !== lastScrollTop && !clamped
  measuredWidth = el.clientWidth
  measuredHeight = el.clientHeight
  el.style.setProperty('--reader-height', el.clientHeight + 'px')
  el.style.setProperty('--reader-width', Math.max(180, el.clientHeight - 78) * 1.2 + 'px')
  const top = el.getBoundingClientRect().top
  const cover = getComputedStyle(el).getPropertyValue('--stacked').trim() === '1' ? plate.value.offsetHeight : 0
  const focus = cover + (el.clientHeight - cover) * 0.5
  // Typesetting and web fonts can change the height of earlier chapters.
  // Keep the current passage under the same point on the screen.
  const i = Math.min(index.value, rows.value.length - 1)
  const previous = passages[i]
  passages = Array.from(prose.value.querySelectorAll<HTMLElement>('.passage'), (node) => {
    const rect = node.getBoundingClientRect()
    const start = rect.top - top + el.scrollTop - focus
    // On a short screen, land near the heading even for a long passage.
    // Keep its illustration until the next passage reaches the reading line.
    const anchor = start + Math.min(rect.height / 2, (el.clientHeight - cover) / 2)
    return { start, anchor, end: start + rect.height }
  })
  const { start, anchor, end } = passages[i]
  if (!moved && previous && i > 0 && previous.anchor !== anchor) {
    // A shorter document may already have clamped scrollTop. Restore from
    // the last observed position between paragraphs, not that clamped value.
    const delta = 2 * progress.value - 1
    el.scrollTop = anchor + delta * (delta < 0 ? anchor - start : end - anchor)
  }
  read()
}
function read() {
  if (!props.visible || !passages.length || !root.value) return
  // A resize can dispatch scroll before ResizeObserver supplies new anchors.
  if (root.value.clientWidth !== measuredWidth || root.value.clientHeight !== measuredHeight) return
  const y = root.value.scrollTop
  lastScrollTop = y
  let i = 0
  while (i < passages.length - 1 && y >= passages[i].end) i++
  const { start, anchor, end } = passages[i]
  const distance = y < anchor ? anchor - start : end - anchor
  const local = Math.max(0, Math.min(1, 0.5 + (y - anchor) / (2 * distance || 1)))
  // A font or formula can trigger another measurement during replay.
  // Only a move through the lesson should take control of the board again.
  if (replaying.value && (index.value !== i || Math.abs(progress.value - local) > 0.004)) {
    replaying.value = false
  }
  const part = (i + local - 0.5) / (passages.length - 1)
  fraction.value = Math.min(1, Math.max(0, part))
  if (index.value !== i) {
    index.value = i
    clock = 0
    time.value = 0
  }
  progress.value = local
}
function jump(i: number, smooth = true) {
  if (!root.value || !passages.length) return
  const pos = passages[Math.max(0, Math.min(passages.length - 1, i))].anchor
  root.value.scrollTo({
    top: i === 0 ? 0 : Math.max(0, pos),
    behavior: smooth && !reduced.value ? 'smooth' : 'instant',
  })
  read()
}
function revisit(id: string) {
  // Links to the current location won't trigger the route watcher.
  if (props.chapter === id && !props.query) jump(rows.value.findIndex((r) => r.lesson.id === id))
}
function openChapter() {
  if (!ready || !props.visible) return
  measure()
  const q = new URLSearchParams(props.query)
  const start = rows.value.findIndex((r) => r.lesson.id === props.chapter)
  const initial = props.course.id === 'drawing' ? drawingArms.indexOf(Number(q.get('arms'))) : -1
  const n = Number(q.get('step'))
  const offset =
    initial >= 0
      ? initial
      : Number.isInteger(n) && n >= 1 && n <= rows.value[Math.max(0, start)].lesson.steps.length
        ? n - 1
        : 0
  const worked = rows.value.findIndex((r) => r.example)
  jump(worked >= 0 ? worked : Math.max(0, start) + offset, false)
}
function tick(now: number) {
  if (before && !document.hidden) {
    const elapsed = (now - before) / 1000
    // A two-second construction must finish on time even on a slow device.
    clock += replaying.value ? elapsed : Math.min(0.08, elapsed)
  }
  before = now
  time.value = clock
  if (replaying.value && clock >= 2) replaying.value = false
  else frame = requestAnimationFrame(tick)
}
function run() {
  cancelAnimationFrame(frame)
  before = 0
  if (props.visible && (replaying.value || (automatic.value && !paused.value))) frame = requestAnimationFrame(tick)
}
function restart() {
  // Finish at the paragraph's key frame, even after stopping mid-scroll.
  jump(index.value, false)
  clock = 0
  time.value = 0
  replaying.value = true
}
function pause() {
  paused.value = !paused.value
  if (!paused.value) reduced.value = false
}
async function share() {
  const query = row.value.example ? '?example=' + row.value.example : stepQuery(props.course.id, row.value.i)
  const outcome = await shareLink(
    location.origin + url(row.value.lesson.id) + query,
    row.value.item.heading[lang.value],
  )
  if (outcome !== 'cancelled') feedback.value = t('toast.' + outcome)
  clearTimeout(messageTimer)
  messageTimer = window.setTimeout(() => (feedback.value = ''), 2200)
}
watch([paused, automatic, replaying, () => props.visible], run)
watch([() => props.chapter, () => props.query], () => nextTick(openChapter))
const nav = ref<HTMLElement>()
function selectChapter(event: Event) {
  const select = event.target as HTMLSelectElement
  nav.value?.querySelectorAll<HTMLAnchorElement>('a')[select.selectedIndex]?.click()
}
watch(
  () => props.visible,
  (visible) => {
    if (visible) void nextTick(measure)
  },
)
onMounted(() => {
  ready = true
  observer = new ResizeObserver(measure)
  observer.observe(root.value!)
  observer.observe(prose.value!)
  observer.observe(plate.value!)
  openChapter()
  run()
})
onBeforeUnmount(() => {
  ready = false
  cancelAnimationFrame(frame)
  observer.disconnect()
  clearTimeout(messageTimer)
})
</script>

<template>
  <main class="reader" :data-course="course.id">
    <nav class="chapters" :aria-label="course.title[lang]">
      <a href="#courses" class="return" :aria-label="t('learn.title')"
        >← <span>{{ course.title[lang] }}</span></a
      >
      <div ref="nav" class="contents">
        <a
          v-for="(lesson, j) of course.lessons"
          :key="lesson.id"
          :href="url(lesson.id)"
          :aria-current="row.n === j ? 'location' : undefined"
          @click.exact="revisit(lesson.id)"
        >
          <span>{{ pad(j + 1) }}</span>{{ lesson.title[lang] }}
        </a>
      </div>
      <select class="chapter-menu" :aria-label="chapterName[lang]" :value="row.lesson.id" @change="selectChapter">
        <option v-for="(lesson, i) in course.lessons" :key="lesson.id" :value="lesson.id">
          {{ pad(i + 1) }} · {{ lesson.title[lang] }}
        </option>
      </select>
      <button class="share" @click="share">{{ t('nav.share') }} ↗</button>
      <div class="bar" :style="{ transform: 'scaleX(' + fraction + ')' }" />
    </nav>
    <div ref="root" class="reading" tabindex="0" @scroll.passive="read">
      <aside
        ref="plate"
        class="board"
        :data-lesson="row.lesson.id"
        :data-step="row.i"
        :aria-label="row.item.heading[lang]"
      >
        <div class="sheet">
          <div class="frame">
            <component
              :is="board"
              :lesson="row.lesson.id"
              :step="row.i"
              :progress="boardProgress"
              :time="time"
              :lang="lang"
              :reduced="reduced && !replaying"
            />
          </div>
          <div class="caption">
            <button
              v-if="canReplay"
              class="replay"
              :aria-label="replay[lang]"
              :title="replay[lang]"
              @click="restart"
            >
              ↻
            </button>
            <button
              v-else-if="automatic"
              :aria-label="t(paused ? 'learn.play' : 'learn.pause')"
              class="pause"
              @click="pause"
            >
              {{ paused ? '▶' : 'Ⅱ' }}
            </button>
            <span>{{ pad(index + 1) }} / {{ pad(rows.length) }}</span>
            <strong aria-live="polite">{{ row.item.heading[lang] }}</strong>
            <button
              :aria-label="prev[lang]"
              :title="rows[index - 1]?.item.heading[lang]"
              :disabled="index === 0"
              @click="jump(index - 1)"
            >
              ↑
            </button>
            <button
              :aria-label="next[lang]"
              :title="rows[index + 1]?.item.heading[lang]"
              :disabled="index === rows.length - 1"
              @click="jump(index + 1)"
            >
              ↓
            </button>
          </div>
        </div>
      </aside>
      <article ref="prose" class="prose">
        <section
          v-for="({ lesson, n, item, i, example }, j) in rows"
          :key="lesson.id + i + '-' + example"
          :class="['passage', { active: j === index, start: i === 0 }]"
          :data-index="j"
        >
          <div class="words">
            <template v-if="i === 0">
              <p class="chapter">{{ chapterName[lang] }} {{ pad(n + 1) }} · {{ course.title[lang] }}</p>
              <h1>{{ lesson.title[lang] }}</h1>
            </template>
            <p v-if="example" class="chapter">{{ practice[lang] }} · {{ pad(example) }}</p>
            <h2>{{ item.heading[lang] }}</h2>
            <p class="body">{{ item.body[lang] }}</p>
            <MathOutput v-if="item.formula" class="formula" :tex="item.formula" />
            <p class="note" v-if="item.note">{{ item.note[lang] }}</p>
            <button v-if="j === 0" class="read-more" @click="jump(1)">↓ {{ scroll[lang] }}</button>
            <template v-if="example && lesson.examples">
              <code class="calculation">{{ lesson.examples[example - 1].expression }}</code>
              <div class="beyond">
                <button class="worked-run" @click="emit('insert', lesson.examples[example - 1].expression)">
                  {{ t('learn.open') }} →
                </button>
                <a :href="url(lesson.id) + '?step=' + (i + 1)">↑ {{ returnToStep[lang] }}</a>
                <a v-if="example < lesson.examples.length" :href="url(lesson.id) + '?example=' + (example + 1)"
                  >{{ lesson.examples[example].question[lang] }} →</a
                >
              </div>
            </template>
            <div v-else-if="i === lesson.steps.length - 1" class="beyond">
              <button v-if="course.id === 'drawing'" class="own" @click="emit('sketch')">{{ draw[lang] }} ↗</button>
              <button class="example" @click="emit('insert', lesson.expression)">{{ t('learn.open') }} →</button>
              <a v-for="name in lesson.references" :key="name" :href="'#docs/' + name">{{ name }} ↗</a>
            </div>
            <details v-if="!example && i === lesson.steps.length - 1 && lesson.examples" class="worked">
              <summary>{{ practice[lang] }} · {{ lesson.examples.length }}</summary>
              <a
                v-for="(entry, k) in lesson.examples"
                :key="k"
                :href="url(lesson.id) + '?example=' + (k + 1)"
                @click.exact="rows[j + 1]?.example === k + 1 && jump(j + 1)"
                >{{ entry.question[lang] }} →</a
              >
            </details>
            <a
              v-if="rows[j + 1]?.n === n + 1"
              class="next-chapter"
              :href="url(rows[j + 1].lesson.id)"
              @click.exact="revisit(rows[j + 1].lesson.id)"
            >
              <span>{{ nextChapter[lang] }} · {{ pad(n + 2) }}</span>
              {{ rows[j + 1].lesson.title[lang] }} →
            </a>
          </div>
        </section>
        <div class="connections" v-if="linked.length">
          <span>{{ (course.applicationOf ? behind : inUse)[lang] }}</span>
          <a v-for="c in linked" :key="c.id" :href="hrefFor('#course/' + c.id)">{{ c.title[lang] }} ↗</a>
        </div>
        <a
          v-if="related"
          class="continue"
          :href="hrefFor(related.id === 'drawing' ? heart.route : '#course/' + related.id)"
        >
          <span>{{ more[lang] }}</span>
          <strong>{{ related.title[lang] }} →</strong>
          {{ related.subtitle[lang] }}
        </a>
        <a class="end" href="#courses">← {{ t('learn.title') }}</a>
      </article>
    </div>
    <div class="toast" v-if="feedback" role="status">{{ feedback }}</div>
  </main>
</template>

<style scoped>
.chapter-menu {
  display: none;
}
.reader {
  min-height: 0;
  display: flex;
  flex: 1;
  flex-direction: column;
  --ink: #0b1724;
  --paper: #faf6e9;
  --teal: #80e4d4;
}
button,
a {
  color: inherit;
  background: none;
  border: none;
  text-decoration: none;
  font: inherit;
  cursor: pointer;
}
button:disabled {
  opacity: 0.3;
  cursor: default;
}
.chapters,
.contents,
.caption,
.beyond {
  display: flex;
  align-items: center;
}
.chapters {
  position: relative;
  color: #aec2ce;
  gap: 2rem;
  border-bottom: 1px solid #243749;
  justify-content: space-between;
  min-height: 3.5rem;
  font-size: 0.88rem;
}
.contents {
  gap: 1.5rem;
  overflow: auto;
  scrollbar-width: none;
}
.chapters a,
.share {
  white-space: nowrap;
  padding: 1rem 0;
}
.chapters a[aria-current],
.chapters a:hover,
.share,
.example,
.read-more,
.end {
  color: var(--amber);
}
.contents span {
  font: 0.76rem var(--font-mono);
  opacity: 0.7;
  margin-right: 0.4rem;
}
.bar {
  height: 2px;
  background: var(--teal);
  position: absolute;
  bottom: -1px;
  width: 100%;
  transform-origin: left;
}
.reading {
  --stacked: 0;
  flex: 1;
  overflow-y: auto;
  display: grid;
  grid-template-columns: minmax(0, 42fr) minmax(0, 58fr);
  gap: 5%;
  scrollbar-color: #375268 transparent;
  scrollbar-width: thin;
  overflow-anchor: none;
  outline-offset: -2px;
}
.prose {
  overflow-wrap: anywhere;
  grid-column: 1;
  grid-row: 1;
  min-width: 0;
  padding: 0 0.5rem 18vh;
}
.passage {
  min-height: 67vh;
  min-height: 67dvh;
  display: flex;
  align-items: center;
  padding: 3.5rem 0;
  position: relative;
}
.passage:first-child {
  min-height: 78dvh;
}
.passage.start:not(:first-child) {
  border-top: 1px solid #32404c;
}
.words {
  width: 100%;
  position: relative;
  padding: 0 1.3rem;
}
.words::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  border-left: 2px solid #243546;
}
.active .words::before {
  border-color: var(--teal);
}
.chapter,
.read-more,
.end {
  font: 500 0.79rem/1.5 var(--font-mono);
  letter-spacing: 0.045em;
}
.chapter {
  color: var(--teal);
  text-transform: uppercase;
  margin: 0 0 1.1rem;
}
h1,
h2 {
  font: 600 clamp(2rem, 3.6vw, 4.3rem)/1.05 var(--font-serif);
  letter-spacing: -0.036em;
  text-wrap: balance;
  color: var(--paper);
  margin: 0;
}
h2 {
  font-size: clamp(1.8rem, 2.75vw, 3.25rem);
}
h1 + h2 {
  font: 500 1.27rem/1.3 var(--font-serif);
  color: var(--teal);
  margin-top: 1.65rem;
  letter-spacing: 0;
}
.body,
.note {
  font-size: clamp(1rem, 1.33vw, 1.28rem);
  line-height: 1.68;
  color: #d2dce1;
  max-width: 47ch;
  margin: 0.88rem 0 0;
}
.note {
  font-size: 0.96rem;
  color: #a8c2cf;
}
.formula {
  margin-top: 1.1rem;
  padding: 0.3rem 0;
  font-size: clamp(1.04rem, 1.54vw, 1.4rem);
  color: #ffda92;
}
.formula :deep(.katex-display) {
  margin: 0.22rem 0;
}
.formula :deep(.katex-display > .katex) {
  text-align: left;
}
.beyond {
  gap: 0.85rem;
  flex-wrap: wrap;
  margin-top: 1.8rem;
  font-size: 0.9rem;
  color: #abcedf;
}
.beyond button,
.read-more {
  padding: 0;
}
.own {
  color: var(--teal);
}
.calculation,
.worked {
  margin-top: 1.25rem;
  border-top: 1px solid #32404c;
  padding-top: 0.85rem;
  color: var(--teal);
}
.calculation {
  display: block;
  font: 0.91rem/1.6 var(--font-mono);
}
.worked summary {
  cursor: pointer;
}
.worked a {
  display: block;
  padding: 0.5rem 0;
  color: #abcedf;
}
.worked a:hover {
  color: var(--amber);
}
.next-chapter {
  display: grid;
  gap: 0.35rem;
  margin-top: 1.6rem;
  color: var(--teal);
  font: 500 1.3rem/1.25 var(--font-serif);
}
.next-chapter span {
  font: 0.79rem var(--font-mono);
  color: var(--chalk-dim);
}
.next-chapter:hover {
  color: var(--amber);
}
.read-more {
  display: flex;
  gap: 0.8rem;
  margin-top: 2rem;
  letter-spacing: 0;
}
.connections {
  display: grid;
  gap: 0.8rem;
  margin: 0 1.3rem 1.75rem;
}
.connections span {
  font: 0.85rem var(--font-mono);
  color: var(--chalk-dim);
}
.connections a {
  color: var(--amber);
  font: 500 1.28rem/1.25 var(--font-serif);
}
.connections a:hover {
  text-decoration: underline;
}
.continue {
  display: grid;
  gap: 0.45rem;
  margin: 0 1.3rem 2rem;
  border-top: 1px solid #34455a;
  padding: 1.5rem 0 0;
  font-size: 1rem;
  line-height: 1.55;
  color: #b4cdda;
}
.continue span {
  font: 0.82rem var(--font-mono);
}
.continue strong {
  font: 500 1.6rem/1.2 var(--font-serif);
  color: var(--teal);
}
.continue:hover strong {
  color: var(--amber);
}
.end {
  display: inline-block;
  margin: 0 1.3rem;
}
.board {
  position: sticky;
  top: 0;
  grid-column: 2;
  grid-row: 1;
  height: 100%;
  height: var(--reader-height, 80dvh);
  align-self: start;
  display: grid;
  place-items: center;
  min-width: 0;
  padding-right: 0.7rem;
}
.sheet {
  width: min(100%, var(--reader-width, 85dvh));
  border-radius: 22px;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 43%, #122b40, transparent 73%),
    radial-gradient(circle, #253b4e 1px, transparent 1px) 0 0/24px 24px,
    var(--ink);
  border: 1px solid #243b50;
  box-shadow: 0 24px 70px #02081166;
}
.frame {
  position: relative;
  aspect-ratio: 6/5;
  overflow: hidden;
  width: 100%;
}
.frame :deep(> *) {
  width: 100%;
  height: 100%;
}
.caption {
  gap: 0.65rem;
  color: #aecbd9;
  min-height: 3.6rem;
  padding: 0.35rem 0.95rem;
  border-top: 1px solid #2b4358;
  background: #0c1c2c;
}
.caption span {
  font: 0.78rem var(--font-mono);
  white-space: nowrap;
}
.caption strong {
  font-size: 0.9rem;
  font-weight: 500;
  color: #f1f4ee;
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.caption button {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  font-size: 1.1rem;
  background: #22394d;
  flex-shrink: 0;
  color: #eeebe1;
}
.caption .pause,
.caption .replay {
  background: none;
  color: var(--teal);
}
.caption button:hover:not(:disabled) {
  background: #375268;
}
@media (max-width: 1150px) {
  .return span {
    display: none;
  }
  .contents {
    gap: 0.85rem;
  }
  .reading {
    gap: 2%;
  }
  .words {
    padding-right: 0.4rem;
  }
}
@media (max-width: 850px) {
  .chapter-menu {
    display: block;
    background: #08131f;
    color: var(--amber);
    border: none;
    font: inherit;
    padding: 0.65rem 0;
    min-width: 0;
    flex: 1;
    text-overflow: ellipsis;
  }
  .contents {
    display: none;
  }
  .chapters .return {
    font-size: 1.2rem;
    padding: 0.3rem;
    line-height: 1.1;
  }
  .reading {
    --stacked: 1;
    display: block;
  }
  .chapters {
    gap: 0.7rem;
    min-height: 2.7rem;
    font-size: 0.81rem;
  }

  .chapters a,
  .share {
    padding: 0.75rem 0;
  }
  .board {
    height: clamp(185px, 42dvh, 430px);
    padding: 0;
    background: #08131f;
    z-index: 2;
    display: block;
  }
  .sheet {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 0 0 15px 15px;
    box-shadow: 0 8px 8px #08131faa;
  }
  .frame {
    width: 100%;
    min-height: 0;
    flex: 1;
    display: grid;
    place-items: center;
    container-type: size;
  }
  .sheet .frame :deep(> *) {
    width: min(100cqw, 120cqh);
    height: auto;
    aspect-ratio: 6/5;
  }
  .caption {
    width: 100%;
    gap: 0.35rem;
    padding: 0.15rem 0.42rem;
    min-height: 2.4rem;
  }
  .caption strong {
    font-size: 0.74rem;
    line-height: 1.15;
  }
  .caption span {
    font-size: 0.68rem;
  }
  .caption button {
    height: 32px;
    width: 32px;
  }
  .prose {
    padding-bottom: 12vh;
  }
  .passage,
  .passage:first-child {
    min-height: 43dvh;
    padding: 2.2rem 0;
  }
  .words {
    padding: 0 0.85rem;
  }
  h1 {
    font-size: 2rem;
  }
  h2 {
    font-size: 1.7rem;
  }
  h1 + h2 {
    font-size: 1.08rem;
    margin-top: 1rem;
  }
  .chapter {
    font-size: 0.68rem;
    margin-bottom: 0.75rem;
  }
  .body {
    font-size: 1rem;
    line-height: 1.55;
  }
  .read-more {
    margin-top: 1.1rem;
  }
  .formula {
    font-size: 0.96rem;
  }
}
@media (max-width: 850px) and (max-height: 500px) {
  .board {
    height: 39dvh;
  }
  .prose {
    padding-bottom: 24vh;
  }
  .passage,
  .passage:first-child {
    padding: 1.2rem 0;
  }
}
</style>
