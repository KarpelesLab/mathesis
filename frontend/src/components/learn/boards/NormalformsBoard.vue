<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ rows: 0, columns: 3, reach: 6 }[p.lesson] ?? 0)))
const shear = computed(() => reveal(s.value, 2))
const scale = computed(() => 44 - 14 * reveal(s.value, 5))
const X = (i: number) => 95 + i * scale.value
const Y = (x: number, y: number) => 393 - (y - shear.value * x) * scale.value
const P = (x: number, y: number) => X(x) + ',' + Y(x, y)
const grid = computed(() =>
  Array.from({ length: 13 * 23 }, (_, i) => {
    const x = (i % 13) - 2,
      y = Math.floor(i / 13) - 5
    return { x: X(x), y: Y(x, y), active: x % 2 === 0 && (y - x) % 4 === 0 }
  }).filter((g) => g.x >= 63 && g.x < 552 && g.y > 92 && g.y <= 417),
)
const route = computed(() =>
  s.value < 6.5
    ? [
        [0, 0],
        [2, 2],
        [4, 4],
        [6, 6],
        [6, 10],
      ]
    : [
        [0, 0],
        [2, 2],
        [4, 4],
        [6, 10],
      ],
)
const title = [
  'A = (2, 2)   B = (2, 6)',
  'B − A = (0, 4)',
  'H = U M',
  '(x, y) → (x, y − x)',
  '(2, 0)   (0, 4)',
  'D = U M V',
  '(6, 10) → (6, 4)',
  '2 A + B = (6, 10)',
  '2 × 4 = 8',
]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="45" class="large">{{ title[Math.round(s)] }}</text>
    <g v-for="(pt, i) in grid" :key="i">
      <circle
        :cx="pt.x"
        :cy="pt.y"
        :r="pt.active ? 6 : 2"
        :fill="pt.active ? 'var(--mint)' : '#517386'"
        :opacity="pt.active ? 0.4 + 0.6 * reveal(s, 1) : 1"
      />
    </g>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5)">
      <path
        :d="'M' + P(0, 0) + 'L' + P(2, 2) + 'L' + P(2, 6) + 'L' + P(0, 4) + 'Z'"
        fill="var(--mint)"
        fill-opacity=".15"
        stroke="var(--mint)"
        stroke-width="2"
        :opacity="reveal(s, 1)"
      />
      <path :d="'M' + P(0, 0) + 'L' + P(2, 2)" stroke="var(--sun)" stroke-width="6" />
      <path :d="'M' + P(0, 0) + 'L' + P(2, 6)" stroke="var(--iris)" stroke-width="6" :opacity="1 - reveal(s, 1)" />
      <path
        :d="'M' + P(2, 6) + 'L' + P(0, 4)"
        stroke="var(--sun)"
        stroke-width="4"
        stroke-dasharray="7 5"
        :opacity="reveal(s, 0) * (1 - reveal(s, 1))"
      />
      <path :d="'M' + P(0, 0) + 'L' + P(0, 4)" stroke="var(--mint)" stroke-width="6" :opacity="reveal(s, 0)" />
      <text :x="X(2) + 25" :y="Y(2, 2)" class="sun halo">A</text>
      <text :x="X(2) + 25" :y="Y(2, 6)" class="iris halo" :opacity="1 - reveal(s, 1)">B</text>
      <text :x="X(0)" :y="Y(0, 4) - 30" class="mint halo" :opacity="reveal(s, 0)">C</text>
      <g transform="translate(404 236)">
        <rect x="-115" y="-105" width="230" height="210" rx="20" fill="#153049" />
        <path d="M-52 -60H-70V60H-52M52 -60H70V60H52" class="line" />
        <text x="-32" y="-30" class="large sun">2</text>
        <text x="32" y="-30" class="large sun">{{ s < 2.5 ? 2 : 0 }}</text>
        <text x="-32" y="30" class="large" :class="s < 1.5 ? 'iris' : 'mint'">{{ s < 1.5 ? 2 : 0 }}</text>
        <text x="32" y="30" class="large" :class="s < 1.5 ? 'iris' : 'mint'">{{ s < 1.5 ? 6 : 4 }}</text>
      </g>
      <text v-if="s > 3.5 && s <= 4.5" x="300" y="453" class="mint">2 × 2 = 4</text>
      <text v-if="s > 4.5" x="300" y="453" class="mint">U · M → H H · V → D</text>
    </g>
    <g v-if="s > 5" :opacity="1 - reveal(s, 7)">
      <polyline
        :points="route.map(([x, y]) => P(x, y)).join(' ')"
        pathLength="1"
        stroke-dasharray="1"
        :stroke-dashoffset="1 - reveal(s, 5)"
        stroke="var(--sun)"
        stroke-width="5"
      />
      <g v-for="([x, y], i) in route" :key="i" :opacity="reveal(s, 5 + i * 0.15, 0.22)">
        <circle :cx="X(x)" :cy="Y(x, y)" r="8" fill="var(--sun)" stroke="var(--ink)" stroke-width="2" />
        <text v-if="i" :x="X(x) - 30" :y="Y(x, y) - 24" class="sun halo">
          {{ i < route.length - 1 ? 'A' : s < 6.5 ? 'C' : 'B' }}
        </text>
      </g>
      <text x="353" y="256" class="halo">(6, 4)</text>
    </g>
    <g v-if="s > 7" :opacity="reveal(s, 7)">
      <rect x="176" y="112" width="248" height="292" rx="18" fill="#163247" />
      <g
        v-for="i in 8"
        :key="i"
        :transform="'translate(' + (245 + ((i - 1) % 2) * 110) + ' ' + (357 - 66 * Math.floor((i - 1) / 2)) + ')'"
      >
        <rect x="-48" y="-27" width="96" height="54" rx="8" :fill="i === 1 ? 'var(--mint)' : '#234865'" />
        <text :class="i === 1 ? 'dark' : ''">({{ (i - 1) % 2 }},{{ Math.floor((i - 1) / 2) }})</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
