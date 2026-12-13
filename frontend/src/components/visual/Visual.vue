<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Graphics } from '../../engine'
import { clamp, evaluator, fmt, surface, type Point, type View } from '../../scene'
import { paint, reconstruction, type Inspection } from './paint'
import Plot from '../Graphics.vue'

const props = defineProps<{ data: Graphics; visible: boolean }>()
const view = defineModel<View>({ required: true })
const emit = defineEmits<{ share: [] }>()
const { t } = useI18n({ useScope: 'global' })
const scene = computed(() => (props.data.kind === 'scene' ? props.data : null))
const drawing = computed(() => (props.data.kind === 'drawing' ? props.data : null))
const controls = computed(() => scene.value?.controls ?? [])
const params = computed(() =>
  controls.value.map((c, i) => clamp(view.value.parameters?.[i] ?? c.initial, c.min, c.max)),
)
const canTrace = computed(() => !!drawing.value || scene.value?.axes.length === 1)
const detail = computed(() => clamp(view.value.detail ?? 5, 1, (drawing.value?.points.length ?? 2) - 1))
const trace = computed(() => (drawing.value ? reconstruction(drawing.value, detail.value) : undefined))
const classic = computed(() => {
  const data = props.data
  if (data.kind === 'plot2d' || data.kind === 'plot3d') return data
  if (data.kind === 'scene' && data.plot === 'Plot3D')
    return surface(data, evaluator(data, params.value)(data.formulas[0]))
  return null
})
const name = computed(() =>
  drawing.value ? 'FourierDrawing' : (scene.value?.plot ?? (classic.value?.kind === 'plot3d' ? 'Plot3D' : 'Plot')),
)
const canvas = ref<HTMLCanvasElement>()
const panel = ref<HTMLElement>()
const wide = ref(false)
const reading = ref('')
const playing = ref<number>()
let inspection: Inspection | undefined
let resize: ResizeObserver
let size: Point = [0, 0]
let animation = 0

function redraw() {
  const el = canvas.value,
    data = props.data
  if (!el || !props.visible || (data.kind !== 'drawing' && data.kind !== 'scene')) return
  const c = el.getContext('2d')
  if (!c || el.clientWidth < 1) return
  const dpr = Math.min(devicePixelRatio, 2)
  const w = Math.max(440, el.clientWidth),
    h = (w * el.clientHeight) / el.clientWidth
  size = [w, h]
  const width = Math.round(el.clientWidth * dpr),
    height = Math.round(el.clientHeight * dpr)
  if (el.width !== width || el.height !== height) {
    el.width = width
    el.height = height
  }
  c.setTransform(width / w, 0, 0, height / h, 0, 0)
  inspection = paint(c, w, h, data, params.value, view.value, trace.value)
  reading.value = inspection.text
}

function pause() {
  cancelAnimationFrame(animation)
  playing.value = undefined
}
function update(v: View) {
  view.value = { ...view.value, ...v }
}
function parameter(i: number, v: number) {
  const p = [...params.value],
    control = controls.value[i]
  p[i] = Number(clamp(v, control.min, control.max).toPrecision(12))
  update({ parameters: p })
}
function reset() {
  pause()
  view.value = {}
}
function share() {
  pause()
  emit('share')
}
function adjust(event: Event, i?: number) {
  pause()
  const value = (event.target as HTMLInputElement).valueAsNumber
  if (i === undefined) update({ phase: value })
  else parameter(i, value)
}
function animate(i: number) {
  const was = playing.value
  pause()
  if (was === i) return
  playing.value = i
  const c = controls.value[i]
  const initial = i < 0 ? (view.value.phase ?? 0.35) : (params.value[i] - c.min) / (c.max - c.min)
  const start = performance.now()
  let previous = 0
  function step(now: number) {
    if (now - previous >= 32) {
      const fraction = (initial + (now - start) / 9000) % 1
      if (i === -1) update({ phase: fraction })
      else parameter(i, c.min + Math.round(((c.max - c.min) * fraction) / c.step) * c.step)
      previous = now
    }
    animation = requestAnimationFrame(step)
  }
  animation = requestAnimationFrame(step)
}
function pick(e: PointerEvent) {
  const el = canvas.value
  if (!el || !inspection?.pick || (e.type === 'pointermove' && !el.hasPointerCapture(e.pointerId))) return
  pause()
  if (e.type === 'pointerdown') el.setPointerCapture(e.pointerId)
  const r = el.getBoundingClientRect()
  update(inspection.pick([((e.clientX - r.left) * size[0]) / r.width, ((e.clientY - r.top) * size[1]) / r.height]))
}
function key(e: KeyboardEvent) {
  if (!e.key.startsWith('Arrow')) return
  e.preventDefault()
  pause()
  const sign = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 1
  if (canTrace.value) return update({ phase: clamp((view.value.phase ?? 0.35) + sign * 0.01, 0, 1) })
  if (!scene.value) return
  const [x, y] = scene.value.axes
  const idx = e.key === 'ArrowLeft' || e.key === 'ArrowRight' ? 0 : 1
  const p: Point = view.value.probe
    ? [...view.value.probe]
    : [x.min + (x.max - x.min) * 0.68, y.min + (y.max - y.min) * 0.59]
  const a = scene.value.axes[idx]
  p[idx] = clamp(p[idx] + (sign * (a.max - a.min)) / 50, a.min, a.max)
  update({ probe: p })
}
function toggle() {
  if (document.fullscreenElement) document.exitFullscreen()
  else panel.value?.requestFullscreen?.()
}
function fullscreen() {
  wide.value = document.fullscreenElement === panel.value
}
function visibility() {
  if (document.hidden) pause()
}
watch(
  [view, () => props.visible],
  () => {
    if (!props.visible) pause()
    else redraw()
  },
  { flush: 'post' },
)
onMounted(() => {
  resize = new ResizeObserver(redraw)
  if (canvas.value) resize.observe(canvas.value)
  document.addEventListener('fullscreenchange', fullscreen)
  document.addEventListener('visibilitychange', visibility)
  redraw()
})
onBeforeUnmount(() => {
  pause()
  resize.disconnect()
  document.removeEventListener('fullscreenchange', fullscreen)
  document.removeEventListener('visibilitychange', visibility)
})
const canExpand = !!document.fullscreenEnabled
</script>

<template>
  <section ref="panel" class="visual" :aria-label="name">
    <div class="bar">
      <strong>{{ name }}</strong>
      <button
        v-if="!classic || controls.length"
        @click="reset"
      >
        {{ t('learn.reset') }}
      </button>
      <button
        class="visual-share"
        @click="share"
      >
        {{ t('nav.share') }} ↗
      </button>
      <button
        v-if="canExpand"
        :aria-label="t(wide ? 'visual.close' : 'visual.expand')"
        :title="t(wide ? 'visual.close' : 'visual.expand')"
        @click="toggle"
      >
        {{ wide ? '×' : '⛶' }}
      </button>
    </div>
    <Plot v-if="classic" :data="classic" :camera="view.camera" @camera="(camera) => update({ camera })" />
    <template v-else>
      <canvas
        ref="canvas"
        class="stage"
        :tabindex="scene?.plot === 'Graphics' ? undefined : 0"
        :aria-label="name + ' ' + reading"
        @pointerdown="pick"
        @pointermove="pick"
        @keydown="key"
      />
      <div class="info">
        <span v-if="drawing">{{ t('visual.epicycles') }}</span>
        <span v-else-if="name !== 'Graphics'">{{ t('visual.' + (canTrace ? 'trace' : name)) }}</span>
        <output>{{ reading }}</output>
      </div>
    </template>
    <div v-if="drawing" class="harmonics">
      <span>{{ t('visual.circles') }}</span>
      <button @click="update({ detail: Math.max(1, detail - 1) })" :disabled="detail === 1">−</button>
      <output>{{ detail }} / {{ drawing.points.length - 1 }}</output>
      <button
        @click="update({ detail: Math.min(drawing.points.length - 1, detail + 1) })"
        :disabled="detail === drawing.points.length - 1"
      >
        +
      </button>
      <button @click="update({ detail: drawing.points.length - 1 })">{{ t('visual.all') }}</button>
    </div>
    <div v-if="canTrace" class="control">
      <button class="play" :aria-label="t(playing === -1 ? 'learn.pause' : 'learn.play')" @click="animate(-1)">
        {{ playing === -1 ? 'Ⅱ' : '▶' }}
      </button>
      <label
        >{{ t('visual.time') }}
        <input
          type="range"
          min="0"
          max="1"
          step="0.001"
          :value="view.phase ?? 0.35"
          @input="adjust"
        />
      </label>
    </div>
    <div v-for="(control, i) in controls" :key="control.name" class="control">
      <button
        class="play"
        :aria-label="t(playing === i ? 'learn.pause' : 'learn.play') + ' ' + control.name"
        @click="animate(i)"
      >
        {{ playing === i ? 'Ⅱ' : '▶' }}
      </button>
      <label
        >{{ control.name }}
        <input
          type="range"
          :min="control.min"
          :max="control.max"
          :step="control.step"
          :value="params[i]"
          @input="adjust($event,i)"
        />
      </label>
      <output>{{ fmt(params[i]) }}</output>
    </div>
  </section>
</template>

<style scoped>
.visual {
  font: 0.89rem var(--font-sans);
  margin: 0.4rem 0;
  overflow: hidden;
  border-radius: 14px;
  background: radial-gradient(ellipse at 45% 30%, #183b32, #101e1b 80%);
  border: 1px solid #385146;
  padding: 0.6rem 0.9rem;
}
.visual:fullscreen {
  overflow: auto;
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  padding: 1.2rem max(1rem, 6vw);
}
.visual:fullscreen .stage {
  height: 65vh;
  aspect-ratio: auto;
}
.visual:fullscreen :deep(.plot2d-wrap),
.visual:fullscreen :deep(.plot3d-wrap) {
  max-width: min(100%, 125vh);
  margin: auto;
}
.bar,
.control,
.control label,
.info,
.harmonics {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}
.bar,
.info,
.harmonics {
  flex-wrap: wrap;
}
.bar strong {
  color: var(--amber);
  font: 500 0.9rem var(--font-mono);
  margin-right: auto;
}
.stage {
  width: 100%;
  aspect-ratio: 1.69;
  display: block;
  touch-action: none;
  cursor: crosshair;
}
button {
  font: inherit;
  color: var(--chalk-dim);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.4rem 0.25rem;
  border-radius: 0.4rem;
}
button:hover {
  color: var(--amber);
}
button:disabled {
  opacity: 0.4;
}
.control,
.harmonics {
  border-top: 1px solid #ffffff14;
  padding: 0.56rem 0;
}
.control label,
.info span {
  flex: 1;
}
input {
  accent-color: var(--amber);
  flex: 1;
  height: 26px;
  min-width: 40px;
}
output,
.control label {
  font: 0.9rem var(--font-mono);
  color: #80ebd4;
  white-space: pre-wrap;
}
.control output {
  min-width: 4ch;
  text-align: right;
}
.info {
  color: var(--chalk-dim);
  font-size: 0.85rem;
  line-height: 1.5;
  justify-content: space-between;
  padding: 0.4rem 0 0.8rem;
}
.info:has(output:empty):not(:has(span)) {
  display: none;
}
.play,
.harmonics button {
  padding: 0.4rem 0.66rem;
  min-width: 34px;
  min-height: 34px;
  border: 1px solid #57796b;
  border-radius: 18px;
  color: var(--amber);
}
@media (max-width: 600px) {
  .stage {
    aspect-ratio: 1.08;
  }
  .visual {
    padding: 0.5rem;
  }
  .info span {
    flex-basis: 100%;
  }
  .bar {
    gap: 0.25rem;
  }
  .bar strong {
    width: 100%;
  }
}
</style>
