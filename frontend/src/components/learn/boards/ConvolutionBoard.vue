<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ pulse: 0, overlap: 3, frequency: 6 }[p.lesson] ?? 0))

const x = (k: number) => 117 + 122 * k
const response = [1, 0.5]
const y = [1, 2.5, 2, 0.5]
const inputs = [1, 2, 1]
const orbit = computed(() => reveal(s.value, 5) * (1 - reveal(s.value, 6)))
const points = computed(() =>
  y.map((v, k) => {
    const a = (k * Math.PI) / 2,
      t = orbit.value
    return {
      x: x(k) * (1 - t) + t * (300 + 145 * Math.sin(a)),
      y: 382 * (1 - t) + t * (242 - 145 * Math.cos(a)),
      v,
    }
  }),
)
const vectors = [
  [1, 0, 'var(--mint)'],
  [1, -0.5, 'var(--sun)'],
  [0, -2, 'var(--iris)'],
  [-1, -2, 'var(--rose)'],
] as const
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="42" class="large">
      {{
        s < 0.5
          ? 'x = (1, 0, 0)'
          : s < 2.5
            ? 'h = (1, ½)'
            : s < 5.5
              ? 'x ∗ h'
              : s < 6.5
                ? 'N = 4'
                : s < 7.5
                  ? '−2i × (1 − i/2)'
                  : 'FFT⁻¹'
      }}
    </text>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5)">
      <g v-for="n in 4" :key="n" :opacity="n < 4 ? 1 : reveal(s, 1)">
        <rect
          :x="x(n - 1) - 54"
          y="79"
          width="108"
          height="249"
          rx="14"
          stroke="#29435a"
          :fill="n === 2 || n === 3 ? 'var(--sun)' : 'var(--sky)'"
          :fill-opacity="n === 2 || n === 3 ? 0.04 + 0.1 * reveal(s, 3) : 0.04"
        />
        <text :x="x(n - 1)" y="104" class="small">t{{ '₀₁₂₃'[n - 1] }}</text>
      </g>
      <g v-for="(strength, k) in inputs" :key="k" :opacity="k === 0 ? 1 : reveal(s, 2 + (k - 1) * 0.4, 0.6)">
        <g v-for="(amp, j) in response" :key="j" :opacity="j === 0 ? 1 : reveal(s, 0)">
          <path
            v-if="j"
            :d="'M' + x(k) + ' ' + (156 + 67 * k) + 'q61 -44 122 0'"
            stroke="var(--sun)"
            stroke-width="2"
            stroke-dasharray="6 6"
            :stroke-dashoffset="p.reduced ? 0 : -p.time * 18"
          />
          <circle
            :cx="x(k + j)"
            :cy="156 + 67 * k"
            :r="16 + 6 * amp * strength"
            :fill="j ? 'var(--sun)' : 'var(--mint)'"
          />
          <text :x="x(k + j)" :y="156 + 67 * k" class="dark">
            {{ strength * amp === 0.5 ? '½' : strength * amp }}
          </text>
        </g>
      </g>
    </g>
    <g v-if="s >= 5 && s <= 7" :opacity="orbit">
      <circle cx="300" cy="242" r="145" class="line" />
      <text x="300" y="215" class="mint">(1, 2, 1, 0)</text>
      <text x="300" y="266" class="sun">(1, ½, 0, 0)</text>
    </g>
    <g
      v-for="(pt, i) in points"
      :key="i"
      :transform="'translate(' + pt.x + ' ' + pt.y + ')'"
      :opacity="
        s < 2.5
          ? reveal(s, 1.1, 0.9)
          : s < 6.5
            ? reveal(s, 3.1 + i * 0.23, 0.6)
            : s < 7.5
              ? 1 - reveal(s, 6, 0.5)
              : reveal(s, 7)
      "
    >
      <circle r="27" fill="#1d4056" stroke="var(--mint)" stroke-width="2" />
      <text>{{ s < 2.5 ? [1, '½', 0, 0][i] : pt.v }}</text>
    </g>
    <g v-if="s >= 6.5 && s < 8" :opacity="1 - reveal(s, 7)">
      <path d="M116 188H484 M300 80V388" class="line" />
      <g v-for="([a, b, color], i) in vectors" :key="i">
        <path :d="'M300 188L' + (300 + a * 78) + ' ' + (188 - b * 78)" :stroke="color" stroke-width="4" />
        <circle :cx="300 + a * 78" :cy="188 - b * 78" r="7" :fill="color" />
      </g>
      <path d="M378 188V227 M222 344H300" class="guide" />
      <text x="402" y="158" class="mint">1</text>
      <text x="439" y="251" class="sun">1 − i/2</text>
      <text x="348" y="357" class="iris">−2i</text>
      <text x="154" y="357" class="rose">−1 − 2i</text>
    </g>
    <g v-if="s >= 7.5" :opacity="reveal(s, 7)">
      <text x="300" y="106" class="iris">(6, −1 − 2i, 0, −1 + 2i)</text>
      <rect
        v-for="(v, i) in y"
        :key="i"
        :x="x(i) - 27"
        :y="339 - v * 78"
        width="54"
        :height="v * 78"
        rx="9"
        fill="var(--mint)"
      />
    </g>
    <text x="300" y="452" class="mint">
      {{
        s < 2.5
          ? '1 → ½'
          : s < 5.5
            ? '1 + ½ + 2 + 1 + 1 + ½ = 6'
            : s < 6.5
              ? '3 + 2 − 1 = 4'
              : s < 7.5
                ? 'X₁ H₁ = Y₁'
                : '1 + 2.5 + 2 + 0.5 = 6'
      }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
