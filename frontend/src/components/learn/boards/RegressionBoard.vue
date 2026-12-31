<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ paired: 0, line: 3, stops: 6 }[p.lesson] ?? 0))

const x = (i: number) => 57 + i * 98,
  y = (m: number) => 386 - 21 * m
const observations = [4, 8, 8, 12]
const f = computed(() => {
  const t = s.value,
    split = reveal(t, 6),
    color = reveal(t, 5),
    wave = p.reduced ? 2.4 : 2 + 0.95 * Math.sin(p.time * 1.1)
  const a = wave * reveal(t, 3) * (1 - reveal(t, 4)) + 2.4 * reveal(t, 4) - 0.4 * split
  const fit = (n: number, h: number) => 8 + a * (n - 2.5) + (h * 2 - 1) * split
  const error = observations.reduce((r, v, i) => r + (v - fit(i + 1, i % 2)) ** 2, 0)
  return { a, fit, split, error, color, areas: reveal(t, 0) * (1 - reveal(t, 2)), lines: reveal(t, 2) }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="40" class="sun">
      {{
        s < 0.5
          ? 'km   →   min'
          : s < 1.5
            ? '(2.5 km, 8 min)'
            : s < 2.5
              ? 'r ≈ 0.949'
              : s < 6.5
                ? 'ŷ = ' + (8 - 2.5 * f.a).toFixed(1) + ' + ' + f.a.toFixed(1) + ' x'
                : s < 7.5
                  ? 'Δt = 2 min'
                  : 'ŷ = 2 + 2x + 2z'
      }}
    </text>
    <path d="M57 72V386H555" class="line" />
    <text x="51" y="45" class="small">min</text>
    <text x="544" y="411" class="small">km</text>
    <g v-for="n in [4, 8, 12]" :key="n">
      <text x="33" :y="y(n)" class="small">{{ n }}</text>
      <line :x1="57" :x2="540" :y1="y(n)" :y2="y(n)" class="guide" />
    </g>
    <g :opacity="f.areas">
      <line :x1="x(2.5)" :x2="x(2.5)" y1="74" y2="386" stroke="var(--iris)" stroke-width="2" />
      <line x1="57" x2="537" :y1="y(8)" :y2="y(8)" stroke="var(--iris)" stroke-width="2" />
      <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + x(1 + 1.5 * i) + ' ' + y(8 + 4 * i) + ')'">
        <rect width="147" height="84" fill="#7ce5d539" stroke="var(--mint)" />
        <text x="74" y="42" class="mint">+6</text>
      </g>
    </g>
    <line
      v-for="i in [0, 1]"
      :key="i"
      :x1="x(0.6)"
      :x2="x(4.4)"
      :y1="y(f.fit(0.6, i))"
      :y2="y(f.fit(4.4, i))"
      :opacity="i ? f.split : f.lines"
      :stroke="i ? 'var(--sun)' : 'var(--mint)'"
      stroke-width="3"
    />
    <g v-for="(v, j) in observations" :key="j">
      <text :x="x(j + 1)" y="408" class="small">{{ j + 1 }}</text>
      <line
        :x1="x(j + 1)"
        :x2="x(j + 1)"
        :y1="y(v)"
        :y2="y(f.fit(j + 1, j % 2))"
        stroke="var(--rose)"
        stroke-width="6"
        :opacity="f.lines"
      />
      <circle
        :cx="x(j + 1)"
        :cy="y(v)"
        :r="s < 0.5 && !p.reduced && Math.floor(p.time) % 4 === j ? 13 : 8"
        :fill="f.color > 0.5 && j % 2 ? 'var(--sun)' : 'var(--mint)'"
        stroke="var(--ink)"
        stroke-width="2"
      />
    </g>
    <g v-if="s >= 2.5 && s < 6.5">
      <rect x="74" y="451" width="320" height="12" rx="6" fill="#496078" />
      <rect x="74" y="451" :width="10 * f.error" height="12" rx="6" fill="var(--rose)" />
      <text x="479" y="457" class="rose">{{ f.error.toFixed(1) }} / 32</text>
    </g>
    <text v-else-if="s >= 6.5" x="300" y="456" class="mint">
      z = 0
      <tspan class="sun">　 z = 1</tspan>
    </text>
    <text v-else x="300" y="456" class="mint">
      {{ s < 0.5 ? '(1, 4)  (2, 8)  (3, 8)  (4, 12)' : '6 + 0 + 0 + 6 = 12' }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
