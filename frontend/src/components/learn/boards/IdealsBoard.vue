<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ multiples: 0, ramification: 3, classes: 6 }[p.lesson] ?? 0)))
const frame = computed(() => Math.round(s.value))
const title = [
  'θ² = −5',
  '(1, 1)    (−5, 1)',
  '(x − y) mod 6',
  '(2)   N = 4',
  'P   N = 2',
  'P² = (2)',
  'a² + 5b² = 2',
  'b = 0   ⇒   a² = 2',
  '[P]² = 1',
]
const dots = Array.from({ length: 77 }, (_, i) => {
  const a = (i % 11) - 5,
    b = Math.floor(i / 11) - 3
  return { a, b, x: 300 + 44 * a, y: 248 - 44 * b }
})
const tones = ['var(--mint)', 'var(--iris)', 'var(--sun)', 'var(--rose)', 'var(--sky)', '#ffd6ef']
const classOf = (a: number, b: number) =>
  [
    0,
    (a - b + 12) % 6,
    (a - b + 12) % 6,
    (Math.abs(a) % 2) + 2 * (Math.abs(b) % 2),
    Math.abs(a - b) % 2,
    (Math.abs(a) % 2) + 2 * (Math.abs(b) % 2),
    Math.abs(a - b) % 2,
    Math.abs(a - b) % 2,
  ][Math.min(frame.value, 7)]
const step = (a: number, b: number) => {
  const f = Math.floor(s.value)
  const old = [
    1,
    +((a - b) % 6 === 0),
    +((a - b) % 6 === 0),
    +(a % 2 === 0 && b % 2 === 0),
    +((a - b) % 2 === 0),
    +(a % 2 === 0 && b % 2 === 0),
    +((a - b) % 2 === 0),
    +(b === 0),
    0,
  ]
  return old[f] + ((old[f + 1] ?? 0) - old[f]) * reveal(s.value, f)
}
const labels = [
  '1 → θ → −5',
  '(1 + θ) · (a + bθ)',
  'N = 6',
  '(0,0)   (0,1)   (1,0)   (1,1)',
  '(0,0)   (1,1)',
  '2 · 2 = 4',
  'N(P) = 2',
  '1 < 2 < 4',
]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="49" class="large">{{ title[frame] }}</text>
    <g v-if="s < 8" :opacity="1 - reveal(s, 7.3, 0.4)">
      <path d="M54 248H546M300 90V409" class="line" opacity=".56" />
      <g v-for="({ a, b, x, y }, i) in dots" :key="i">
        <circle
          :cx="x"
          :cy="y"
          :r="4 + 7 * step(a, b)"
          :fill="tones[classOf(a, b)]"
          :opacity="frame === 2 || frame === 3 ? 1 : 0.23 + 0.77 * step(a, b)"
        />
      </g>
      <g :opacity="1 - reveal(s, 0)">
        <path d="M344 248Q346 203 300 204Q157 155 80 248" stroke="var(--sun)" stroke-width="4" />
        <text x="352" y="270" class="halo">1</text>
        <text x="288" y="180" class="halo">θ</text>
        <text x="80" y="276" class="halo">−5</text>
      </g>
      <path
        d="M300 248 344 204 124 160 80 204Z"
        fill="var(--sun)"
        fill-opacity=".23"
        stroke="var(--sun)"
        stroke-width="3"
        :opacity="reveal(s, 0) * (1 - reveal(s, 2))"
      />
      <g :opacity="reveal(s, 2) * (1 - reveal(s, 5))">
        <rect
          x="300"
          y="160"
          width="88"
          height="88"
          fill="var(--sky)"
          fill-opacity=".18"
          stroke="var(--sun)"
          stroke-width="3"
        />
        <path
          d="M300 248 344 204 388 248 344 292Z"
          fill="var(--mint)"
          fill-opacity=".5"
          stroke="var(--mint)"
          stroke-width="3"
          :opacity="reveal(s, 3) * (1 - reveal(s, 4))"
        />
      </g>
      <g :opacity="reveal(s, 5)">
        <rect x="65" y="226" width="470" height="44" rx="12" stroke="var(--sun)" stroke-width="2" />
        <text v-for="i in [0, 1, 2]" :key="i" :x="300 + 44 * i" y="301" class="sun halo">{{ i * i }}</text>
        <text x="300" y="167" class="halo">b ≠ 0 ⇒ 5b² ≥ 5</text>
      </g>
      <text x="300" y="454" class="mint">{{ labels[Math.min(frame, 7)] }}</text>
    </g>
    <g :opacity="reveal(s, 7.4, 0.52)">
      <path
        d="M162 173Q300 60 438 173l-21 -1m21 1 -4 -20M438 324Q300 437 162 324l21 1m-21 -1 4 20"
        stroke="var(--sun)"
        stroke-width="4"
      />
      <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + (160 + i * 280) + ' 248)'">
        <circle r="66" fill="#18334c" :stroke="i ? 'var(--iris)' : 'var(--mint)'" stroke-width="4" />
        <text class="large">{{ i ? '[P]' : '1' }}</text>
      </g>
      <text x="300" y="149" class="sun">× [P]</text>
      <text x="300" y="342" class="sun">× [P]</text>
      <text x="300" y="447" class="large">ℤ / 2ℤ</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
