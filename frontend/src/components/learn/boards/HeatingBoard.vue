<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ neighbours: 0, source: 3, cooling: 6 }[p.lesson] ?? 0))

const t = computed(() => (p.reduced ? 0.5 : (p.time % 3) / 2))
const colours = (n: number) => 'rgb(' + [21 + 229 * n, 49 + 120 * n, 80 - 2 * n].join(',') + ')'
const tiles = computed(() => {
  const v = s.value
  if (v < 2.5) return [5 * reveal(v, 1), 12, 8, 0]
  if (v < 5.5) return [7, 2, 2, 1]
  return [1, -1, -1, 1].map((k) => Math.exp(-2 * t.value) + 0.72 * k * Math.exp(-6 * t.value))
})
const n = 20
const phase = (k: number, i: number) => Math.sin((Math.PI * k * (i + 1)) / (n + 1))
// Show a longer time interval on the larger plate, including in the clock label.
const plateTime = computed(() => 5 * t.value)
const factor = (k: number) => Math.exp(-8 * Math.sin((Math.PI * k) / (2 * (n + 1))) ** 2 * plateTime.value)
const field = computed(() =>
  Array.from({ length: n * n }, (_, i) => {
    const a = i % n,
      b = Math.floor(i / n)
    return colours(
      Math.max(
        0,
        Math.min(1, 0.8 * phase(1, a) * phase(1, b) * factor(1) + 0.3 * phase(7, a) * phase(7, b) * factor(7)),
      ),
    )
  }),
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <rect x="96" y="36" width="408" height="386" rx="32" fill="#13345a" stroke="var(--sky)" stroke-width="3" />
    <g v-if="s < 5.5 || (s >= 6.5 && s < 7.5)">
      <text v-for="a of [0, 90, 180, 270]" :transform="'rotate(' + a + ' 300 229) translate(300 55)'">0</text>
      <g
        v-for="(v, i) of tiles"
        :transform="'translate(' + (223 + 154 * (i % 2)) + ' ' + (152 + 154 * Math.floor(i / 2)) + ')'"
      >
        <rect
          x="-74"
          y="-74"
          width="148"
          height="148"
          rx="10"
          :fill="colours(v / (s < 2.5 ? 13 : s < 5.5 ? 8 : 1.75))"
          :stroke="i === 0 ? 'var(--sun)' : 'none'"
          stroke-width="3"
        />
        <text class="large halo">
          {{
            s < 2.5
              ? i === 0 && s < 1.5
                ? '?'
                : Math.round(v)
              : s < 3.5
                ? 'abcd'[i]
                : s < 4.5
                  ? [4, -1, -1, 0][i]
                  : s < 5.5
                    ? v + '/24'
                    : v.toFixed(2)
          }}
        </text>
      </g>
      <g
        v-if="s >= 1.5 && s < 2.5"
        stroke="var(--mint)"
        stroke-width="4"
        :stroke-dashoffset="-p.time * 30"
        stroke-dasharray="8 10"
      >
        <path d="M223 255V182M316 152H255M192 152H121M223 120V71" />
      </g>
      <path
        v-if="s > 2.5 && s < 5.5"
        d="M193 100l10 -8l10 8l10 -8l10 8l10 -8l10 8"
        stroke="var(--sun)"
        stroke-width="6"
      />
    </g>
    <g v-else-if="s < 6.5">
      <g v-for="j of [0, 1]" :transform="'translate(' + (209 + 180 * j) + ' 205)'">
        <rect
          v-for="i of [0, 1, 2, 3]"
          :x="(i % 2) * 76 - 75"
          :y="Math.floor(i / 2) * 76 - 75"
          width="72"
          height="72"
          rx="7"
          :fill="j && (i === 1 || i === 2) ? 'var(--sky)' : 'var(--sun)'"
        />
        <text y="108" class="large">μ = {{ j ? 6 : 2 }}</text>
      </g>
    </g>
    <g v-else>
      <rect
        v-for="(fill, i) in field"
        :x="120 + (i % n) * 18"
        :y="49 + Math.floor(i / n) * 18"
        width="17.5"
        height="17.5"
        :fill="fill"
      />
    </g>
    <text y="459" x="300" class="sun">
      {{
        s < 1.5
          ? '(0 + 12 + 8 + 0) / 4'
          : s < 2.5
            ? '4 × 5 = 20'
            : s < 4.5
              ? '4a − b − c = 1'
              : s < 5.5
                ? '(28 − 2 − 2) / 24 = 1'
                : s < 6.5
                  ? 'e⁻²ᵗ　　e⁻⁶ᵗ'
                  : 't = ' + (s < 7.5 ? t : plateTime).toFixed(2)
      }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
