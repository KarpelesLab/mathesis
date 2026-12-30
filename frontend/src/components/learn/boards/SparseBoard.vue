<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ entries: 0, routes: 3, multiply: 6 }[p.lesson] ?? 0))
const names = ['A', 'B', 'C', 'D', 'E']
const stations = [
  [0, 0],
  [0, -153],
  [153, 0],
  [0, 153],
  [-153, 0],
]
const mapX = computed(() => 300 - 152 * reveal(s.value, 0) + 91 * reveal(s.value, 2))
const mapScale = computed(() => 1 - 0.34 * reveal(s.value, 0) + 0.34 * reveal(s.value, 2))
const cells = Array.from({ length: 25 }, (_, n) => {
  const row = Math.floor(n / 5),
    col = n % 5
  const value = Number((row === 0) !== (col === 0))
  return { row, col, value, squared: value ? 0 : row === 0 ? 4 : 1 }
})
const entries = cells.filter((c) => c.value)
const bounce = computed(() => reveal(s.value, 3) - reveal(s.value, 4))
const timer = computed(() => (p.reduced ? 0.54 : 0.5 - 0.5 * Math.cos(Math.PI * p.time * 0.64)))
const toB = computed(() => reveal(s.value, 5, 0.3))
const fromB = computed(() => reveal(s.value, 5.32, 0.24))
const scatter = computed(() => reveal(s.value, 5.56, 0.44))
const count = computed(() => {
  const frame = s.value
  if (frame < 3.5) return [1, 0, 0, 0, 0]
  if (frame < 4.5) return [0, 1, 1, 1, 1]
  if (frame < 5.3) return [4, 0, 0, 0, 0]
  if (frame < 5.5) return [0, 1, 0, 0, 0]
  if (frame < 5.8) return [1, 0, 0, 0, 0]
  return [0, 1, 1, 1, 1]
})
const W = (i: number) => 95 + 205 * i
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="ticket" x2="1" y2="1">
        <stop stop-color="#fff0b5" />
        <stop offset="1" stop-color="#ffa454" />
      </linearGradient>
      <radialGradient id="hub">
        <stop stop-color="#346c8a" />
        <stop offset="1" stop-color="#193b55" />
      </radialGradient>
    </defs>
    <g v-if="s < 7" :opacity="1 - reveal(s, 6.29, 0.35)">
      <g
        :transform="'translate(' + mapX + ' 248) scale(' + mapScale + ')'"
        :opacity="1 - reveal(s, 1.24, 0.47) + reveal(s, 2.32, 0.42)"
      >
        <circle r="186" stroke="#24425a" stroke-dasharray="3 9" stroke-width="3" />
        <g v-for="([x, y], i) in stations.slice(1)" :key="i">
          <line :x2="x" :y2="y" stroke="#366183" stroke-width="19" />
          <line :x2="x" :y2="y" stroke="var(--ink)" stroke-width="12" />
          <line :x2="x" :y2="y" stroke="#638aaa" stroke-width="9" stroke-dasharray="1 11" />
          <circle
            v-if="s < 1"
            :cx="x * timer"
            :cy="y * timer"
            r="9"
            fill="url(#ticket)"
            :opacity="1 - reveal(s, 0)"
          />
        </g>
        <path
          d="M0 -121v83l-10 -16m10 16 10 -16"
          stroke="var(--sun)"
          stroke-width="5"
          :opacity="reveal(s, 0) * (1 - reveal(s, 1))"
        />
        <g v-for="([x, y], i) in stations" :key="i" :transform="'translate(' + x + ' ' + y + ')'">
          <circle r="30" fill="url(#hub)" :stroke="i === 0 ? 'var(--sun)' : 'var(--mint)'" stroke-width="2.5" />
          <text class="large">{{ names[i] }}</text>
        </g>
        <g :opacity="reveal(s, 2.5, 0.5) * (1 - toB)">
          <circle
            v-for="([x, y], i) in stations.slice(1)"
            :key="i"
            :cx="x * bounce + (i % 2 === 0 ? 20 : -20)"
            :cy="y * bounce + (i < 2 ? 24 : -24)"
            r="10"
            fill="url(#ticket)"
            stroke="var(--ink)"
            stroke-width="2"
            :opacity="i === 0 ? 1 : reveal(s, 3, 0.07)"
          />
        </g>
        <g :opacity="toB">
          <circle
            v-for="([x, y], i) in stations.slice(1)"
            :key="i"
            :cx="x * scatter + 20"
            :cy="y * scatter + 24 - 153 * (1 - fromB)"
            r="10"
            fill="url(#ticket)"
            stroke="var(--ink)"
            stroke-width="2"
            :opacity="i === 0 ? 1 : reveal(s, 5.56, 0.05)"
          />
        </g>
      </g>
      <g :opacity="reveal(s, 0.4, 0.58) * (1 - reveal(s, 2.3, 0.29))">
        <g :transform="'translate(' + (342 - 252 * reveal(s, 1)) + ' 154)'">
          <g v-for="(name, i) in names" :key="name">
            <text :x="46 * i" y="-51" class="small">{{ name }}</text>
            <text :y="46 * i" x="-47" class="small">{{ name }}</text>
          </g>
          <g
            v-for="({ row, col, value }, i) in cells"
            :key="i"
            :transform="'translate(' + 46 * col + ' ' + 46 * row + ')'"
            :opacity="value ? 1 : 1 - 0.66 * reveal(s, 1)"
          >
            <rect
              x="-20"
              y="-20"
              width="40"
              height="40"
              rx="8"
              :fill="row === 0 && col === 1 ? 'var(--sun)' : value ? 'var(--mint)' : '#17364d'"
            />
            <text :class="value ? 'dark' : 'small'">{{ value }}</text>
          </g>
        </g>
        <text x="429" y="412" class="sun" :opacity="1 - reveal(s, 1, 0.48)">B → A</text>
        <g :opacity="reveal(s, 1.44, 0.5)">
          <g v-for="(c, i) in entries" :key="i" :transform="'translate(458 ' + (81 + i * 47) + ')'">
            <rect x="-74" y="-21" width="148" height="42" rx="10" fill="#17354e" />
            <text :class="i === 0 ? 'sun' : 'mint'">({{ c.row + 1 }}, {{ c.col + 1 }}, 1)</text>
          </g>
          <text x="185" y="434" class="large">25 → 8</text>
        </g>
      </g>
      <g :opacity="reveal(s, 2.61, 0.37)">
        <path d="M498 91h-14v307h14M562 91h14v307h-14" class="line" />
        <g v-for="(n, i) in count" :key="i" :transform="'translate(0 ' + (124 + i * 60) + ')'">
          <text x="455" class="small">{{ names[i] }}</text>
          <text x="530" class="large" :class="n ? 'sun' : ''">{{ n }}</text>
        </g>
        <text x="300" y="465" class="mint">
          {{ s < 3.5 ? 'v₀' : s < 4.5 ? 'M v₀' : s < 5.5 ? 'M² v₀' : 'B → A → { B, C, D, E }' }}
        </text>
      </g>
    </g>
    <g v-if="s > 6 && s < 8" :opacity="reveal(s, 6.47, 0.36) * (1 - reveal(s, 7.35, 0.28))">
      <g v-for="k in [0, 1]" :key="k" :transform="'translate(' + (77 + 278 * k) + ' 169)'">
        <text x="84" y="-103" class="large">{{ k ? 'M²' : 'M' }}</text>
        <g v-for="(name, i) in names" :key="name">
          <text :x="42 * i" y="-46" class="small">{{ name }}</text>
          <text :y="42 * i" x="-40" class="small">{{ name }}</text>
        </g>
        <g
          v-for="(c, i) in cells"
          :key="i"
          :transform="'translate(' + 42 * c.col + ' ' + 42 * c.row + ')'"
          :opacity="k ? reveal(s, 6.46 + 0.014 * i, 0.2) : 1"
        >
          <rect
            x="-18"
            y="-18"
            width="36"
            height="36"
            rx="8"
            :fill="k ? (c.squared ? 'url(#ticket)' : '#163349') : c.value ? 'var(--mint)' : '#163349'"
          />
          <text :class="(k ? c.squared : c.value) ? 'dark' : 'small'">{{ k ? c.squared : c.value }}</text>
        </g>
        <text x="84" y="257" class="large" :class="k ? 'sun' : 'mint'">{{ k ? 17 : 8 }} / 25</text>
      </g>
    </g>
    <g v-if="s > 7" :opacity="reveal(s, 7.45, 0.4)">
      <text x="300" y="58" class="large">M²v = M (Mv)</text>
      <g
        v-for="j in [0, 1, 2]"
        :key="j"
        :transform="'translate(' + W(j) + ' 225)'"
        :opacity="reveal(s, 7.45 + j * 0.13, 0.25)"
      >
        <path d="M-70 0H70M0 -70V70" stroke="#6587a6" stroke-width="5" />
        <g v-for="([x, y], i) in stations" :key="i" :transform="'translate(' + x * 0.45 + ' ' + y * 0.45 + ')'">
          <circle
            r="22"
            :fill="
              j === 0
                ? i === 1
                  ? 'url(#ticket)'
                  : '#254b60'
                : (j === 1 ? i === 0 : i > 0)
                  ? 'url(#ticket)'
                  : '#254b60'
            "
          />
          <text :class="(j === 0 ? i === 1 : j === 1 ? i === 0 : i > 0) ? 'dark' : ''">{{ names[i] }}</text>
        </g>
        <path v-if="j < 2" d="M42 -39h123l-14 -9m14 9 -14 9" stroke="var(--mint)" stroke-width="3" />
        <text v-if="j < 2" x="105" y="-70" class="mint">M</text>
        <text y="143">{{ j === 0 ? 'v' : j === 1 ? 'Mv' : 'M(Mv)' }}</text>
      </g>
      <text x="300" y="448" class="sun large">8 + 8 = 16</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>
