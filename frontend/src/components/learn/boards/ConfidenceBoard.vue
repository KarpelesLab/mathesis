<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ sample: 0, interval: 3, test: 6 }[p.lesson] ?? 0))

const tx = (v: number) => 78 + (v - 5) * 54
const runs = [8, 9, 10, 11, 12]
const trials = [9.6, 10.3, 11.4, 9.7, 10.6, 8.7, 10, 12.1, 10.5, 9.5]
const dist = computed(() => {
  const second = reveal(s.value, 7),
    df = 4 + 2.047244 * second,
    cut = 2.828427 - 1.096376 * second
  const x = (v: number) => 300 + 49 * v,
    y = (v: number) => 368 - 249 * (1 + (v * v) / df) ** (-(df + 1) / 2)
  function line(a: number, b: number) {
    return Array.from({ length: 120 }, (_, i) => {
      const u = a + ((b - a) * i) / 119
      return x(u) + ',' + y(u)
    }).join(' ')
  }
  return { cut, x, y, curve: line(-5, 5), tail: x(cut) + ',368 ' + line(cut, 5) + ' 545,368' }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 1.5">
      <text x="300" y="50" class="sun large">{{ s < 0.5 ? '8 s' : '10 − 8 = 2 s' }}</text>
      <g v-for="(v, j) in runs" :key="j" :transform="'translate(0 ' + (131 + 58 * j) + ')'">
        <rect x="64" y="-13" width="432" height="26" rx="9" fill="#274056" />
        <rect
          x="64"
          y="-13"
          :width="v * 35"
          height="26"
          rx="9"
          fill="var(--mint)"
          :opacity="!p.reduced && s < 0.5 && Math.floor(p.time) % 5 !== j ? 0.62 : 1"
        />
        <text x="534">{{ v }} s</text>
      </g>
      <path d="M344 92V413" stroke="var(--sun)" stroke-width="3" />
      <path d="M414 92V413" stroke="var(--iris)" stroke-width="3" :opacity="reveal(s, 0)" />
      <text x="344" y="441" class="sun">8</text>
      <text x="414" y="441" class="iris" :opacity="reveal(s, 0)">10</text>
    </g>
    <g v-else-if="s < 4.5">
      <text x="300" y="55" class="sun">
        {{ s < 2.5 ? '1.58 ÷ √5 ≈ 0.707' : s < 3.5 ? '2.776 × SE' : '[8.04, 11.96]' }}
      </text>
      <g
        v-for="(v, i) in [1.58, 0.707, 0.707 * (1 + 1.776 * reveal(s, 2))]"
        :key="i"
        :transform="'translate(0 ' + (134 + i * 98) + ')'"
      >
        <rect
          :x="tx(10 - v)"
          y="-14"
          :width="108 * v"
          height="28"
          rx="8"
          :fill="['var(--iris)', 'var(--mint)', 'var(--sun)'][i]"
        />
        <text :x="tx(10 - v) - 42" class="small">{{ (10 - v).toFixed(2) }}</text>
        <text :x="tx(10 + v) + 42" class="small">{{ (10 + v).toFixed(2) }}</text>
      </g>
      <line :x1="tx(8)" :x2="tx(8)" y1="92" y2="405" class="guide" />
      <line :x1="tx(10)" :x2="tx(10)" y1="92" y2="405" class="guide" />
      <text v-for="v in [6, 8, 10, 12]" :key="v" :x="tx(v)" y="431">{{ v }} s</text>
    </g>
    <g v-else-if="s < 5.5">
      <text x="300" y="44" class="mint">μ = 10 s</text>
      <line :x1="tx(10)" :x2="tx(10)" y1="78" y2="453" stroke="var(--pale)" stroke-width="2" />
      <g
        v-for="(m, i) in trials"
        :key="i"
        :transform="'translate(' + tx(m) + ' ' + (103 + i * 36) + ')'"
        :opacity="p.reduced || Math.floor(2 * p.time) % 10 === i ? 1 : 0.68"
      >
        <path d="M-79 0H79" :stroke="m > 12 ? 'var(--rose)' : 'var(--mint)'" stroke-width="8" />
        <circle r="5" fill="var(--ink)" />
      </g>
    </g>
    <g v-else>
      <text x="300" y="50" class="sun large">{{ s < 7.5 ? 't = 2.83' : 't ≈ 1.73' }}</text>
      <path d="M55 368H545" class="line" />
      <polygon :points="dist.tail" fill="var(--sun)" />
      <polygon
        :points="dist.tail"
        fill="var(--sun)"
        transform="translate(600 0) scale(-1 1)"
        :opacity="reveal(s, 6)"
      />
      <polyline :points="dist.curve" stroke="var(--mint)" stroke-width="3" />
      <g v-for="sign in [-1, 1]" :key="sign" :opacity="sign > 0 ? 1 : reveal(s, 6)">
        <line
          :x1="dist.x(sign * dist.cut)"
          :x2="dist.x(sign * dist.cut)"
          y1="210"
          y2="368"
          stroke="var(--sun)"
          stroke-width="2"
        />
        <text :x="dist.x(sign * dist.cut)" y="397">{{ (sign * dist.cut).toFixed(2) }}</text>
      </g>
      <text x="300" y="397">0</text>
      <text x="300" y="456" class="sun">{{ s < 6.5 ? 'μ₀ = 8 s' : s < 7.5 ? 'p ≈ 0.0474' : 'p ≈ 0.134' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
