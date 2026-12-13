<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import calculus from './calculus'

const props = defineProps<BoardProps>()
const position = t('Position', 'Position', '位置')
const velocity = t('Speed', 'Vitesse', '速さ')
const elapsed = t('Time', 'Temps', '時間')
const average = t('Average', 'Moyenne', '平均')
const tangent = t('Tangent', 'Tangente', '接線')

const mix = (a: number, b: number, part: number) => a + (b - a) * part
function ease(start: number, end: number, value: number) {
  const x = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return x * x * (3 - 2 * x)
}
const fmt = (x: number, places = 2) =>
  String(Number(x.toFixed(places))).replace('.', props.lang === 'fr' ? ',' : '.')
const slope = computed(() => props.lesson === 'slope')
const derivative = computed(() => props.lesson === 'derivative')
const integral = computed(() => props.lesson === 'integral')
const scene = computed(() => props.step + (props.reduced ? 0.5 : props.progress))
const reveal = (index: number) => ease(index - 0.25, index + 0.25, scene.value)
const chart = computed(() => (slope.value ? reveal(1) : 1))
const chord = computed(() => (slope.value ? reveal(2) : 0))
const split = computed(() => (slope.value ? reveal(3) : 0))
const sweep = computed(() => (derivative.value || integral.value ? reveal(3) : 0))
const lesson = computed(() => calculus.lessons.find((l) => l.id === props.lesson)!)
const heading = computed(() => lesson.value.steps[props.step].heading[props.lang])

// Keep the marble moving continuously as the first chart emerges. The board
// clock is supplied by the reader so pausing there freezes everything here.
const offset = ref(0)
watch(
  () => props.time,
  (now, before) => {
    if (now < before) offset.value += before
  },
)
const clock = computed(() => {
  if (props.reduced) return slope.value ? 1 : integral.value ? 2 : 1.5
  // Dwell at t=1 and t=2 so the two readings can be compared.
  const seconds = (props.time + offset.value + 2.15) % 8
  return Math.min(1, seconds / 2.8) + Math.min(1, Math.max(0, (seconds - 3.8) / 2.8))
})
const gap = computed(() => {
  if (!derivative.value) return 0
  const amount = props.reduced ? 1 : Math.max(ease(0, 4.2, props.time), ease(0.32, 0.9, props.progress))
  if (props.step === 0) return 1
  if (props.step === 1) return 1 - 0.5 * ease(0, 0.38, amount) - 0.4 * ease(0.52, 1, amount)
  if (props.step === 2) return 0.1 * (1 - ease(0, 0.65, amount))
  return 0
})
const time = computed(() => {
  if (slope.value) return mix(clock.value, 2, chord.value)
  if (integral.value) return mix(mix(1.5, 2, reveal(1)), clock.value, sweep.value)
  return mix(1, clock.value, sweep.value)
})

// Horizontal coordinate on the rail is distance. On the graph it is time.
// The two graphs share a time axis but deliberately have different y scales.
const left = 70,
  right = 550,
  base = 400,
  height = 212
const rail = (metres: number) => left + 60 * metres
const x = (seconds: number) => left + 240 * seconds
const y = (metres: number) => base - (height * metres) / 8
const vy = (speed: number) => base - (height * speed) / 12
const distance = (seconds: number) => seconds ** 3
const speed = (seconds: number) => 3 * seconds ** 2
const ballX = computed(() => rail(distance(time.value)))
const railY = computed(() => mix(254, 105, chart.value))
const dotX = computed(() => x(time.value))
const dotY = computed(() => (integral.value ? vy(speed(time.value)) : y(distance(time.value))))
const curve = computed(() => (integral.value ? 'M70 400 Q310 400 550 188' : 'M70 400 C230 400 390 400 550 188'))

// (f(t+h) − f(t))/h, expanded so the tangent remains well defined at h=0.
const gradient = computed(() => speed(time.value) + 3 * time.value * gap.value + gap.value ** 2)
const lineY = (s: number) => y(distance(time.value) + (s - time.value) * gradient.value)
const secantX = computed(() => x(1 + gap.value))
const secantY = computed(() => y(distance(1 + gap.value)))

// Each new pair starts at its parent's height, then separates into the two
// midpoint samples. Sum the actual displayed heights, even during the split.
const strips = computed(() => {
  if (!integral.value || sweep.value === 1) return []
  const phase =
    props.step < 2
      ? 0
      : props.step > 2 || props.reduced
        ? 4
        : Math.max(4 * ease(0.18, 0.9, props.progress), Math.min(4, props.time / 1.55))
  const n = 2 * 2 ** Math.ceil(phase)
  const blend = phase === 0 ? 1 : ease(0, 0.55, phase - Math.ceil(phase) + 1)
  const dt = 2 / n
  return Array.from({ length: n }, (_, i) => {
    const midpoint = dt * (i + 0.5)
    const parent = dt * (2 * Math.floor(i / 2) + 1)
    const v = mix(speed(parent), speed(midpoint), blend)
    return { x: x(dt * i), y: vy(v), width: 240 * dt, area: v * dt, opacity: n === 2 && i === 0 ? reveal(1) : 1 }
  })
})
const estimate = computed(() => strips.value.reduce((total, r) => total + r.area * r.opacity, 0))
const caption = computed(() => {
  const s = time.value
  if (slope.value) {
    if (props.step === 0) return '0 s → 0 m     2 s → 8 m'
    if (props.step === 1) return 'x(t) = t³'
    if (props.step === 2) return average[props.lang] + '   8 m ÷ 2 s = 4 m/s'
    return '0–1 s  →  1 m/s       1–2 s  →  7 m/s'
  }
  if (derivative.value) {
    if (props.step === 3) return 'v(t) = 3t² ≈ ' + fmt(speed(s)) + ' m/s'
    return (
      (gap.value < 0.0005 ? tangent[props.lang] : 'h = ' + fmt(gap.value, 3) + ' s') +
      '     →     ' +
      fmt(gradient.value, 3) +
      ' m/s'
    )
  }
  if (props.step === 0) return fmt(6.75) + ' m/s × 1 s = ' + fmt(6.75) + ' m'
  if (props.step === 3) return 'A(t) = x(t) ≈ ' + fmt(distance(s), 3) + ' m'
  return 'n = ' + strips.value.length + '      A ≈ ' + fmt(estimate.value, 6) + ' m'
})
</script>

<template>
  <svg
    class="calculus-board"
    viewBox="0 0 600 500"
    :data-stage="lesson.id + '-' + step"
    role="img"
    :aria-label="heading + ' · ' + caption"
  >
    <defs>
      <radialGradient id="calc-ball" cx=".28" cy=".24" r=".8">
        <stop stop-color="#fffce8" />
        <stop offset=".28" stop-color="#ffd784" />
        <stop offset=".7" stop-color="#ea8651" />
        <stop offset="1" stop-color="#91374f" />
      </radialGradient>
      <linearGradient id="calc-area" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#6ce5d4" stop-opacity=".68" />
        <stop offset="1" stop-color="#6ce5d4" stop-opacity=".08" />
      </linearGradient>
      <linearGradient id="calc-mountains" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#497c9c" stop-opacity=".65" />
        <stop offset="1" stop-color="#142539" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="calc-light">
        <stop stop-color="#ffc671" stop-opacity=".4" />
        <stop offset="1" stop-color="#ffc671" stop-opacity="0" />
      </radialGradient>
      <clipPath id="calc-frame"><rect x="36" y="158" width="548" height="246" /></clipPath>
      <clipPath id="calc-cut"><rect :width="dotX" y="154" height="251" /></clipPath>
    </defs>

    <!-- The landscape recedes as the position trace grows below the rail. -->
    <g v-if="chart < 1" :opacity="1 - chart" :transform="`translate(0 ${-110 * chart})`">
      <circle cx="427" cy="123" r="81" fill="url(#calc-light)" />
      <circle cx="427" cy="123" r="39" fill="#ffc671" opacity=".86" />
      <path
        d="M25 212L101 134L130 163L197 75L253 149L287 128L363 190L457 110L477 128L501 107L580 207V280H25Z"
        fill="url(#calc-mountains)"
      />
      <path
        d="M42 236L146 165L181 182L229 145L318 202L383 148L458 203L524 171L572 224V271H42Z"
        fill="url(#calc-mountains)"
      />
      <path d="M161 122L197 75L224 111L204 101L194 110L187 100Z" fill="#d5e7ef" opacity=".52" />
      <g v-for="i in 8" :key="i" :transform="`translate(${rail(i - 1)},254)`">
        <path d="M0 0L30 35L60 0M0 0V46" class="trestle" />
      </g>
      <path d="M70 300H550V254" class="trestle" />
      <text x="310" y="365" class="gold large">{{ elapsed[lang] }} {{ fmt(time) }} s</text>
      <text x="310" y="405" class="teal">{{ position[lang] }} {{ fmt(distance(time)) }} m</text>
    </g>
    <g :transform="`translate(0 ${railY})`">
      <path d="M53 0H567" stroke="#466179" stroke-width="7" stroke-linecap="round" />
      <line :x1="left" :x2="ballX" stroke="#ffc671" stroke-width="5" stroke-linecap="round" />
      <g v-for="i in 9" :key="i" :transform="`translate(${rail(i - 1)} 0)`">
        <path d="M0 4V13" class="axis" />
        <text y="37" class="tick">{{ i - 1 }}{{ i === 9 ? ' m' : '' }}</text>
      </g>
      <g v-if="slope" :opacity="chart">
        <circle v-for="d in [0, 1, 8]" :key="d" :cx="rail(d)" cy="-18" r="15" class="ghost" />
      </g>
      <circle v-if="derivative && gap > 0" :cx="rail(distance(1 + gap))" cy="-18" r="15" class="ghost" />
      <g :transform="`translate(${ballX}, -19)`">
        <circle r="48" fill="url(#calc-light)" />
        <circle r="16" fill="url(#calc-ball)" />
        <path
          d="M-13 -9Q11 -8 13 9Q-11 6 -13 -9"
          fill="#9a354f"
          opacity=".5"
          :transform="`rotate(${(((60 * distance(time)) / 16) * 180) / Math.PI})`"
        />
        <ellipse cx="-6" cy="-7" rx="4" ry="3" fill="#fff" opacity=".8" />
      </g>
      <g :opacity="chart">
        <text x="76" y="-68" class="gold start">t = {{ fmt(time) }} s</text>
        <text x="544" y="-68" class="gold end">x = {{ fmt(distance(time)) }} m</text>
      </g>
    </g>

    <g v-if="chart > 0" :opacity="chart" :transform="`translate(0 ${(1 - chart) * 52})`">
      <path v-for="i in 4" :key="i" :d="`M70 ${base - 53 * i}h480 M${70 + 120 * i} 188V400`" class="grid" />
      <path d="M70 174V400H574" class="axis" />
      <text v-for="i in 5" :key="i" :x="70 + 120 * (i - 1)" y="430" class="tick">
        {{ fmt((i - 1) / 2) }}{{ i === 5 ? ' s' : '' }}
      </text>
      <text v-for="i in 4" :key="'y' + i" x="52" :y="base + 6 - i * 53" class="tick end">
        {{ i * (integral ? 3 : 2) }}
      </text>
      <text x="87" y="177" class="start small">
        {{ integral ? velocity[lang] + ' · m/s' : position[lang] + ' · m' }}
      </text>

      <g v-if="integral">
        <g :opacity="1 - sweep">
          <g v-for="(r, i) in strips" :key="i" :opacity="r.opacity">
            <rect :x="r.x" :y="r.y" :width="r.width" :height="base - r.y" class="strip" />
            <circle :cx="r.x + r.width / 2" :cy="r.y" :r="strips.length < 8 ? 5 : 2" fill="#ffc671" />
          </g>
        </g>
        <g :opacity="sweep" clip-path="url(#calc-cut)">
          <path :d="curve + 'V400Z'" fill="url(#calc-area)" />
        </g>
      </g>
      <path :d="curve" class="trace" :opacity="slope ? 0.28 : 1" />
      <path v-if="slope" :d="curve" class="trace" clip-path="url(#calc-cut)" />

      <g v-if="slope" :opacity="chord">
        <path d="M70 400H550V188" class="guide" :opacity="1 - split" />
        <path :d="`M70 400L310 ${mix(294, y(1), split)}L550 188`" class="line" />
        <g :opacity="1 - split">
          <text x="395" y="382" class="gold">2 s</text>
          <text x="514" y="284" class="gold">8 m</text>
        </g>
        <g :opacity="split">
          <path :d="`M310 400V${y(1)}H550V188`" class="guide" />
          <text x="190" y="358" class="gold">1 m</text>
          <text x="514" y="284" class="gold">7 m</text>
        </g>
      </g>
      <g v-if="slope">
        <circle v-for="s in [0, 1, 2]" :key="s" :cx="x(s)" :cy="y(distance(s))" r="5" class="sample" />
      </g>
      <g v-if="derivative">
        <path :d="`M${dotX} ${dotY}H${secantX}V${secantY}`" class="guide" :opacity="1 - sweep" />
        <line
          x1="35"
          x2="587"
          :y1="lineY((35 - left) / 240)"
          :y2="lineY((587 - left) / 240)"
          class="line"
          clip-path="url(#calc-frame)"
        />
        <g v-if="gap >= 0.0005">
          <circle :cx="secantX" :cy="secantY" class="sample" r="7" />
          <text :x="(dotX + secantX) / 2" y="397" class="small gold">h</text>
        </g>
        <g :opacity="reveal(1) * (1 - sweep)">
          <text x="101" y="233" class="small start" :class="{ teal: gap > 0.3 }">
            {{ fmt(0.5) }} s → {{ fmt(4.75) }} m/s
          </text>
          <text x="101" y="265" class="small start" :class="{ teal: gap <= 0.3 && gap > 0.01 }">
            {{ fmt(0.1) }} s → {{ fmt(3.31) }} m/s
          </text>
          <text x="101" y="297" class="small start gold" :opacity="reveal(2)">h → 0 ⇒ 3 m/s</text>
        </g>
      </g>
      <g :opacity="integral ? sweep : 1">
        <line :x1="dotX" :x2="dotX" y1="400" :y2="dotY" class="guide" />
        <circle :cx="dotX" :cy="dotY" r="14" fill="#ffc671" opacity=".24" />
        <circle :cx="dotX" :cy="dotY" r="7" class="dot" />
      </g>
    </g>
    <text x="300" y="477" class="caption">{{ caption }}</text>
  </svg>
</template>

<style scoped>
.calculus-board {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
text {
  font: 500 21px var(--font-mono, monospace);
  text-anchor: middle;
  fill: #fbf7ed;
  white-space: pre;
}
.tick,
.small {
  font-size: 18px;
  fill: #b3c7d9;
}
.large {
  font-size: 28px;
}
.caption {
  font-size: 22px;
  fill: #ffc671;
}
.gold {
  fill: #ffc671;
}
.teal {
  fill: #6ce5d4;
}
.start {
  text-anchor: start;
}
.end {
  text-anchor: end;
}
.axis,
.grid,
.guide,
.line,
.trace,
.trestle,
.ghost {
  fill: none;
  stroke: #7997af;
  stroke-width: 1.6;
}
.grid {
  stroke: #5b8299;
  stroke-dasharray: 3 6;
  opacity: 0.4;
}
.trestle {
  opacity: 0.32;
  stroke-width: 3;
}
.guide,
.ghost {
  stroke: #ffc671;
  stroke-dasharray: 5 6;
}
.line,
.trace {
  stroke: #ffc671;
  stroke-width: 3.4;
  stroke-linecap: round;
}
.trace {
  stroke: #6ce5d4;
  stroke-width: 4;
}
.dot,
.sample {
  stroke: #0b1724;
  stroke-width: 2.5;
  fill: #ffc671;
}
.sample {
  fill: #6ce5d4;
}
.strip {
  fill: #bba5ff36;
  stroke: #bba5ff;
  stroke-width: 1.3;
}
</style>
