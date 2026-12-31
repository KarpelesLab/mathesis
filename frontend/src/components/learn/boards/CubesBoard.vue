<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ blocks: 0, trade: 3, rank: 6 }[p.lesson] ?? 0))

const blocks = [0, 1].flatMap((z) => [0, 1].flatMap((y) => [0, 1].map((x) => ({ x, y, z }))))
const ratio = computed(() => reveal(s.value, 2))
const chart = computed(() =>
  s.value < 5.5
    ? {
        cx: -496,
        cy: 247,
        unit: 23,
        scale: 1.2,
        min: Math.cbrt(432 * 81),
        max: 40,
        f: (x: number) => x ** 3 - 432 * 81,
      }
    : { cx: 229, cy: 239, unit: 116, scale: 54, min: Math.SQRT2, max: 2.55, f: (x: number) => x ** 3 - 2 * x },
)
function segment(a: number, b: number) {
  const c = chart.value
  return Array.from({ length: 201 }, (_, i) => {
    const x = a + ((b - a) * (1 - Math.cos((i * Math.PI) / 200))) / 2
    return c.cx + x * c.unit + ',' + -Math.sqrt(Math.max(0, c.f(x))) * c.scale
  }).join(' ')
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.5">
      <g
        v-for="({ x, y, z }, i) of [...blocks, { x: 0, y: 0, z: 0 }]"
        :transform="
          'translate(' +
          (i === 8 ? 455 : 208 + 62 * (x - y)) +
          ' ' +
          (i === 8 ? 231 : 229 + 32 * (x + y) - 69 * z - 20 * z * (1 - reveal(s, 0))) +
          ')'
        "
        stroke="var(--ink)"
        stroke-width="3"
      >
        <path d="M0 -64L62 -32L0 0L-62 -32Z" :fill="i === 8 ? 'var(--sun)' : 'var(--mint)'" />
        <path d="M-62 -32L0 0V69L-62 37Z" :fill="i === 8 ? '#ba6c41' : '#226e86'" />
        <path d="M62 -32L0 0V69L62 37Z" :fill="i === 8 ? '#eda55d' : '#35b4aa'" />
      </g>
      <text x="300" y="424" class="large sun">
        {{ s < 0.5 ? '4 + 4 + 1' : s < 1.5 ? '2³ + 1³ = 9' : 'a³ + b³ = 9' }}
      </text>
    </g>
    <g v-else>
      <path :d="'M38 ' + chart.cy + 'H562'" class="line" />
      <path v-if="s > 5.5" d="M229 61V419" class="line" />
      <g
        v-for="k in [1, -1]"
        :transform="'translate(0 ' + chart.cy + ') scale(1 ' + k + ')'"
        stroke="var(--mint)"
        stroke-width="4"
        :opacity="s < 5.5 ? reveal(s, 4) : 1"
      >
        <polyline :points="segment(chart.min, chart.max)" />
        <polyline v-if="s > 5.5" :points="segment(-Math.SQRT2, 0)" />
      </g>
      <g v-if="s < 5.5">
        <path d="M332 85V408" class="guide" />
        <g
          v-for="k in [1, -1]"
          :transform="'translate(' + (110 + 222 * ratio) + ' ' + (247 + k * (129.6 * reveal(s, 3))) + ')'"
        >
          <circle r="9" :fill="k === 1 ? 'var(--sun)' : 'var(--rose)'" />
          <text :y="k * 35" :class="k === 1 ? 'sun halo' : 'rose halo'">
            {{ k === 1 ? '(1, 2)' : '(2, 1)' }} → (36, {{ s < 3.5 ? '?' : -108 * k }})
          </text>
        </g>
        <text x="300" y="459" class="large">X = 108 / 3</text>
      </g>
      <g v-else>
        <circle cx="229" cy="239" r="9" fill="var(--sun)" />
        <text x="252" y="278" class="halo">(0,0)</text>
        <g :opacity="reveal(s, 6)">
          <path d="M229 401L543 35" stroke="var(--iris)" stroke-width="2.5" />
          <circle cx="461" cy="131" r="7" fill="var(--sun)" />
          <text x="429" y="104" class="halo">P</text>
          <path d="M490 97.25V380.75" class="guide" />
          <circle cx="490" cy="380.75" r="7" fill="var(--rose)" />
          <text x="451" y="394" class="rose halo">2P</text>
        </g>
        <text x="300" y="459" class="large">{{ s > 7.5 ? '1 ≤ r ≤ 1' : 'y² = x³ − 2x' }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
