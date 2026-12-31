<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ center: 0, percentile: 3, variation: 6 }[p.lesson] ?? 0))

const original = [9, 2, 7, 4, 3],
  sorted = [2, 3, 4, 7, 9]
const phase = computed(() => ({
  level: reveal(s.value, 0) - reveal(s.value, 1),
  sort: reveal(s.value, 1),
  rank: reveal(s.value, 2),
  spread: reveal(s.value, 5),
  area: reveal(s.value, 6),
  sample: reveal(s.value, 7),
}))
const slot = (i: number) => 84 + i * 108
const squares = original.flatMap((h, i) => Array.from({ length: h }, (_, j) => ({ i, j, rank: sorted.indexOf(h) })))
const holes = squares.filter((z) => z.j >= 5)
const missing = original.flatMap((h, i) => Array.from({ length: Math.max(0, 5 - h) }, (_, k) => ({ i, j: k + h })))
function block(z: (typeof squares)[number]) {
  const u = phase.value,
    d = missing[holes.indexOf(z)]
  return {
    x: slot(z.i + (z.rank - z.i) * u.sort + ((d?.i ?? z.i) - z.i) * u.level) - 15,
    y: 348 - 33 * (z.j + ((d?.j ?? z.j) - z.j) * u.level),
  }
}
const q = computed(() => 0.5 + 0.25 * reveal(s.value, 3) + 0.15 * reveal(s.value, 4))
const y = (n: number) => 368 - n * 29
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="phase.rank < 1" :opacity="1 - phase.rank">
      <text x="300" y="46" class="large sun">
        {{ s < 0.5 ? '9 + 2 + 7 + 4 + 3' : s < 1.5 ? '25 ÷ 5 = 5' : '2   3   [ 4 ]   7   9' }}
      </text>
      <line x1="35" x2="565" y1="215" y2="215" class="guide" />
      <rect
        v-for="(b, i) in squares"
        :key="i"
        v-bind="block(b)"
        width="30"
        height="30"
        rx="5"
        :fill="b.rank === 2 && s > 1.5 ? 'var(--sun)' : b.j >= 5 ? 'var(--iris)' : 'var(--mint)'"
        :opacity="s < 0.5 && !p.reduced && Math.floor(p.time) % 5 !== b.i ? 0.72 : 1"
      />
      <text v-for="(v, i) in s < 0.5 ? original : s < 1.5 ? [5, 5, 5, 5, 5] : sorted" :key="i" :x="slot(i)" y="415">
        {{ v }} min
      </text>
    </g>
    <g v-if="phase.rank && phase.spread < 1" :opacity="phase.rank * (1 - phase.spread)">
      <text x="300" y="50" class="sun large">{{ Math.round(q * 100) }}% → {{ +(4 * q).toFixed(1) }}</text>
      <polyline
        :points="sorted.map((v, i) => slot(i) + ',' + y(v)).join(' ')"
        stroke="var(--mint)"
        stroke-width="4"
      />
      <g v-for="(v, i) in sorted" :key="i">
        <path :d="'M' + slot(i) + ' ' + y(v) + 'V372'" class="guide" />
        <circle :cx="slot(i)" :cy="y(v)" r="6" class="mint" />
        <text :x="slot(i)" :y="y(v) - 27">{{ v }}</text>
        <text :x="slot(i)" y="413" class="small">{{ i * 25 }}%</text>
      </g>
      <path d="M84 372H516" class="line" />
      <path
        :d="'M' + slot(q * 4) + ' 372V' + y(q <= 0.75 ? 4 + 12 * (q - 0.5) : 7 + 8 * (q - 0.75))"
        stroke="var(--sun)"
        stroke-width="4"
      />
      <path :d="'M' + slot(q * 4) + ' 377l-9 14h18Z'" fill="var(--sun)" />
      <text x="300" y="464" class="sun">{{ s < 3.5 ? 4 : s < 4.5 ? 7 : 8.2 }} min</text>
    </g>
    <g v-if="phase.spread" :opacity="phase.spread">
      <text x="300" y="48" class="mint">
        {{ s < 6.5 ? '−3 − 2 − 1 + 2 + 4 = 0' : s < 7.5 ? '9 + 4 + 1 + 4 + 16 = 34' : '−3 − 2 − 1 + 2 = −4' }}
      </text>
      <path d="M32 240H568" class="line" />
      <g v-for="(v, i) in sorted" :key="i" :transform="'translate(' + slot(i) + ' 240)'">
        <rect
          :x="-(3 + phase.area * (21 * Math.abs(v - 5) - 3)) / 2"
          :width="3 + phase.area * (21 * Math.abs(v - 5) - 3)"
          :height="21 * Math.abs(v - 5)"
          :y="Math.min(0, 21 * (5 - v))"
          :fill="v < 5 ? 'var(--iris)' : 'var(--mint)'"
          :fill-opacity="i === 4 ? 1 - 0.8 * phase.sample : 1"
          :stroke="i === 4 ? 'var(--mint)' : 'none'"
        />
        <text :y="(5 - v) * 21 + (v > 5 ? -26 : 26)" :class="i === 4 ? 'sun' : ''">
          {{ s >= 6.5 && s < 7.5 ? (v - 5) ** 2 : v > 5 ? '+' + (v - 5) : v - 5 }}
        </text>
        <text y="133" class="small">{{ v }} min</text>
      </g>
      <text x="300" y="440" class="sun">
        {{ s < 6.5 ? 'x − 5' : s < 7.5 ? '√(34 / 5) ≈ 2.61 min' : '√(34 / 4) ≈ 2.92 min' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
