<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ ruler: 0, residual: 3, logs: 6 }[p.lesson] ?? 0))

const zoom = computed(() => reveal(s.value, 0))
const gap = computed(() => 0.4 + 33.6 * zoom.value)
const u = computed(() => (p.reduced || s.value < 4.5 ? 0.01 : 0.015 + 0.005 * Math.sin(p.time * 1.9)))
const delta = (x: number) => x - Math.log1p(x)
const magnification = computed(() => 1 + 42 * reveal(s.value, 3))
const data = computed(() =>
  Array.from({ length: 101 }, (_, i) => {
    const x = i * 0.00024
    return 83 + 18000 * x + ',' + (386 - 12900 * x + delta(x) * 12900 * magnification.value)
  }).join(' '),
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.5">
      <text x="300" y="68" class="large">1.000 m　 1.001 m</text>
      <g v-for="(h, i) of [172, 259]">
        <rect :y="h" :x="52" :width="292 + i * gap" height="43" :fill="i ? 'var(--sun)' : 'var(--mint)'" rx="6" />
        <path :d="'M' + (344 + i * gap) + ' ' + (h + 43) + 'V380'" class="guide" />
      </g>
      <path d="M46 380H554" class="line" />
      <path
        v-for="j in 13"
        :d="'M' + (344 + gap * (j - 7)) + ' 380v' + (j === 7 ? 23 : 12)"
        stroke="var(--pale)"
        stroke-width="2"
      />
      <path :opacity="zoom" :d="'M344 351h' + gap" stroke="var(--rose)" stroke-width="5" />
      <text x="300" y="443" class="sun">{{ s < 0.5 ? '1 m' : s < 1.5 ? '1.00 − 1.00 = 0' : 'Δ = 1 mm' }}</text>
    </g>
    <g v-else-if="s < 5.5">
      <path d="M83 53V386H545" class="guide" />
      <path d="M83 386L515 76.4" stroke="var(--sky)" stroke-width="4" />
      <polyline :points="data" stroke="var(--mint)" stroke-width="4" />
      <g :transform="'translate(' + (83 + 18000 * u) + ' ' + (386 - 12900 * u) + ')'">
        <path :d="'M0 0V' + delta(u) * 12900 * magnification" stroke="var(--sun)" stroke-width="6" />
        <circle r="6" fill="var(--sky)" />
      </g>
      <text x="300" y="41" class="sun">{{ s > 3 ? 'Δ × ' + Math.round(magnification) : 'ln(1+x)' }}</text>
      <text x="300" y="447">x = {{ u.toFixed(4) }}　Δ = −{{ delta(u).toFixed(6) }}</text>
    </g>
    <g v-else>
      <path d="M46 394H554" class="guide" />
      <g v-for="(a, i) in [1, Math.exp(-1)]" :transform="'translate(' + (112 + 144 * i) + ' 394)'">
        <rect
          x="-45"
          :y="-239 * a"
          width="90"
          :height="239 * a"
          :fill="i ? 'var(--sun)' : 'var(--mint)'"
          fill-opacity=".82"
          rx="4"
        />
        <text y="32">{{ i ? 'e⁹⁹⁹' : 'e¹⁰⁰⁰' }}</text>
      </g>
      <g :opacity="reveal(s, 6)">
        <rect x="392" y="155" width="90" height="239" fill="var(--mint)" />
        <rect
          x="392"
          :y="67 + 88 * reveal(s, 7)"
          width="90"
          height="88"
          :fill="s > 7.5 ? 'var(--ink)' : 'var(--sun)'"
          stroke-dasharray="5 6"
          stroke="var(--sun)"
        />
        <text x="437" y="426">{{ s > 7.5 ? '1 − e⁻¹' : '1 + e⁻¹' }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
