<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ gold: 0, basis: 3, area: 6 }[p.lesson] ?? 0)))
const phi = (1 + Math.sqrt(5)) / 2
const fold = computed(() => reveal(s.value, 5))
const centres = computed(() => reveal(s.value, 3) - reveal(s.value, 5) + reveal(s.value, 7))
const vertices = Array.from({ length: 49 }, (_, i) => [(i % 7) - 3, Math.floor(i / 7) - 3])
const P = (a: number, b: number) => {
  const q = fold.value
  return [
    300 + 145 * (a - 0.5) * (1 - q) + 75 * q * (a + Math.sqrt(5) * b - 0.5 * (1 + Math.sqrt(5))),
    250 - 145 * (b - 0.5) * (1 - q) - 75 * q * (a - Math.sqrt(5) * b - 0.5 * (1 - Math.sqrt(5))),
  ]
}
const cell = (u: number, v: number) => [P(0, 0), P(u, v), P(u, 1 + v), P(0, 1)].map((p) => p.join(',')).join(' ')
const labels = [
  'φ : 1',
  'φ² = φ + 1',
  'φ = (1 + √5) / 2',
  'a + bθ',
  'φ ↔ (½, ½)',
  '2φ − θ = 1',
  'θ ↦ ±√5',
  '(2√5)² = 20',
  '(√5)² = 5',
]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="golden" x2="1" y2="1">
        <stop stop-color="#ffe395" />
        <stop offset="1" stop-color="#db8a4f" />
      </linearGradient>
      <clipPath id="fieldPlane"><rect x="26" y="84" width="548" height="335" /></clipPath>
    </defs>
    <text x="300" y="45" class="large">{{ labels[Math.round(s)] }}</text>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.32, 0.35)" transform="translate(82 109)">
      <rect :width="270 * phi" height="270" rx="4" fill="url(#golden)" />
      <rect x="270" :width="270 * (phi - 1)" height="270" fill="var(--mint)" />

      <path d="M270 0V270" stroke="var(--ink)" stroke-width="3" />
      <text x="135" y="136" class="large dark">1 × 1</text>
      <text x="354" y="140" class="dark">φ − 1</text>
      <path d="M0 285v12H437v-12" class="line" />
      <text x="218" y="327" class="mint large">φ</text>
      <g :opacity="reveal(s, 0)">
        <path
          d="M270 166.87H437 M333.7 167V270 M270 206H334"
          stroke="var(--ink)"
          stroke-width="2"
          stroke-dasharray="4 6"
        />
        <text x="355" y="81" class="dark">1/φ</text>
      </g>
      <text x="135" y="214" class="dark" :opacity="reveal(s, 1)">φ² − φ = 1</text>
    </g>
    <g :opacity="reveal(s, 2.45, 0.4)">
      <g clip-path="url(#fieldPlane)">
        <g v-for="([a, b], i) in vertices" :key="i">
          <polyline
            :points="[P(a, b), P(a + 1, b), P(a + 1, b + 1)].map((v) => v.join(',')).join(' ')"
            stroke="#2a4d66"
            stroke-width="1.4"
          />
          <circle :cx="P(a, b)[0]" :cy="P(a, b)[1]" r="5" fill="var(--mint)" />
          <circle :cx="P(a + 0.5, b + 0.5)[0]" :cy="P(a + 0.5, b + 0.5)[1]" :r="6 * centres" fill="var(--sun)" />
        </g>
        <polygon :points="cell(1, 0)" stroke="var(--mint)" stroke-width="3" fill="var(--mint)" fill-opacity=".13" />
        <polygon
          :points="cell(0.5, 0.5)"
          stroke="var(--sun)"
          stroke-width="3"
          fill="var(--sun)"
          fill-opacity=".24"
          :opacity="reveal(s, 4) - reveal(s, 5) + reveal(s, 7)"
        />
        <text
          v-for="([a, b], i) in [
            [0, 0],
            [1, 0],
            [0, 1],
            [0.5, 0.5],
          ]"
          :key="i"
          :x="P(a, b)[0] + 17"
          :y="P(a, b)[1] - 18"
          class="halo"
          :opacity="i === 3 ? centres : 1"
        >
          {{ ['0', '1', 'θ', 'φ'][i] }}
        </text>
      </g>
      <text x="300" y="460" class="sun">
        {{ s < 5.5 ? 'θ = √5' : s < 6.5 ? '(1, 1)   (√5, −√5)' : s < 7.5 ? 'D = 20' : '20 / 2² = 5' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
