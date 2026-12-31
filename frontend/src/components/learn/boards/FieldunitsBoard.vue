<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ turn: 0, stretch: 3, regulator: 6 }[p.lesson] ?? 0)))
const phi = (1 + Math.sqrt(5)) / 2
const a = computed(() => 90 * reveal(s.value, 0) + 270 * reveal(s.value, 1))
const stretch = computed(() => phi ** reveal(s.value, 3))
const levels = [-3, -2, -1, 0, 1, 2, 3]
const log = computed(() => reveal(s.value, 6))
const X = (k: number) => 55 + 113 * phi ** k + (300 + 74 * k - (55 + 113 * phi ** k)) * log.value
const labels = [
  '−1 × −1 = 1',
  '1 → i → −1 → −i',
  'a² + b² = 1',
  'φ(φ − 1) = 1',
  'N(φ) = −1',
  '± φᵏ',
  '× φ',
  '+ log φ',
  'R ≈ 0.48121',
]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="42" class="large">{{ labels[Math.round(s)] }}</text>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.26, 0.4)" transform="translate(300 252)">
      <path d="M-242 0H242" class="line" />
      <g :opacity="1 - reveal(s, 0)">
        <path d="M137 0A137 137 0 0 0 -137 0l10 -19m-10 19 -10 -19" stroke="var(--sun)" stroke-width="4" />
        <path d="M-137 0A137 137 0 0 0 137 0l10 19m-10 -19 -10 19" stroke="var(--mint)" stroke-width="4" />
      </g>
      <g :opacity="reveal(s, 0)">
        <path d="M0 -179V178" class="line" />
        <circle r="137" stroke="var(--sky)" stroke-width="3" stroke-dasharray="6 6" />
        <text y="-174">i</text>
        <text y="177">−i</text>
        <g :transform="'rotate(' + -a + ')'">
          <path d="M0 0H137" stroke="var(--sun)" stroke-width="5" />
          <circle cx="137" r="16" fill="var(--sun)" />
        </g>
      </g>
      <g v-for="i in [0, 1, 2, 3]" :key="i" :opacity="i % 2 ? reveal(s, 0) : 1">
        <circle :transform="'rotate(' + 90 * i + ')'" cx="137" r="10" fill="var(--mint)" />
      </g>
      <text x="175">1</text>
      <text x="-175">−1</text>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.44, 0.4) * (1 - reveal(s, 5.33, 0.33))">
      <g transform="translate(300 236)" :opacity="1 - reveal(s, 4, 0.55)">
        <rect x="-114" y="-114" width="228" height="228" class="guide" />
        <g :transform="'scale(' + stretch + ' ' + 1 / stretch + ')'">
          <rect
            x="-114"
            y="-114"
            width="228"
            height="228"
            fill="var(--mint)"
            fill-opacity=".12"
            stroke="var(--mint)"
            stroke-width="2"
          />
          <path
            v-for="i in [-1, 0, 1]"
            :key="i"
            :d="'M-114 ' + 57 * i + 'h228M' + 57 * i + ' -114v228'"
            stroke="var(--mint)"
            stroke-width="1.5"
          />
          <circle cx="69" :cy="-69 + 138 * reveal(s, 3)" r="10" fill="var(--sun)" />
        </g>
        <text y="179" class="mint">{{ s < 3.5 ? 'φ² − φ = 1' : '× φ      × (−1/φ)' }}</text>
      </g>
      <g :opacity="reveal(s, 4.37, 0.55)">
        <g v-for="k in levels" :key="k">
          <circle :cx="X(k)" cy="179" r="8" fill="var(--mint)" />
          <circle :cx="600 - X(k)" cy="317" r="8" fill="var(--rose)" />
        </g>
        <path d="M55 179H557M43 317H545" class="line" />
        <text x="300" y="125" class="mint">+ φᵏ</text>
        <text x="300" y="372" class="rose">− φᵏ</text>
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.45, 0.4)">
      <path d="M39 271H562" class="line" />
      <g v-for="k in levels" :key="k" :transform="'translate(' + X(k) + ' 271)'">
        <path d="M0 -20v40" stroke="var(--mint)" stroke-width="4" />
        <text :y="k % 2 === 0 ? 52 : 92" class="mint">
          {{ ['φ⁻³', 'φ⁻²', 'φ⁻¹', '1', 'φ', 'φ²', 'φ³'][k + 3] }}
        </text>
        <text :opacity="log" y="-89" class="sun">{{ k }}</text>
        <path
          v-if="k < 3"
          :d="'M0 -43q' + (X(k + 1) - X(k)) / 2 + ' -38 ' + (X(k + 1) - X(k)) + ' 0'"
          stroke="var(--sun)"
          stroke-width="2.7"
        />
      </g>
      <text x="300" y="443" :opacity="log">log |φᵏ| = k R</text>
      <g :opacity="reveal(s, 7)">
        <path d="M300 139v-18H374v18" stroke="var(--iris)" stroke-width="4" />
        <text x="337" y="95" class="iris">R</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
