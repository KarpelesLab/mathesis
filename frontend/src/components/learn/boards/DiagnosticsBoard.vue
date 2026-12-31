<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ bins: 0, stairs: 3, edges: 6 }[p.lesson] ?? 0))

const observations = [-1, 0, 0.5, 1, 3]
const x = (v: number) => 300 + 71 * v,
  y = (v: number) => 378 - 278 * v
const normal = (z: number) => {
  let sum = 0
  for (let i = 0; i < 140; i++) {
    const u = (z * (i + 0.5)) / 140
    sum += Math.exp(-0.5 * u * u)
  }
  return 0.5 + (z * sum) / (140 * Math.sqrt(2 * Math.PI))
}
const curve = Array.from({ length: 150 }, (_, i) => {
  const z = -3.4 + (6.8 * i) / 149
  return x(z) + ',' + y(normal(z))
}).join(' ')
const stair = 'M58 378' + observations.map((z, i) => 'H' + x(z) + 'V' + y((i + 1) / 5)).join('') + 'H542'
const tail = Array.from({ length: 140 }, (_, i) => {
  const v = (i * 7) / 139
  return 63 + 65 * v + ',' + (365 - 254 * Math.exp(-v / 2))
}).join(' ')
const scan = computed(() => (p.reduced ? 0.7 : -2 + ((p.time * 0.85) % 5.3)))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 1.5">
      <text x="300" y="54" class="sun">{{ s < 0.5 ? '30 ÷ 3 = 10' : '(+2)² + (−2)² + 0²' }}</text>
      <g v-for="(v, i) in [12, 8, 10]" :key="i" :transform="'translate(' + (137 + 163 * i) + ' 0)'">
        <rect x="-67" y="161" width="134" height="208" rx="15" class="guide" />
        <g
          v-for="k in Math.max(v, 10)"
          :key="k"
          :transform="'translate(' + (k % 2 ? 1 : -1) * 30 + ' ' + (344 - 40 * Math.floor((k - 1) / 2)) + ')'"
        >
          <rect
            x="-23"
            y="-15"
            width="46"
            height="30"
            rx="5"
            :fill="k <= v ? ['var(--sun)', 'var(--mint)', 'var(--iris)'][i] : 'none'"
            :stroke="k <= v ? 'none' : 'var(--rose)'"
            stroke-dasharray="5 4"
          />
          <path v-if="k <= v" d="M-13 -14L-13 14M13 -14L13 14" stroke="#17304470" stroke-width="2" />
        </g>
        <text y="414" class="large" :class="s > 0.5 && v !== 10 ? 'rose' : ''">
          {{ s < 0.5 ? v : ((v - 10) / 10) * (v - 10) }}
        </text>
      </g>
    </g>
    <g v-else-if="s < 2.5">
      <text x="300" y="54" class="sun">P(χ² ≥ 0.8) ≈ 67%</text>
      <polygon :points="'115,365 ' + tail.split(' ').slice(16).join(' ') + ' 518,365'" fill="#ffd18366" />
      <polyline :points="tail" stroke="var(--mint)" stroke-width="4" />
      <path d="M63 365H536M115 195V365" class="line" />
      <text x="115" y="400">0.8</text>
    </g>
    <g v-else>
      <text x="300" y="47" class="sun">
        {{
          s < 3.5
            ? 'z = (x − μ) / σ'
            : s < 4.5
              ? '1 / 5 = 20%'
              : s < 5.5
                ? 'D = 0.30'
                : s < 6.5
                  ? 'P(Z > 3) ≈ 0.00135'
                  : s < 7.5
                    ? '1 / F(1 − F)'
                    : 'KS ≈ 0.66   AD ≈ 0.26'
        }}
      </text>
      <path d="M57 86V378H545" class="line" />
      <g v-if="s > 6.5">
        <rect
          v-for="i in 35"
          :key="i"
          x="58"
          :y="100 + ((i - 1) * 278) / 35"
          width="483"
          height="8"
          fill="var(--rose)"
          :opacity="(0.032 / (((i - 0.5) / 35) * (1 - (i - 0.5) / 35))) * 0.24"
        />
      </g>
      <g :opacity="reveal(s, 3)">
        <polyline :points="curve" stroke="var(--mint)" stroke-width="3" />
        <path :d="stair" stroke="var(--sun)" stroke-width="3" />
        <line v-if="s < 4.5" :x1="x(scan)" :x2="x(scan)" y1="90" y2="378" stroke="var(--pale)" stroke-width="2" />
        <path v-if="s > 4.5 && s < 5.5" d="M298 239V322" stroke="var(--rose)" stroke-width="7" />
        <text v-for="a in [0, 0.5, 1]" :key="a" x="30" :y="y(a)" class="small">{{ a }}</text>
      </g>
      <g v-for="v in observations" :key="v">
        <circle
          :cx="x(v)"
          cy="378"
          :r="s > 5.5 && v === 3 ? 11 : 6"
          :fill="v === 3 && s > 5.5 ? 'var(--rose)' : 'var(--sun)'"
        />
        <text :x="x(v)" y="410" class="small">{{ v }}</text>
      </g>
      <text x="300" y="458" class="small">−1　　0　　0.5　　1　　3</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
