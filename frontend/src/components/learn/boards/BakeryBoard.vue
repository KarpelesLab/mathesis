<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ orders: 0, swap: 3, proof: 6 }[p.lesson] ?? 0))

const menu = [
  [0, 0],
  [6, 0],
  [0, 6],
  [5, 0],
  [5, 2],
  [4, 4],
]
const counts = computed(() => menu[Math.max(0, Math.min(5, Math.round(s.value)))])
const plan = computed(() => {
  const [a, b] = counts.value
  return Array.from({ length: a + b }, (_, i) => ({ roll: i < a, start: i < a ? 2 * i : a + i }))
})
const cook = computed(() => (p.reduced ? 12 : (p.time * 3) % 16))
const target = computed(() => (p.reduced ? 20 : Math.min(20, Math.floor(p.time * 3) % 29)))
const names = {
  en: ['Flour', 'Oven', 'Rolls', 'Buns'],
  fr: ['Farine', 'Four', 'Pains', 'Brioches'],
  ja: ['小麦粉', 'オーブン', '丸パン', '菓子パン'],
}
const grid = Array.from({ length: 49 }, (_, i) => ({ x: i % 7, y: Math.floor(i / 7) }))
const possible = (x: number, y: number) => x + 2 * y <= 12 && 2 * x + y <= 12
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="loaf" x2=".1" y2="1">
        <stop stop-color="#fff1ab" />
        <stop offset=".49" stop-color="#fdb357" />
        <stop offset="1" stop-color="#b6551d" />
      </linearGradient>
      <g id="roll">
        <rect x="-15" y="-24" width="30" height="48" rx="15" fill="url(#loaf)" />
        <path d="m-7 -9 13 -7m-13 17 13 -7m-13 17 13 -7" stroke="#b45622" stroke-width="3" />
      </g>
      <g id="bun">
        <circle r="16" fill="url(#loaf)" />
        <path d="M-11 0 Q-8 -15 5 -10 T12 4 Q5 16 -5 8 Q-11 0 0 -4 Q8 -5 5 3" stroke="#964319" stroke-width="3" />
      </g>
      <clipPath id="plans"><rect x="121" y="69" width="373" height="335" /></clipPath>
    </defs>
    <g v-if="s < 5.5">
      <g v-for="(roll, i) in [true, false]" :key="i" :transform="'translate(' + (150 + 300 * i) + ' 92)'">
        <rect
          x="-115"
          y="-64"
          width="230"
          height="127"
          rx="17"
          fill="#172f42"
          :stroke="roll ? 'var(--mint)' : 'var(--iris)'"
          stroke-width="2"
        />
        <g transform="translate(-56 0)">
          <use v-if="roll" v-for="n in 2" :key="n" href="#roll" :x="n * 34 - 51" />
          <use v-else v-for="j in 4" :key="j" href="#bun" :x="j % 2 ? -18 : 18" :y="j < 3 ? -19 : 19" />
        </g>
        <text x="42" y="-31" :class="roll ? 'mint' : 'iris'">{{ names[p.lang][2 + i] }}</text>
        <text x="42" y="1" class="small">{{ roll ? '20 min' : '10 min' }}</text>
        <text x="42" y="34" class="sun">{{ roll ? '€3' : '€2' }}</text>
      </g>
      <text x="107" y="202">{{ names[p.lang][0] }}</text>
      <text x="493" y="202" class="sun">{{ counts[0] + 2 * counts[1] }} / 12</text>
      <g v-for="n in 12" :key="n" :transform="'translate(' + (53 + 45 * (n - 1)) + ' 249)'">
        <path
          d="M-18 -5 Q0 -30 18 -5 L14 10 Q0 18 -14 10Z"
          :fill="n <= counts[0] ? 'var(--mint)' : n <= counts[0] + 2 * counts[1] ? 'var(--iris)' : '#23374a'"
          stroke="#7795a9"
        />
        <path d="M-17 -4H17" stroke="#20354c" stroke-width="2" />
      </g>
      <text x="107" y="304">{{ names[p.lang][1] }}</text>
      <text x="458" y="304" class="sun">{{ 20 * counts[0] + 10 * counts[1] }} / 120 min</text>
      <rect x="30" y="331" rx="9" width="540" height="65" stroke="#536c85" />
      <g v-for="n in 11" :key="n"><path :d="'M' + (30 + 45 * n) + ' 333v60'" class="guide" /></g>
      <g
        v-for="({ start, roll }, i) in plan"
        :key="i"
        :transform="'translate(' + (30 + 45 * start) + ' 333)'"
        :opacity="s < 1.5 || (s > 3.5 && s < 4.5) ? (start <= cook || (s > 3.5 && roll) ? 1 : 0.32) : 1"
      >
        <rect
          rx="7"
          x="3"
          :width="roll ? 84 : 39"
          height="61"
          :fill="roll ? 'var(--mint)' : 'var(--iris)'"
          fill-opacity=".2"
          :stroke="roll ? 'var(--mint)' : 'var(--iris)'"
        />
        <use v-if="roll" href="#roll" x="45" y="30" />
        <use v-else href="#bun" x="22" y="30" />
      </g>
      <text x="300" y="448" class="large sun">
        {{ counts[0] }} × €3 + {{ counts[1] }} × €2 = €{{ counts[0] * 3 + counts[1] * 2 }}
      </text>
    </g>
    <g v-else>
      <text x="132" y="39" class="iris">{{ names[p.lang][3] }} ↑</text>
      <text x="439" y="451" class="mint">{{ names[p.lang][2] }} →</text>
      <g clip-path="url(#plans)">
        <polygon points="135,390 483,390 367,182 135,78" fill="#225462" opacity=".4" />
        <path
          d="M135 78L483 234 M309 78L483 390"
          stroke="var(--muted)"
          stroke-dasharray="5 6"
          :opacity="reveal(s, 6)"
        />
        <path
          v-if="s > 7.5"
          :d="'M135 ' + (390 - target * 26) + ' l348 468'"
          stroke="var(--sun)"
          stroke-width="3"
        />
      </g>
      <g
        v-for="({ x, y }, i) in grid"
        :key="i"
        :transform="'translate(' + (135 + x * 58) + ' ' + (390 - y * 52) + ')'"
        :opacity="!possible(x, y) ? 1 - 0.9 * reveal(s, 6) : s > 7.5 && 3 * x + 2 * y < target ? 0.27 : 1"
      >
        <circle :r="x === 4 && y === 4 ? 15 : 7" :fill="x === 4 && y === 4 ? 'var(--sun)' : 'var(--mint)'" />
        <text v-if="x === 4 && y === 4" class="dark small">20</text>
      </g>
      <g v-for="n in 7" :key="n">
        <text :x="77 + n * 58" y="421" class="small">{{ n - 1 }}</text>
        <text x="101" :y="442 - n * 52" class="small">{{ n - 1 }}</text>
      </g>
      <text x="418" y="41" class="sun large">{{ s > 7.5 ? '≥ €' + target : '(4,4) → €20' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
