<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ springs: 0, rhythm: 3, mix: 6 }[p.lesson] ?? 0))

const omega = Math.sqrt(3)
const pair = (time: number, mode: number) => {
  const a = Math.cos(time),
    b = Math.cos(time * omega)
  if (mode < 3) return [Math.min(1, Math.max(0, s.value)), 0]
  if (mode === 3) return [a, a]
  if (mode === 4 || mode === 5) return [b, -b]
  return [(a + b) / 2, (a - b) / 2]
}
const frame = computed(() => {
  const mode = Math.max(0, Math.round(s.value))
  const time = mode < 3 || mode === 6 ? 0 : p.reduced ? (mode === 8 ? 2.7 : 0) : p.time % 12
  const xs = pair(time, mode)
  return { mode, time, xs, positions: [190 + xs[0] * 50, 410 + xs[1] * 50] }
})
function spring(x: number, to: number) {
  return (
    'M' +
    x +
    ' 194L' +
    Array.from({ length: 18 }, (_, i) => x + ((to - x) * (i + 1)) / 19 + ',' + (194 + (i % 2 ? -12 : 12))).join(
      'L',
    ) +
    'L' +
    to +
    ' 194'
  )
}
function trace(mode: number, i: number) {
  return Array.from({ length: 181 }, (_, j) => {
    const t = j / 15
    const a = mode === 5 ? (i ? Math.cos(t * omega) : Math.cos(t)) : pair(t, mode)[i]
    return 54 + t * 41 + ',' + (366 - a * 54)
  }).join(' ')
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="46" class="sun">
      {{
        [
          'x = (0, 0)',
          'x = (1, 0)',
          'F = −Kx',
          'λ = 1',
          'λ = 3',
          'ω = 1, √3',
          '½(1, 1) + ½(1, −1)',
          'cos t  +  cos(√3 t)',
          'x₁(t)     x₂(t)',
        ][frame.mode]
      }}
    </text>
    <path d="M39 126V244H561V126" stroke="#6d8ba3" stroke-width="7" />
    <path v-for="x in [190, 410]" :key="x" :d="'M' + x + ' 102V264'" class="guide" />
    <path
      :d="spring(40, frame.positions[0] - 39) + spring(frame.positions[1] + 39, 560)"
      stroke="var(--pale)"
      stroke-width="3"
    />
    <path :d="spring(frame.positions[0] + 39, frame.positions[1] - 39)" stroke="var(--iris)" stroke-width="3.5" />
    <g v-for="(x, i) in frame.positions" :key="i" :transform="'translate(' + x + ' 194)'">
      <rect x="-39" y="-28" width="78" height="55" rx="8" :fill="i ? 'var(--sun)' : 'var(--mint)'" />
      <text class="dark">{{ i ? 'x₂' : 'x₁' }}</text>
      <circle
        v-for="k in [-1, 1]"
        :key="k"
        :cx="k * 23"
        cy="35"
        r="11"
        stroke="#9dbad1"
        stroke-width="4"
        fill="var(--ink)"
      />
      <text v-if="frame.mode > 0 && frame.mode < 3" y="-79" class="rose">{{ i ? '+1 →' : '← −2' }}</text>
    </g>
    <g v-if="frame.mode < 3 || frame.mode === 6">
      <text x="300" y="343" class="large mint">
        {{ frame.mode === 0 ? '0　　0' : frame.mode === 6 ? '½ + ½ = 1' : '−2 × 1 + 0 = −2' }}
      </text>
      <text x="300" y="410" class="sun">
        {{ frame.mode === 0 ? 'F = (0, 0)' : frame.mode === 6 ? '½ − ½ = 0' : '1 − 2 × 0 = 1' }}
      </text>
    </g>
    <g v-else>
      <path d="M54 366H546" class="guide" />
      <polyline
        v-for="i in [0, 1]"
        :key="i"
        :points="trace(frame.mode, i)"
        :stroke="i ? 'var(--sun)' : 'var(--mint)'"
        :stroke-width="i ? 3 : 5"
        :stroke-dasharray="i ? '6 6' : 'none'"
      />
      <line
        :x1="54 + 41 * frame.time"
        :x2="54 + 41 * frame.time"
        y1="294"
        y2="436"
        stroke="var(--pale)"
        stroke-width="1.5"
      />
      <text x="300" y="462" class="small">t = {{ frame.time.toFixed(1) }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
