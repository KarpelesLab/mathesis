<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { clamp, position, reveal } from './motion'
import { renderJulia } from './julia'

const p = defineProps<BoardProps>()
const progress = computed(() => (({ rotation: 0, roots: 8, julia: 11 })[p.lesson] ?? 0) + position(p))
const imagTick: Record<number, string> = { 1: 'i', 2: '2i', '-1': '−i', '-2': '−2i' }
const real = text('Real', 'Réel', '実軸')
const imaginary = text('Imaginary', 'Imaginaire', '虚軸')
const zoomIn = text('Zoom in', 'Agrandir', '拡大')
const zoomOut = text('Zoom out', 'Réduire', '縮小')
const turn = (a: number) => (Math.PI * a) / 180
const x = (a: number, r = 1) => Math.cos(turn(a)) * r
const y = (a: number, r = 1) => -Math.sin(turn(a)) * r
const scene = computed(() => {
  const s = progress.value
  const plane = reveal(s, 2)
  const scale = 100 + 55 * plane - 75 * reveal(s, 6) + 75 * reveal(s, 7) - 35 * reveal(s, 10)
  // A reflection confined to the real line, then the new vertical direction.
  const flip = reveal(s, -1) - 2 * reveal(s, 0) + 2 * reveal(s, 1)
  const angle = 90 * reveal(s, 3) + 90 * reveal(s, 4) + 180 * reveal(s, 5)
  return {
    s,
    plane,
    scale,
    flip,
    angle,
    grid: reveal(s, 2.6, 0.65),
    unit: reveal(s, 5),
    field: reveal(s, 11),
    shift: reveal(s, 12),
  }
})
const points = (n: number) => Array.from({ length: n }, (_, j) => [x((360 * j) / n), y((360 * j) / n)])
const path = (angle: number, r: number) =>
  Array.from({ length: 101 }, (_, i) => [x((angle * i) / 100, r), y((angle * i) / 100, r)].join(',')).join(' ')
const rotation = computed(() => {
  const t = scene.value.s
  const stretch = reveal(t, 6, 0.35)
  const a = 90 * reveal(t, 6.35, 0.65)
  const u = 1 + stretch,
    v = stretch
  return { u, v, X: u * x(a) - v * x(90 - a), Y: u * y(a) - v * x(a), a }
})
const timer = computed(() => (p.reduced ? 1 : p.time))
const orbit = computed(() => {
  const a = Math.min(1, Math.max(0, timer.value / 4.5))
  return [0.8, 1.2].map((r) =>
    Array.from({ length: 6 }, (_, j) => {
      const power = 2 ** j
      const length = Math.min(4, r ** power)
      const phi = 32 * power
      return {
        x: x(phi, length) * scene.value.scale,
        y: y(phi, length) * scene.value.scale,
        opacity: p.reduced ? 1 : reveal(a * 6, j - 0.5, 0.5),
      }
    }),
  )
})

const canvas = ref<HTMLCanvasElement>()
const focus = ref({ x: 0, y: 0, zoom: 1 })
let settle = 0
function zoom(factor: number, e?: MouseEvent) {
  const q = focus.value,
    next = Math.min(128, Math.max(1, q.zoom * factor))
  if (next === 1) {
    focus.value = { x: 0, y: 0, zoom: 1 }
    return
  }
  const rect = canvas.value!.getBoundingClientRect()
  const span = 5 / q.zoom
  const dx = e ? (e.clientX - rect.left) / rect.width - 0.5 : 0
  const dy = e ? 0.5 - (e.clientY - rect.top) / rect.height : 0
  focus.value = { x: q.x + dx * span, y: q.y + (dy * span * 5) / 6, zoom: next }
}
watch(
  [canvas, () => scene.value.shift, focus],
  ([el, shift, q], old) => {
    clearTimeout(settle)
    if (!el) return
    const draw = (res: number) => renderJulia(el, shift, q.x, q.y, 5 / q.zoom, res)
    if (shift !== old?.[1] && shift > 0 && shift < 1) {
      draw(330)
      settle = window.setTimeout(() => draw(1080), 140)
    } else draw(1080)
  },
  { flush: 'post' },
)
watch(
  () => p.step,
  () => {
    if (p.lesson !== 'julia' || p.step < 3) focus.value = { x: 0, y: 0, zoom: 1 }
  },
)
onBeforeUnmount(() => clearTimeout(settle))
</script>

<template>
  <div class="complex" :data-stage="lesson + '-' + step">
    <canvas
      v-if="scene.field > 0"
      ref="canvas"
      class="julia"
      :class="{ zoomable: step === 3 }"
      :style="{ opacity: scene.field }"
      @click="step === 3 && zoom(2, $event)"
    />
    <svg viewBox="0 0 600 500" :style="{ opacity: 1 - scene.shift }" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id="aura">
          <stop stop-color="#6ce5d4" stop-opacity=".45" />
          <stop offset="1" stop-color="#6ce5d4" stop-opacity="0" />
        </radialGradient>
        <marker id="tip" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M0 0L10 5 0 10 2 5Z" fill="#ffc671" />
        </marker>
      </defs>
      <g transform="translate(300 250)" :opacity="1 - scene.field * 0.6">
        <g :opacity="scene.grid * 0.55">
          <path
            v-for="n of [-3, -2, -1, 1, 2, 3]"
            :key="n"
            stroke="#5b7b94"
            opacity=".45"
            stroke-dasharray="3 5"
            :d="'M-268 ' + n * scene.scale + 'h536 M' + n * scene.scale + ' -210v420'"
          />
        </g>
        <path d="M-270 0H270l-9 -5m9 5-9 5" stroke="#9ab7c9" stroke-width="1.7" class="real-axis" />
        <text x="266" y="-17" text-anchor="end" class="label">{{ real[lang] }}</text>
        <circle
          v-if="scene.unit > 0"
          class="unit-circle"
          :r="scene.scale"
          stroke="#6ce5d4"
          stroke-width="2.1"
          stroke-dasharray="4 6"
          :opacity="scene.unit * (1 - reveal(scene.s, 6) + reveal(scene.s, 7))"
        />
        <g v-if="scene.s <= 6">
          <g :opacity="reveal(scene.s, 2.6, 0.4)">
            <text :x="scene.scale + 46" y="6" class="angle-zero">0°</text>
            <polyline
              v-if="scene.angle > 0"
              :points="path(scene.angle, scene.scale)"
              stroke="#6ce5d4"
              stroke-width="3"
            />
            <text v-if="scene.angle >= 90" x="36" :y="6 - scene.scale" class="degree">90°</text>
            <text v-if="scene.angle >= 180" :x="-scene.scale - 51" y="6" class="degree">180°</text>
            <text v-if="scene.angle >= 270" x="42" :y="scene.scale + 6" class="degree">270°</text>
            <g v-if="scene.angle > 0" transform="translate(-212 -180)">
              <path d="M-25 6a12 12 0 1 0-8-11l-4-5m4 5 5-4" stroke="#ffc671" stroke-width="2" />
              <text x="25" y="6" class="accent">{{ Math.round(scene.angle) }}°</text>
            </g>
            <circle
              v-for="n in 4"
              :key="n"
              :cx="x((n - 1) * 90, scene.scale)"
              :cy="y((n - 1) * 90, scene.scale)"
              r="4.5"
              :opacity="scene.angle >= (n - 1) * 90 ? 1 : 0"
              fill="#6ce5d4"
            />
          </g>
          <g :transform="'rotate(' + -scene.angle + ')'">
            <line
              v-if="Math.abs(scene.flip) > 0.1"
              x1="0"
              y1="0"
              :x2="scene.flip * scene.scale"
              y2="0"
              stroke="#ffc671"
              stroke-width="5"
              marker-end="url(#tip)"
            />
            <circle :cx="scene.flip * scene.scale" r="38" fill="url(#aura)" />
          </g>
          <text v-if="scene.s < 2.4" y="-59" :x="scene.flip * scene.scale" class="large">
            {{ scene.s < 1.6 ? (scene.flip < 0 ? '−1' : '1') : '?' }}
          </text>
        </g>
        <g v-else-if="scene.s < 8" :opacity="1 - reveal(scene.s, 7)">
          <path
            :d="'M0 0 H' + rotation.u * scene.scale + ' v' + -rotation.v * scene.scale"
            stroke="#6ce5d4"
            stroke-dasharray="6 6"
            stroke-width="2"
          />
          <g :transform="'rotate(' + -rotation.a + ')'">
            <path
              :d="'M0 0 H' + rotation.u * scene.scale + ' v' + -rotation.v * scene.scale"
              stroke="#6ce5d4"
              stroke-width="3"
            />
            <line
              :x2="rotation.u * scene.scale"
              :y2="-rotation.v * scene.scale"
              stroke="#ffc671"
              stroke-width="4"
              marker-end="url(#tip)"
            />
          </g>
          <text x="183" y="-108" :opacity="reveal(scene.s, 6, 0.35)">2 + i</text>
          <text x="-128" y="-191" :opacity="reveal(scene.s, 6.65, 0.35)">−1 + 2i</text>
        </g>
        <g v-if="scene.s >= 7 && scene.s < 11" :opacity="reveal(scene.s, 7) * (1 - reveal(scene.s, 10))">
          <g v-for="n in [4, 6]" :key="n" :opacity="n === 4 ? 1 - reveal(scene.s, 9) : reveal(scene.s, 9)">
            <polygon
              :points="
                points(n)
                  .map(([a, b]) => [a * scene.scale, b * scene.scale].join(','))
                  .join(' ')
              "
              fill="#6ce5d415"
              stroke="#6ce5d4"
              stroke-width="2"
            />
            <g v-for="([a, b], i) in points(n)" :key="i">
              <line
                :x2="a * scene.scale"
                :y2="b * scene.scale"
                stroke="#ffc671"
                stroke-opacity=".75"
                stroke-width="2"
              />
              <circle :cx="a * scene.scale" :cy="b * scene.scale" fill="#ffc671" r="7" />
              <text v-if="n === 6 && i !== 0 && i !== 3" :x="a * 199" :y="b * 199 + 6">{{ i * 60 }}°</text>
            </g>
          </g>
          <g v-if="step === 1 && scene.s > 8" :opacity="Math.sin(((scene.s - 8) * Math.PI) / 2)">
            <circle
              v-for="r of [0.65, 1.25]"
              :key="r"
              :r="scene.scale * r"
              stroke="#ff898c"
              stroke-dasharray="5 7"
            />
          </g>
        </g>
        <g v-if="scene.s > 10 && scene.s < 12" :opacity="reveal(scene.s, 10) * (1 - scene.field)">
          <g v-for="(points, j) in orbit" :key="j" :stroke="j ? '#ff898c' : '#6ce5d4'">
            <g v-for="(a, i) of points" :key="i" :opacity="a.opacity">
              <line v-if="i" :x1="points[i - 1].x" :y1="points[i - 1].y" :x2="a.x" :y2="a.y" stroke-width="2.5" />
              <circle :cx="a.x" :cy="a.y" r="5.5" :fill="j ? '#ff898c' : '#6ce5d4'" />
            </g>
          </g>
        </g>
        <g v-for="n in [-3, -2, -1, 0, 1, 2, 3]" :key="n" :opacity="clamp((276 - Math.abs(n * scene.scale)) / 26)">
          <path :d="'M' + n * scene.scale + ' -6v12'" stroke="#a0bcce" stroke-width="1.5" />
          <text :x="n * scene.scale + (n === 0 ? -13 : 0)" y="29">{{ n }}</text>
        </g>
        <g class="imaginary-axis" :opacity="scene.plane">
          <g :transform="'scale(1 ' + scene.plane + ')'" stroke="#88d9d9" stroke-width="1.6">
            <path d="M0 211V-214l-5 9m5-9 5 9" />
          </g>
          <text x="15" y="-211" class="label" text-anchor="start">{{ imaginary[lang] }}</text>
          <g
            v-for="n of [-2, -1, 1, 2]"
            :key="n"
            :opacity="clamp((219 - Math.abs(n * scene.scale)) / 22) * reveal(scene.plane, 0.53, 0.47)"
          >
            <path :d="'M-6 ' + -n * scene.scale + 'h12'" stroke="#88d9d9" />
            <text x="-19" text-anchor="end" :y="-n * scene.scale + 6" class="imag">{{ imagTick[n] }}</text>
          </g>
        </g>
        <circle r="4.5" fill="#f8f6f0" />
      </g>
    </svg>
    <div v-if="lesson === 'julia' && step === 3" class="zoom">
      <button :aria-label="zoomOut[lang]" @click="zoom(0.5)">−</button>
      <span>×{{ focus.zoom }}</span>
      <button :aria-label="zoomIn[lang]" @click="zoom(2)">+</button>
    </div>
  </div>
</template>

<style scoped>
.complex {
  position: relative;
}
svg,
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
canvas {
  object-fit: contain;
}
canvas.zoomable {
  pointer-events: auto;
  cursor: zoom-in;
}
text {
  font: 19px var(--font-mono);
  fill: #e6f5fc;
  text-anchor: middle;
  paint-order: stroke;
  stroke: #0c1928;
  stroke-width: 5px;
  stroke-linejoin: round;
}
text[text-anchor='end'] {
  text-anchor: end;
}
text[text-anchor='start'] {
  text-anchor: start;
}
.label {
  font: 16px var(--font-sans);
  fill: #bbd4e1;
}
.degree {
  fill: #6ce5d4;
}
.accent,
.angle-zero,
.large {
  fill: #ffc671;
}
.large {
  font: 600 34px var(--font-serif);
}
.imag {
  fill: #6ce5d4;
}
.zoom {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  position: absolute;
  bottom: 4%;
  right: 4%;
  font: 0.88rem var(--font-mono);
  background: #09131fe6;
  border-radius: 24px;
}
button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.2rem;
  width: 36px;
  height: 36px;
}
</style>
