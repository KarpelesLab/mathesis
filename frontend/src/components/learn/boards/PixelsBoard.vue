<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ light: 0, window: 3, detail: 6 }[p.lesson] ?? 0))

const rows = [1, 2, 3, 4, 4, 3],
  cols = [1, 2, 3, 4, 4, 3, 2, 1]
const lamps = rows.flatMap((a, i) =>
  cols.map((b, j) => ({ i, j, a, b, window: i >= 2 && i < 4 && j >= 3 && j < 5, glint: i === 0 && j === 7 })),
)
const strength = computed(() =>
  s.value < 0.5 ? 0 : s.value < 1.5 && !p.reduced ? Math.min(6, (Math.floor(p.time * 2) % 9) + 1) : 6,
)
// Residual A − U₂Σ₂V₂ᵀ for the full 6 × 8 example to three decimals.
// The repeated first seven columns are expressed in units of the top row.
const residual = [
  [-0.049, 0.051, 0.87],
  [0.005, -0.005, -0.09],
  [-0.0046, 0.005, 0.081],
  [-0.002, 0.002, 0.036],
  [0.01, -0.011, -0.18],
  [0.0076, -0.008, -0.135],
]
const spill = (i: number, j: number) =>
  j === 7 ? residual[i][2] : j === 3 || j === 4 ? residual[i][1] : cols[j] * residual[i][0]
const stencil = computed(() => s.value > 3.5 && s.value < 4.5)
const showError = computed(() => s.value > 7.5)
const light = (k: (typeof lamps)[number]) => {
  if (stencil.value) return k.window ? 2 : 0
  return k.a * k.b + (k.window ? 2 * reveal(s.value, 2) : 0) + (k.glint && s.value >= 5.5 && s.value < 6.5 ? 1 : 0)
}
const glow = (v: number) => 'hsl(' + (22 + v * 1.5) + ' 95% ' + (14 + v * 3.95) + '%)'
const highlight = computed(() => (s.value > 1.5 && s.value < 3.5) || (s.value > 4.5 && s.value < 5.5))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="lights">
        <stop stop-color="#fff9cf" stop-opacity=".64" />
        <stop offset="1" stop-color="#f5c366" stop-opacity="0" />
      </radialGradient>
    </defs>
    <text x="300" y="43" class="large">
      {{
        s < 0.5
          ? '8 × 6 = 48'
          : s < 1.5
            ? '1 ×   2 ×   3 × …'
            : s < 2.5
              ? '8 + 6 = 14'
              : s < 3.5
                ? '12 → 14'
                : s < 4.5
                  ? '+ 2'
                  : s < 5.5
                    ? '2 × 14 = 28'
                    : s < 6.5
                      ? '3 × 14 = 42'
                      : s < 7.5
                        ? '42 → 28'
                        : 'SVD'
      }}
    </text>
    <rect x="95" y="119" width="433" height="282" rx="22" fill="#071221" stroke="#34516a" stroke-width="4" />
    <g v-if="s < 5.5" :opacity="reveal(s, 0)">
      <text v-for="(c, j) in cols" :key="j" :x="129 + j * 52" y="92" class="sun">
        {{ stencil ? (j === 3 || j === 4 ? 2 : 0) : c }}
      </text>
      <text v-for="(r, i) in rows" :key="i" x="64" :y="150 + i * 44" class="mint">
        {{ stencil ? (i === 2 || i === 3 ? 1 : 0) : r }}
      </text>
    </g>
    <g v-for="(k, n) in lamps" :key="n" :transform="'translate(' + (129 + k.j * 52) + ' ' + (150 + k.i * 44) + ')'">
      <rect
        x="-23"
        y="-19"
        rx="6"
        width="46"
        height="38"
        :fill="showError ? 'var(--sky)' : k.i >= strength ? '#17293e' : glow(light(k) * (stencil ? 6 : 1))"
        :fill-opacity="showError ? 0.09 + Math.sqrt(Math.abs(spill(k.i, k.j))) * 0.93 : 1"
        :stroke="k.glint && s >= 5.5 ? 'var(--mint)' : k.window && s >= 2.5 && s < 5.5 ? 'var(--sun)' : 'none'"
        stroke-width="2"
      />
      <circle
        v-if="!showError && k.i < strength && light(k) > 0"
        r="21"
        fill="url(#lights)"
        :opacity="0.12 + 0.037 * light(k)"
      />
      <text
        v-if="s < 5.5 && k.i < strength"
        :class="(stencil && k.window) || light(k) > 8 ? 'dark small' : 'small'"
        :style="light(k) <= 8 && !stencil ? { fill: '#fff4de' } : {}"
      >
        {{ light(k) }}
      </text>
    </g>
    <g v-if="highlight">
      <path d="M285 106V213 M82 238H258" stroke="var(--mint)" stroke-width="3" stroke-dasharray="5 5" />
      <circle cx="285" cy="238" r="22" stroke="var(--mint)" stroke-width="4" />
    </g>
    <text x="300" y="447" :class="showError ? 'mint' : 'sun'">
      {{
        s < 0.5
          ? '6 × 8'
          : s < 2.5
            ? '3 × 4 = 12'
            : s < 3.5
              ? '12 + 2'
              : s < 4.5
                ? '1 × 2 = 2'
                : s < 5.5
                  ? '12 + 2 = 14'
                  : s < 6.5
                    ? '1 → 2'
                    : s < 7.5
                      ? '2 → 1'
                      : 'Σ Δ² ≈ 0.90'
      }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
