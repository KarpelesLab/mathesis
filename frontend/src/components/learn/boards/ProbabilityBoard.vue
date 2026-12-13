<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ paths: 0, pascal: 3, binomial: 6 }[p.lesson] ?? 0))
// Pascal's recurrence, without factorials. The same row supplies exact route
// counts for the pins and probabilities for the histogram.
const rows: number[][] = [[1]]
for (let n = 1; n <= 80; n++)
  rows.push(Array.from({ length: n + 1 }, (_, k) => (rows[n - 1][k - 1] ?? 0) + (rows[n - 1][k] ?? 0)))
const phase = computed(() => (p.reduced ? 0 : ((p.time * 0.65) % 1) * Math.min(2, layout.value.depth)))
const normal = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)
const bell = Array.from({ length: 201 }, (_, j) =>
  [60 + 2.4 * j, 390 - 754 * normal((j - 100) / 25)].join(','),
).join(' ')
const layout = computed(() => {
  const t = s.value,
    depth = 1 + reveal(t, 0) + reveal(t, 2) + reveal(t, 3) + 2 * reveal(t, 4)
  const step = 72 + (6 - depth) * 21
  const pins = rows.slice(0, Math.ceil(depth) + 1).flatMap((row, i) =>
    row.map((value, k) => {
      const x = 300 + step * (k - i / 2),
        y = 64 + i * (354 / depth)
      const left = k > 0,
        right = k < i
      const centre = Math.abs(k - i / 2) < 0.1
      const glow = (i === 2 && t >= 1.4 && t < 3) || (i === depth && t >= 3)
      return { x, y, value, i, k, left, right, centre, glow, alpha: reveal(depth, i - 1) }
    }),
  )
  const n = 6 + 2 * Math.round(9 * reveal(t, 6) + 28 * reveal(t, 7))
  const dz = 2 / Math.sqrt(n),
    scale = reveal(t, 6)
  const bars = rows[n]
    .map((count, k) => {
      const w = (1 - scale) * 72 + scale * dz * 60
      const probability = count / 2 ** n
      const height = probability * ((1 - scale) * 920 + (scale * 754) / dz)
      return { probability, w, height, x: 300 + w * (k - n / 2) }
    })
    .filter((b) => b.x > 42 && b.x < 558)
  return { depth, step, pins, n, bars, scale }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="chance" x1="0" x2="0" y1="1" y2="0">
        <stop stop-color="#4985bf" />
        <stop offset="1" stop-color="#8aecd5" />
      </linearGradient>
    </defs>
    <g :opacity="1 - reveal(s, 5)">
      <g
        class="branches"
        v-for="b of layout.pins"
        :key="'l' + b.i + '-' + b.k"
        :opacity="b.alpha"
        :stroke="b.glow && b.centre ? 'var(--sun)' : '#5c8caa'"
        stroke-width="3"
      >
        <path v-if="b.left" :d="'M' + b.x + ' ' + b.y + 'l' + -layout.step / 2 + ' ' + -354 / layout.depth" />
        <path v-if="b.right" :d="'M' + b.x + ' ' + b.y + 'l' + layout.step / 2 + ' ' + -354 / layout.depth" />
      </g>
      <g
        v-for="b of layout.pins"
        :key="b.i + '-' + b.k"
        :opacity="b.alpha"
        :transform="'translate(' + b.x + ' ' + b.y + ')'"
      >
        <circle
          r="25"
          :fill="b.glow && b.centre ? 'var(--sun)' : '#142e43'"
          :stroke="b.glow && b.centre ? 'var(--sun)' : 'var(--mint)'"
          stroke-width="2"
        />
        <text :class="b.glow && b.centre ? 'dark' : ''">{{ b.value }}</text>
        <text v-if="b.i === layout.depth" y="48" class="small">{{ b.value }}/{{ 2 ** b.i }}</text>
      </g>
      <g v-if="s < 2.8 && !p.reduced">
        <circle
          v-for="dir of [-1, 1]"
          :key="dir"
          :cx="300 + dir * layout.step * 0.5 * (phase <= 1 ? phase : s < 1.5 ? phase : 2 - phase)"
          :cy="64 + (354 * phase) / layout.depth"
          r="8"
          class="sun"
        />
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5)">
      <text x="300" y="44" class="large">n = {{ layout.n }}</text>
      <path d="M30 390H570" class="line" />
      <g v-for="(b, j) of layout.bars" :key="j">
        <rect
          :x="b.x - b.w / 2 + 1"
          :width="b.w - 2"
          :y="390 - b.height"
          :height="b.height"
          rx="2"
          fill="url(#chance)"
        />
        <text v-if="layout.n === 6" :x="b.x" :y="365 - b.height" class="small">
          {{ Math.round(b.probability * 64) }}/64
        </text>
        <text v-if="layout.n === 6" :x="b.x" y="420">{{ j }}</text>
      </g>
      <g :opacity="layout.scale">
        <text v-for="i in 7" :key="i" :x="300 + (i - 4) * 60" y="420" class="small">{{ i - 4 }}</text>
        <polyline :points="bell" stroke="#ffcb80" stroke-width="4" :opacity="reveal(s, 7)" />
      </g>
      <text x="300" y="468" class="mint">{{ layout.scale > 0.5 ? 'z' : 'K' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
