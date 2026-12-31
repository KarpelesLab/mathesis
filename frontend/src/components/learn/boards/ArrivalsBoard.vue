<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ counts: 0, wait: 3, detector: 6 }[p.lesson] ?? 0))

const bands = [1, 3, 0, 2, 4]
const times = [[0.47], [0.16, 0.36, 0.8], [], [0.43, 0.66], [0.1, 0.28, 0.48, 0.78]]
const probs = Array.from({ length: 8 }, (_, k) => (Math.exp(-2) * 2 ** k) / [1, 1, 2, 6, 24, 120, 720, 5040][k])
const h = computed(() => {
  const t = s.value,
    normal = t > 6.5,
    area = t >= 4.5
  const limit = normal ? 4 : 3,
    min = normal ? -4 : 0
  const x = (v: number) => 65 + ((v - min) / (limit - min)) * 470
  const y = (v: number) => 386 - (normal ? 275 * Math.exp((-v * v) / 2) : 265 * Math.exp(-2 * v))
  const cut = normal ? (t < 7.5 ? 1 : 2.326347874) : 1 + 0.497866 * reveal(t, 5)
  const curve = (a: number, b: number) =>
    Array.from({ length: 120 }, (_, i) => {
      const v = a + ((b - a) * i) / 119
      return x(v) + ',' + y(v)
    }).join(' ')
  const ta = normal || t > 5.5 ? cut : min,
    tb = normal || t > 5.5 ? limit : cut
  return {
    x,
    y,
    curve: curve(min, limit),
    cut,
    shade: x(ta) + ',386 ' + curve(ta, tb) + ' ' + x(tb) + ',386',
    normal,
    area,
    px: x(cut),
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 1" :opacity="1 - reveal(s, 0)">
      <circle
        v-for="i in 80"
        :key="i"
        :cx="43 + ((i * 67) % 512)"
        :cy="80 + ((i * i * 109) % 254)"
        :r="(i % 2) + 0.8"
        fill="#91b4df"
        opacity=".55"
      />
      <text x="300" y="50" class="sun large">10 / 5 min</text>
      <g v-for="(group, i) in times" :key="i" :transform="'translate(' + (56 + i * 98) + ' 0)'">
        <rect x="0" width="94" y="101" height="249" rx="8" fill="#74c7f912" stroke="#355d77" />
        <g v-for="(v, j) in group" :key="j" :transform="'translate(' + (15 + v * 56) + ' ' + (149 + j * 53) + ')'">
          <path d="M-14 19L24 -21L-9 22Z" fill="#ffd183a0" />
          <circle cx="-14" cy="19" r="5" class="sun" />
        </g>
        <text x="47" y="391" class="sun large">{{ bands[i] }}</text>
      </g>
      <path d="M52 360H543" class="line" />
      <circle :cx="p.reduced ? 538 : 52 + ((p.time * 75) % 490)" cy="360" r="6" class="mint" />
    </g>
    <g v-if="s > 0 && s < 3" :opacity="reveal(s, 0) * (1 - reveal(s, 2))">
      <text x="300" y="57" class="sun large">{{ s < 1.5 ? 'P(N = k)' : 'P(N = 0) ≈ 13.5%' }}</text>
      <g v-for="(a, k) in probs" :key="k" :transform="'translate(' + (76 + k * 64) + ' 0)'">
        <rect
          x="-23"
          :y="380 - 910 * a"
          width="46"
          :height="910 * a"
          rx="6"
          :fill="k ? 'var(--mint)' : 'var(--sun)'"
          :opacity="k ? 1 - 0.68 * reveal(s, 1) : 1"
        />
        <text y="410">{{ k }}</text>
        <text v-if="k < 6" :y="353 - 910 * a" class="small">{{ Math.round(a * 100) }}%</text>
      </g>
    </g>
    <g v-if="s > 2" :opacity="reveal(s, 2)">
      <text x="300" y="50" class="sun">
        {{
          s < 3.5
            ? '0 ↔ T > 1'
            : s < 4.5
              ? 'SF(t) = e⁻²ᵗ'
              : s < 5.5
                ? 'CDF(1) ≈ 86.5%'
                : s < 6.5
                  ? 'P(T > 1.50) ≈ 5%'
                  : s < 7.5
                    ? 'Z > 1'
                    : 'P(Z > 2.326) ≈ 1%'
        }}
      </text>
      <path d="M65 97V386H550" class="line" />
      <polygon v-if="h.area" :points="h.shade" fill="#ffd18388" />
      <polyline :points="h.curve" stroke="var(--mint)" stroke-width="4" />
      <line :x1="h.px" :x2="h.px" :y1="h.y(h.cut)" y2="386" stroke="var(--sun)" stroke-width="3" />
      <circle :cx="h.px" :cy="h.y(h.cut)" :r="p.reduced ? 6 : 6 + 1.5 * Math.sin(p.time * 2)" class="sun" />
      <text v-for="i in h.normal ? [-4, -2, 0, 2, 4] : [0, 1, 2, 3]" :key="i" :x="h.x(i)" y="410" class="small">
        {{ i }}
      </text>
      <text x="300" y="458" class="mint">{{ h.normal ? 'Z' : s < 4.5 ? 't (min)' : '2e⁻²ᵗ' }}</text>
      <g v-if="!h.area">
        <line :x1="65" :x2="h.px" :y1="h.y(1)" :y2="h.y(1)" class="guide" />
        <text :x="h.px + 65" :y="h.y(1) - 20">0.135</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
