<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ rim: 0, fraction: 3, identity: 6 }[p.lesson] ?? 0))

const turn = computed(() =>
  s.value < 0.95 ? reveal(s.value, 0) : s.value < 1.5 && !p.reduced ? 0.5 - 0.5 * Math.cos(p.time * 1.25) : 1,
)
const start = 94,
  radius = 63,
  circumference = radius * Math.PI * 2
const progress = computed(() => turn.value * circumference)
const tick = (value: number) => 79 - 66 * Math.log10(Math.abs(Math.PI - value))
const angles = computed(() => Math.max(1, 1 + 3 * reveal(s.value, 6)))
const direction = computed(() => angles.value * Math.atan(0.2) - Math.atan(1 / 239) * reveal(s.value, 7))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="rimShade">
        <stop stop-color="#70c7fc" stop-opacity=".25" />
        <stop offset="1" stop-color="#57ebcc" stop-opacity=".1" />
      </linearGradient>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.4, 0.6)">
      <path d="M22 276 H575" class="line" />
      <path :d="'M94 276h' + progress" stroke="var(--sun)" stroke-width="6" />
      <g :transform="'translate(' + (start + progress) + ' 213) rotate(' + turn * 360 + ')'">
        <circle r="63" fill="url(#rimShade)" stroke="var(--mint)" stroke-width="3" />
        <circle
          r="63"
          stroke="var(--sun)"
          :transform="'rotate(' + (90 - turn * 360) + ')'"
          :stroke-dasharray="progress + ' 400'"
          stroke-width="4"
        />
        <path d="M0 -63V63" stroke="var(--mint)" stroke-width="2" />
        <circle r="4" class="mint" />
        <circle cy="63" r="7" class="sun" />
      </g>
      <text x="300" y="70" class="large">{{ s < 0.5 ? 'd = 1' : 'C = π × 1' }}</text>
      <g v-for="i in [0, 1, 2, 3]" :key="i">
        <path :d="'M' + (94 + 126 * i) + ' 273v18'" class="line" />
        <text :x="94 + 126 * i" y="317">{{ i }}</text>
      </g>
      <g :opacity="reveal(s, 1)">
        <path d="M472 293 100 395H497L490 293" fill="var(--mint)" fill-opacity=".11" />
        <path d="M100 395H490" stroke="var(--sun)" stroke-width="5" />
        <text x="300" y="437" class="sun">0.14159…</text>
      </g>
    </g>
    <g v-else-if="s < 6">
      <text x="300" y="61" class="large sun">
        {{ s < 3.5 ? '22 / 7' : s < 4.5 ? '|π − p/q|' : 'π − 355/113 < 0' }}
      </text>
      <g v-if="s < 3.5">
        <path d="M68 245 H530" class="line" />
        <path
          v-for="n in 23"
          :key="n"
          :d="'M' + (47 + n * 21) + ' 245v' + ((n - 1) % 7 ? 15 : 32)"
          stroke="var(--mint)"
          stroke-width="3"
        />
        <text v-for="n in [0, 1, 2, 3]" :key="n" :x="68 + n * 147" y="307">{{ n }}</text>
        <path d="M68 227 H529.814" stroke="var(--sun)" stroke-width="7" />
        <text x="513" y="192" class="sun">π</text>
        <text x="300" y="388" class="mint">21 × 1/7 + 1/7</text>
      </g>
      <g v-else>
        <g v-for="i in 8" :key="i">
          <path :d="'M' + (13 + i * 66) + ' 146V333'" class="guide" />
          <text :x="13 + i * 66" y="358" class="small">10{{ i === 1 ? '' : '⁻' }}{{ '⁰¹²³⁴⁵⁶⁷'[i - 1] }}</text>
        </g>
        <g v-for="(v, i) in [3, 22 / 7, 355 / 113]" :key="i" :transform="'translate(0 ' + (150 + i * 78) + ')'">
          <path :d="'M79 0H' + tick(v)" stroke="var(--mint)" stroke-width="5" />
          <circle :cx="tick(v)" r="7" class="sun" />
          <text :x="tick(v)" y="-24" class="halo">{{ ['3', '22 / 7', '355 / 113'][i] }}</text>
        </g>
        <text x="300" y="434" class="rose" :opacity="reveal(s, 4)">−0.0000002667…</text>
      </g>
    </g>
    <g v-else>
      <text x="300" y="48" class="large">
        {{ s < 6.5 ? 'tan a = 1/5' : s < 7.5 ? '(5 + i)⁴ = 476 + 480i' : 'tan(4a − π/4) = 1/239' }}
      </text>
      <g transform="translate(92 383)">
        <path d="M0 0 H408 M0 0 L300 -300" class="guide" />
        <path d="M0 0H350V-70Z" stroke="var(--mint)" fill="var(--mint)" fill-opacity=".1" stroke-width="3" />
        <text x="175" y="29">5</text>
        <text x="374" y="-35">1</text>
        <path
          v-for="i in 4"
          :key="i"
          :transform="'rotate(' + ((-Math.atan(0.2) * 180) / Math.PI) * (i - 1) + ')'"
          :opacity="i === 1 ? 1 : reveal(angles, i - 1)"
          d="M0 0 347 -69"
          stroke="var(--mint)"
          stroke-width="2"
        />
        <g :transform="'rotate(' + (-direction * 180) / Math.PI + ')'">
          <path d="M0 0 H354" stroke="var(--sun)" stroke-width="5" />
          <circle cx="354" r="7" class="sun" />
        </g>
        <g :opacity="reveal(s, 6)">
          <circle cx="408" cy="-242" r="64" fill="#183549" stroke="var(--muted)" />
          <path d="M368 -280 V-201 M368 -225H460" class="guide" />
          <path d="M368 -225 457 -262.24" stroke="var(--rose)" stroke-width="3" />
          <path d="M368 -225H457" stroke="var(--sun)" stroke-width="3" />
          <text x="406" y="-153" class="small">×100</text>
        </g>
      </g>
      <text x="300" y="454" class="sun">
        {{ s < 6.5 ? 'a ≈ 11.31°' : s < 7.5 ? '4a ≈ 45.24°' : '4a − arctan(1/239) = 45°' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
