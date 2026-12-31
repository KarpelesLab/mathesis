<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ weights: 0, panels: 3, limits: 6 }[p.lesson] ?? 0))

const n = computed(() => Math.max(0, Math.round(s.value)))
function tween(wait = 0, length = 1.8) {
  return p.reduced ? 1 : reveal(p.time, wait, length)
}
const xAt = (x: number) => 67 + 470 * x
const yAt = (y: number) => 373 - 265 * y
function trace(y: (x: number) => number, start = 0, end = 1, count = 200) {
  return (
    'M' +
    Array.from({ length: count + 1 }, (_, i) => {
      const x = start + ((end - start) * i) / count
      return [xAt(x), y(x)]
    }).join('L')
  )
}
const flow = computed(() => {
  const f = n.value < 3 ? (x: number) => x * x : n.value === 3 ? (x: number) => Math.abs(x - 0.25) : peak
  const curve = trace((x) => yAt(f(x)))
  const d = n.value === 2 ? tween(0, 2) / (2 * Math.sqrt(3)) : 0
  const now = p.reduced ? 1 : reveal(p.time % 6, 0, 5)
  return { f, curve, d, now, reading: Math.pow(now, 3) / 3, nodes: n.value === 1 ? [0.5] : [0.5 - d, 0.5 + d] }
})
// Standard symmetric G7/K15 pair. The chapter compares the embedded estimates directly.

const abscissas = [
  0, 0.2077849550078985, 0.4058451513773972, 0.5860872354676911, 0.7415311855993944, 0.8648644233597691,
  0.9491079123427585, 0.9914553711208126,
]
const gauss = [0.4179591836734694, 0, 0.3818300505051189, 0, 0.2797053914892766, 0, 0.1294849661688697, 0]
const kronrod = [
  0.2094821410847278, 0.2044329400752989, 0.1903505780647854, 0.1690047266392679, 0.1406532597155259,
  0.1047900103222502, 0.0630920926299786, 0.0229353220105292,
]
const peak = (x: number) => 1 / (1 + 400 * (x - 0.75) ** 2)
function panel(a: number, b: number) {
  const mid = (a + b) / 2,
    range = (b - a) / 2
  const samples = Array.from({ length: 15 }, (_, i) => {
    const k = Math.abs(i - 7),
      x = mid + Math.sign(i - 7) * range * abscissas[k]
    return { x, y: peak(x), g: gauss[k], k: kronrod[k] }
  })
  const g = samples.reduce((sum, p) => sum + p.g * p.y * range, 0)
  const k = samples.reduce((sum, p) => sum + p.k * p.y * range, 0)
  return { a, b, samples, g, k, gap: Math.abs(k - g) }
}
function partitions() {
  const values = [[panel(0, 1)]]
  for (let i = 0; i < 5; i++) {
    const parts = values[i].slice()
    const j = parts.indexOf(parts.reduce((cur, p) => (p.gap > cur.gap ? p : cur)))
    const { a, b } = parts[j],
      mid = (a + b) / 2
    parts.splice(j, 1, panel(a, mid), panel(mid, b))
    values.push(parts)
  }
  return values
}
const layouts = partitions()

const rule = computed(() => {
  const level = n.value === 5 ? Math.floor(4 * tween(0, 4.3) + 0.0001) : 0
  const pieces = layouts[level]
  return {
    pieces,
    level,
    g: pieces.reduce((x, p) => x + p.g, 0),
    k: pieces.reduce((x, p) => x + p.k, 0),
    gap: pieces.reduce((x, p) => x + p.gap, 0),
  }
})
const marks = computed(() => {
  const alpha = tween(0.15, 2.6)
  return Array.from({ length: 17 }, (_, i) => {
    const t = i / 16,
      u = 4 * t - 2
    const x = 0.5 * (1 + Math.tanh((Math.PI / 2) * Math.sinh(u)))
    return { t, x: t + alpha * (x - t) }
  })
})
function topY(x: number) {
  return n.value === 6 ? 239 - 34 / Math.sqrt(Math.max(x, 0.049)) : 239 - 150 / (1 + 9 * x) ** 2
}
const regions = computed(() =>
  Array.from({ length: 10 }, (_, j) => {
    const a = j / 10,
      b = (j + 1) / 10
    const original = (t: number) => (n.value === 6 ? t * t : t === 0 ? 1 : (1 / t - 1) / 9)
    const xa = original(a),
      xb = original(b)
    const left = Math.min(xa, xb),
      right = Math.max(xa, xb)
    const tint = n.value === 8 ? (j === 0 ? 'rose' : j % 2 ? 'mint' : 'sky') : j % 2 ? 'sun' : 'iris'
    const lit = n.value === 6 || p.reduced || j >= 9 - Math.floor(Math.min(9, p.time * 2))
    return {
      a,
      b,
      xa,
      xb,
      tint,
      lit,
      region: trace(topY, left, right, 28) + 'L' + xAt(right) + ' 239H' + xAt(left) + 'Z',
    }
  }),
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="quad-water" x1="0%" x2="0%" y1="0%" y2="100%">
        <stop stop-color="var(--sky)" stop-opacity=".9" />
        <stop offset="1" stop-color="var(--mint)" stop-opacity=".25" />
      </linearGradient>
      <clipPath id="quad-sweep"><rect x="67" y="76" :width="470 * flow.now" height="303" /></clipPath>
    </defs>
    <g v-if="n <= 5">
      <text x="300" y="42" class="sun">
        {{
          [
            'f(x) = x²',
            'f(½) = ¼',
            '½ − d       ½ + d',
            'f(x) = |x − ¼|',
            '7     →     15',
            '15 + ' + rule.level + ' × 30 = ' + (15 + rule.level * 30),
          ][n]
        }}
      </text>
      <g v-for="v in [0.25, 0.5, 0.75, 1]" :key="v">
        <path :d="'M67 ' + yAt(v) + 'H537'" class="guide" opacity=".65" />
        <text x="36" :y="yAt(v)" class="small">{{ v === 1 ? '1' : ['¼', '½', '¾'][4 * v - 1] }}</text>
      </g>
      <path d="M67 84V373H551" class="line" />
      <path
        :d="flow.curve + 'L537 373H67Z'"
        fill="url(#quad-water)"
        :opacity="n === 0 ? 1 : 0.34"
        :clip-path="n === 0 ? 'url(#quad-sweep)' : undefined"
      />
      <g v-if="n === 0">
        <path
          v-for="j in 20"
          :key="j"
          :d="'M' + xAt(j / 20) + ' 373V' + yAt(flow.f(j / 20))"
          stroke="var(--sky)"
          opacity=".45"
        />
        <path :d="'M' + xAt(flow.now) + ' 373V' + yAt(flow.f(flow.now))" stroke="var(--sun)" stroke-width="3.2" />
        <circle :cx="xAt(flow.now)" :cy="yAt(flow.f(flow.now))" r="6" class="sun" />
        <text x="191" y="164" class="mint halo">V = {{ flow.reading.toFixed(3) }} L</text>
        <text x="300" y="459" class="mint">x = {{ flow.now.toFixed(2) }} h</text>
      </g>
      <g v-else-if="n <= 2">
        <path v-if="n === 1" d="M67 373L537 108" stroke="var(--rose)" stroke-width="2.5" stroke-dasharray="5 7" />
        <g v-for="(x, j) in flow.nodes" :key="j">
          <rect
            :x="xAt(j / flow.nodes.length)"
            :y="yAt(x * x)"
            :width="470 / flow.nodes.length"
            :height="265 * x * x"
            fill="var(--sun)"
            fill-opacity=".2"
            stroke="var(--sun)"
            stroke-width="2"
          />
          <path :d="'M' + xAt(x) + ' 373V' + yAt(x * x)" stroke="var(--sun)" stroke-width="2" />
          <circle :cx="xAt(x)" :cy="yAt(x * x)" r="7" class="sun" />
          <text :x="xAt(x)" :y="yAt(x * x) - 28" class="sun halo">{{ n === 1 ? '¼' : x.toFixed(3) }}</text>
        </g>
        <text x="300" y="453" class="mint">
          {{ n === 1 ? '¼ < ⅓ < ½' : '¼ + d² = ' + (0.25 + flow.d ** 2).toFixed(5) }} L
        </text>
      </g>
      <g v-else-if="n === 3">
        <path d="M184.5 99V373" stroke="var(--sun)" stroke-width="2" stroke-dasharray="8 7" />
        <text x="113" y="269" class="sun halo">1/32</text>
        <path d="M112 292L112 347" stroke="var(--sun)" stroke-width="2" />
        <text x="436" y="315" class="sun halo">9/32</text>
        <text x="300" y="453" class="mint">V = 10/32 = 5/16 L</text>
      </g>
      <g v-else>
        <g v-for="(part, i) in rule.pieces" :key="i">
          <rect
            :x="xAt(part.a)"
            y="81"
            :width="470 * (part.b - part.a)"
            height="292"
            fill="var(--iris)"
            :opacity="i % 2 ? 0.08 : 0.02"
          />
          <path
            v-if="i"
            :d="'M' + xAt(part.a) + ' 80V373'"
            stroke="var(--iris)"
            stroke-width="2.5"
            stroke-dasharray="3 5"
          />
          <g v-for="(point, j) in part.samples" :key="j" :opacity="point.g || n === 5 ? 1 : tween(0.5, 1.3)">
            <path
              :d="'M' + xAt(point.x) + ' 373V' + yAt(point.y)"
              :stroke="point.g ? 'var(--sun)' : 'var(--iris)'"
              :stroke-width="n === 5 ? 1 : 2"
            />
            <circle
              :cx="xAt(point.x)"
              :cy="yAt(point.y)"
              :r="n === 5 ? 2.4 : 5"
              :class="point.g ? 'sun' : 'iris'"
            />
          </g>
        </g>
        <text x="205" y="165" class="sun halo">G = {{ rule.g.toFixed(7) }}</text>
        <text x="205" y="208" class="iris halo">K = {{ rule.k.toFixed(7) }}</text>
        <text x="300" y="450" class="mint">
          {{ n === 4 ? '|K − G| = ' + rule.gap.toFixed(6) : 'Σ |K − G| = ' + rule.gap.toExponential(2) }}
        </text>
      </g>
      <path :d="flow.curve" stroke="var(--mint)" stroke-width="3" pointer-events="none" />
      <text v-for="(label, i) in ['0', '¼', '½', '¾', '1']" :x="xAt(i / 4)" :key="label" y="399" class="small">
        {{ label }}
      </text>
      <text x="568" y="374" class="small">x</text>
    </g>
    <g v-else-if="n === 7">
      <text x="300" y="55" class="sun">x = ½ (1 + tanh(π/2 sinh u))</text>
      <path d="M67 151H537M67 348H537" class="line" />
      <g v-for="(mark, i) in marks" :key="i">
        <path
          :d="'M' + xAt(mark.t) + ' 151L' + xAt(mark.x) + ' 348'"
          :stroke="i % 2 ? 'var(--sky)' : 'var(--sun)'"
          stroke-width="2"
          opacity=".7"
        />
        <circle :cx="xAt(mark.t)" cy="151" r="5" class="sun" />
        <circle :cx="xAt(mark.x)" cy="348" r="5" class="mint" />
      </g>
      <text v-for="(v, i) in ['−2', '−1', '0', '1', '2']" :key="i" :x="xAt(i / 4)" y="118" class="small">
        {{ v }}
      </text>
      <text v-for="(v, i) in ['0', '¼', '½', '¾', '1']" :key="i" :x="xAt(i / 4)" y="380" class="small">
        {{ v }}
      </text>
      <text x="37" y="151" class="sun">u</text>
      <text x="37" y="348" class="mint">x</text>
      <text x="300" y="450" class="mint">u = 0 → x = ½</text>
    </g>
    <g v-else>
      <text x="300" y="43" class="sun">{{ n === 6 ? 'x = t²' : 't = 1 / (1 + x)' }}</text>
      <g v-for="(cell, i) in regions" :key="i" :opacity="cell.lit ? 1 : 0.24">
        <path :d="cell.region" :class="cell.tint" opacity=".64" />
        <path :d="'M' + xAt(cell.xb) + ' 239V' + topY(cell.xb)" stroke="var(--ink)" stroke-width="1.5" />
        <path
          v-if="i % 2 === 0"
          :d="'M' + xAt(cell.xb) + ' 239L' + xAt(cell.b) + ' 335'"
          :stroke="'var(--' + cell.tint + ')'"
          stroke-width="1.5"
          opacity=".7"
        />
        <rect :x="xAt(cell.a) + 1" y="335" width="45" height="57" rx="3" :class="cell.tint" opacity=".72" />
      </g>
      <path :d="trace(topY, n === 6 ? 0.049 : 0)" stroke="var(--mint)" stroke-width="3.4" />
      <path v-if="n === 6" d="M90 85L87 71M81 79L87 71L96 76" stroke="var(--mint)" stroke-width="3" />
      <path v-else d="M537 238H574L561 230M574 238L561 246" stroke="var(--rose)" stroke-width="2.6" />
      <text x="323" y="130" class="mint halo">{{ n === 6 ? '1 / √x' : '1 / (1 + x)²' }}</text>
      <path d="M67 239H537M67 393H537" class="line" />
      <text x="42" y="236" class="small">x</text>
      <text x="42" y="365" class="small">t</text>
      <text x="67" y="265" class="small">0</text>
      <text x="537" y="265" class="small">{{ n === 6 ? '1' : '9' }}</text>
      <text x="67" y="416" class="small">0</text>
      <text x="537" y="416" class="small">1</text>
      <text x="300" y="453" class="sun">{{ n === 6 ? '(1/t) × 2t = 2' : '0.9 + 0.1 = 1' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
