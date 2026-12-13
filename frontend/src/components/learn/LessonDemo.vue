<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { text, type Lesson } from '../../courses'
import type { Lang } from '../../i18n'
import LessonGraph from './LessonGraph.vue'
import MatrixDiagram from './MatrixDiagram.vue'
import ComplexDiagram from './ComplexDiagram.vue'
import JuliaDiagram from './JuliaDiagram.vue'

const props = defineProps<{ lesson: Lesson; preview?: boolean; target?: boolean }>()
const value = defineModel<number>({ required: true })
const { locale, t } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const playing = ref(false)
const julia = ref<InstanceType<typeof JuliaDiagram>>()
let timer: number | undefined
let audio: AudioContext | undefined

const presets: Record<string, number[]> = {
  sine: [0,90,180,270,360],
  slope: [0,1,2,3,4,5,6],
  derivative: [-2,-1,0,1,2],
  vectors: [-5,-3,-1,1,3],
  lattice: [-3,-2,-1,0,1,2],
  shear: [-2,-1,0,1,2],
  eigenvectors: [0,45,90,135,180],
  svd: [0,0.5,1,1.5,2,2.5],
  roots: [2,3,4,5,6,7,8,9,10,11,12],
  julia: [-1.75,-1.25,-1,-0.75,0,0.3],
}
const flip = text('Flip', 'Retourner', '反転')
const collapse = text('Flatten', 'Aplatir', '平らにする')
const split = text('Split in two', 'Diviser en deux', '2 分割')
const fewer = text('Fewer', 'Moins', '半分')
const listen = text('Listen', 'Écouter', '音を聴く')
const reduce = text('Decrease', 'Diminuer', '減らす')
const increase = text('Increase', 'Augmenter', '増やす')
const step = computed(() => props.lesson.step ?? 1)

function pause() {
  window.clearInterval(timer)
  playing.value = false
}

function set(n: number) {
  pause()
  const {min, max} = props.lesson
  const snapped = min + Math.round((n-min)/step.value) * step.value
  value.value = Number(Math.max(min, Math.min(max, snapped)).toFixed(3))
}

function play() {
  if (playing.value) return pause()
  playing.value = true
  const {id,min,max,playMs} = props.lesson
  let direction = 1
  timer = window.setInterval(() => {
    if (id === 'sine') value.value = (value.value + 1) % 360
    else if (id === 'rotation') value.value = (value.value + 1) % 5
    else {
      if (value.value >= max) direction = -1
      if (value.value <= min) direction = 1
      value.value = Number((value.value + direction * step.value).toFixed(3))
    }
  }, playMs ?? (step.value < 1 ? 180 : 650))
}

// Sound is opt-in. Use the same ratios as the diagram, with short ramps to
// avoid clicks, and normalize the sum of odd harmonics at a low volume.
function listenTo(n: number) {
  set(n)
  if (!window.AudioContext) return
  const ctx = audio ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  const tone = ctx.createOscillator()
  const gain = ctx.createGain()
  if (props.lesson.id === 'frequency') tone.frequency.value = 110*n
  else {
    const harmonics = new Float32Array(n*2)
    for (let k=1; k < harmonics.length; k+=2) harmonics[k] = 1/k
    tone.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(n*2), harmonics))
    tone.frequency.value = 220
  }
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(.08, now+.03)
  gain.gain.linearRampToValueAtTime(0, now+.8)
  tone.connect(gain).connect(ctx.destination)
  tone.start(now)
  tone.stop(now+.82)
}

function manual(event: Event) {
  const field = event.target as HTMLInputElement
  if (Number.isFinite(field.valueAsNumber)) set(field.valueAsNumber)
  field.value = String(value.value)
}
onBeforeUnmount(() => {
  pause()
  void audio?.close()
})
defineExpose({ pause, resetSeed: () => julia.value?.reset() })
</script>

<template>
  <div :class="['lab', {preview}]">
    <div class="readout">
      <output for="parameter" aria-live="off">{{ lesson.readout(value) }}</output>
      <button :aria-label="t('learn.reset')" :title="t('learn.reset')" @click="set(lesson.initial); julia?.reset()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M4 10a8 8 0 1 1 .8 6"/></svg>
      </button>
    </div>
    <div class="stage">
      <MatrixDiagram :target="target" v-if="lesson.diagram==='matrix'" :id="lesson.id" :value="value" :label="lesson.title[lang]" @change="set"/>
      <ComplexDiagram :target="target" v-else-if="lesson.diagram==='complex'" :id="lesson.id" :value="value" :label="lesson.title[lang]" @change="set"/>
      <JuliaDiagram v-else-if="lesson.diagram==='julia'" ref="julia" :value="value" :label="lesson.title[lang]"/>
      <LessonGraph v-else :target="target" :id="lesson.id" :label="lesson.title[lang] + ' · ' + lesson.readout(value)" :value="value" @change="set"/>
    </div>
    <div v-if="!preview" class="touch">
      <p>{{ lesson.gesture[lang] }}</p>
      <div v-if="lesson.id==='frequency'" class="keys">
        <button v-for="n in 8" :key="n" :aria-pressed="n===value" @click="listenTo(n)">♪ {{ n }}×</button>
      </div>
      <div v-else-if="lesson.id==='fourier'" class="mix">
        <button v-for="n in 12" :key="n" :aria-pressed="n<=value" @click="set(n)">
          <span :style="{height: (3+28/(2*n-1))+'px'}"/>{{ n*2-1 }}
        </button>
        <button @click="listenTo(value)" :aria-label="listen[lang]">♪</button>
      </div>
      <div v-else-if="lesson.id==='rotation'">
        <button @click="set((value+3)%4)">÷ i</button>
        <button @click="set(value===4 ? 1 : value+1)">× i</button>
      </div>
      <div v-else-if="lesson.id==='integral'">
        <button :disabled="value===1" @click="set(Math.ceil(value/2))">÷ 2 · {{ fewer[lang] }}</button>
        <button :disabled="value*2>lesson.max" @click="set(value*2)">× 2 · {{ split[lang] }}</button>
      </div>
      <div v-else-if="lesson.id==='determinant'">
        <button @click="set(-value || 1)">↕ {{ flip[lang] }}</button>
        <button @click="set(0)">{{ collapse[lang] }}</button>
      </div>
      <div v-else class="presets">
        <button v-for="n in presets[lesson.id]" :key="n" :aria-pressed="value===n" @click="set(n)">{{ n }}{{ lesson.unit }}</button>
      </div>
    </div>
    <div class="lab-controls">
      <button class="play" @click="play" :aria-label="t(playing ? 'learn.pause' : 'learn.play')">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="playing" d="M8 5v14M16 5v14" stroke-width="4"/>
          <path v-else d="M7 5v14l12-7Z" fill="currentColor"/>
        </svg>
      </button>
      <label for="parameter">{{ lesson.control[lang] }}</label>
      <div class="counter">
        <button @click="set(value-step)" :disabled="value<=lesson.min" :aria-label="reduce[lang]">−</button>
        <input type="number" id="parameter" :value="value" :step="step" :min="lesson.min" :max="lesson.max"
          @focus="pause" @change="manual" @keydown.enter="manual"/>
        <span v-if="lesson.unit">{{ lesson.unit }}</span>
        <button @click="set(value+step)" :disabled="value>=lesson.max" :aria-label="increase[lang]">+</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lab { --button: color-mix(in srgb, var(--course) 8%, var(--slate)); min-width: 0; position: relative }
.lab::before {
  pointer-events: none; content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse at 50% 46%, color-mix(in srgb, var(--course) 10%, transparent), transparent 74%);
}
.preview {
  background: var(--slate-raised);
  border-radius: 18px;
  border: 1px solid #30463e;
}
.readout, .lab-controls, .touch, .stage { position: relative }
.readout, .lab-controls { display: flex; align-items: center; gap: 1rem; padding: .8rem 1rem }
.readout { justify-content: space-between; color: var(--course); padding-bottom: 0 }
output { font: 500 clamp(.95rem, 1.6vw,1.3rem) var(--font-mono); white-space: pre-wrap; overflow-wrap:anywhere }
.preview output { font-size: 1rem }
button {
  border: 0; border-radius: 50%; height: 36px; min-width: 36px;
  display: inline-grid; place-items: center; color: var(--chalk-dim);
  background: transparent; cursor: pointer; font-size: 1rem;
}
button:hover:not(:disabled) { color: var(--course); background: #ffffff14 }
button:disabled { opacity: .4; cursor: default }
button svg { width: 20px; stroke: currentColor; stroke-width: 2; fill: none; stroke-linejoin: round; stroke-linecap: round }
.play { color: var(--slate); background: var(--amber) }
.play:hover:not(:disabled) { color: var(--slate); background: var(--chalk) }
.lab-controls { color: var(--chalk-dim); font-size: .95rem; border-top: 1px solid #ffffff12; margin-top: .9rem }
.preview .lab-controls { margin-top: 0 }
.counter { display: flex; align-items: center; gap: .25rem; flex: none; color: var(--amber); margin-left: auto }
.counter button { color: var(--chalk); border: 1px solid var(--rule); font-size: 1.2rem }
input { width: 6ch; color: var(--amber); background: transparent; border: none; appearance: textfield; font: 500 1rem var(--font-mono); text-align: center; padding: 0 }
input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { appearance: none }
.touch { color: var(--chalk-dim); font-size: .9rem; text-align: center }
.touch p { margin: .75rem .2rem .95rem }
.touch > div { display: flex; justify-content: center; gap: .45rem; flex-wrap: wrap }
.touch button { min-height: 2.25rem; height:auto; font: .9rem var(--font-mono); border-radius: .46rem; padding: .4rem .75rem; background: var(--button) }
.touch button[aria-pressed=true] { background: var(--course); color: var(--slate) }
.mix button { align-content: end; font-size: .76rem; gap: .45rem; padding: .4rem .3rem; min-width: 1.75rem }
.mix button span { background: currentColor; width: 12px; border-radius: 2px }
.mix button:last-child { font-size: 1.4rem; align-content: center; color: var(--amber) }
@media (min-width: 960px) and (max-height: 820px) {
  .lab:not(.preview) .stage { max-width: 91vh; margin: auto }
  .lab:not(.preview) .lab-controls { margin-top: .6rem; padding-block: .5rem }
}
@media (max-width: 960px) {
  .touch button { font-size: .78rem; padding: .4rem .55rem }
  .touch .mix { gap: .2rem }
  .mix button { font-size: .72rem; min-width: 1.2rem; flex: 1; padding: .45rem .05rem }
}
@media (max-width: 560px) {
  .readout, .lab-controls { padding: .7rem .3rem; gap: .5rem; font-size: .84rem }
  .preview .lab-controls, .preview .readout { padding-inline: .8rem }
  .readout { padding-bottom: 0 }
  output, .preview output, input { font-size: .86rem }
  .touch { font-size: .84rem }
  .touch > div { gap: .3rem }
}
</style>
